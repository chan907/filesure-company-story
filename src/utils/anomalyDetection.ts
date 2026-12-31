
import type { Filing } from '../types/filings';

export interface DataIssue {
  id: string;
  title: string;
  description: string;
  severity: 'high' | 'medium' | 'low';
  category: string;
  affectedRecords: string[];
  resolution: string;
}

export function detectAnomalies(
  filings: Filing[]
): DataIssue[] {

  const issues: DataIssue[] = [];

  // 1. Detect duplicate filing IDs
  const filingGroups = new Map<string, Filing[]>();

  filings.forEach(filing => {
    const existing = filingGroups.get(filing.id) || [];
    existing.push(filing);
    filingGroups.set(filing.id, existing);
  });

  filingGroups.forEach((records, id) => {
    if (records.length > 1) {
      issues.push({
        id: `duplicate-${id}`,
        title: 'Duplicate filing detected',
        description: `Filing ID ${id} appears ${records.length} times.`,
        severity: 'medium',
        category: 'Duplicate records',
        affectedRecords: [id],
        resolution:
          'Keep one canonical record for analysis while preserving the original records.'
      });
    }
  });

  // 2. Detect missing financial years
  const accountYears = filings
    .filter(f => f.form === 'Accounts' && f.financial_year)
    .map(f => f.financial_year!)
    .filter((year, index, arr) => arr.indexOf(year) === index)
    .sort();

  if (accountYears.length > 1) {
    const firstYear = Number(accountYears[0].split('-')[0]);
    const lastYear = Number(accountYears[accountYears.length - 1].split('-')[0]);

    const availableYears = new Set(accountYears);

    for (let year = firstYear; year < lastYear; year++) {
      const financialYear = `${year}-${String((year + 1) % 100).padStart(2, '0')}`;

      if (!availableYears.has(financialYear)) {
        issues.push({
          id: `missing-${financialYear}`,
          title: 'Missing financial year',
          description: `No Accounts filing was found for FY ${financialYear}.`,
          severity: 'medium',
          category: 'Missing records',
          affectedRecords: [],
          resolution:
            'Mark this year as unavailable. Do not assume that missing financial data is zero.'
        });
      }
    }
  }

  // 3. Detect revised accounts
  filings
    .filter(f =>
      f.form === 'Accounts' &&
      f.note?.toLowerCase() === 'revised'
    )
    .forEach(filing => {
      issues.push({
        id: `revised-${filing.id}`,
        title: 'Revised accounts filing',
        description: `FY ${filing.financial_year} contains a revised accounts filing (${filing.id}).`,
        severity: 'low',
        category: 'Filing revisions',
        affectedRecords: [filing.id],
        resolution:
          'Use the revised filing as the primary financial record and retain the earlier filing for audit context.'
      });
    });

  // 4. Detect unusually large revenue changes
  const accounts = filings
    .filter(f =>
      f.form === 'Accounts' &&
      f.financial_year &&
      typeof f.revenue === 'number' &&
      typeof f.unit === 'string'
    );

  const selectedAccounts = new Map<string, Filing>();

  accounts.forEach(filing => {
    const year = filing.financial_year!;
    const existing = selectedAccounts.get(year);

    if (
      !existing ||
      filing.note?.toLowerCase() === 'revised'
    ) {
      selectedAccounts.set(year, filing);
    }
  });

  const financialRecords = Array.from(selectedAccounts.values())
    .map(filing => ({
      filing,
      revenue: convertRevenueToINR(filing.revenue!, filing.unit!)
    }))
    .sort((a, b) =>
      a.filing.financial_year!.localeCompare(
        b.filing.financial_year!
      )
    );

  for (let i = 1; i < financialRecords.length; i++) {
    const previous = financialRecords[i - 1];
    const current = financialRecords[i];

    const previousYear = Number(
      previous.filing.financial_year!.split('-')[0]
    );

    const currentYear = Number(
      current.filing.financial_year!.split('-')[0]
    );

    // Compare only consecutive financial years
    if (currentYear !== previousYear + 1) continue;

    if (previous.revenue > 0) {
      const change =
        ((current.revenue - previous.revenue) /
          previous.revenue) * 100;

      if (change <= -50) {
        issues.push({
          id: `revenue-drop-${current.filing.financial_year}`,
          title: 'Significant revenue decline',
          description:
            `Revenue declined by ${Math.abs(change).toFixed(1)}% from FY ${previous.filing.financial_year} to FY ${current.filing.financial_year}.`,
          severity: 'high',
          category: 'Financial anomaly',
          affectedRecords: [
            previous.filing.id,
            current.filing.id
          ],
          resolution:
            'Verify the reported figures and investigate the reason for the decline before drawing business conclusions.'
        });
      }
    }
  }

  // 5. Detect negative profits
  filings
    .filter(f =>
      f.form === 'Accounts' &&
      typeof f.profit === 'number' &&
      f.profit < 0
    )
    .forEach(filing => {
      issues.push({
        id: `loss-${filing.financial_year}`,
        title: 'Company reported a loss',
        description:
          `The company reported a negative profit for FY ${filing.financial_year}.`,
        severity: 'medium',
        category: 'Financial performance',
        affectedRecords: [filing.id],
        resolution:
          'Display the negative value as a loss. Do not convert it to zero or hide it.'
      });
    });

  // 6. Detect inconsistent date formats
  const nonISODateRecords = filings.filter(f =>
    !/^\d{4}-\d{2}-\d{2}$/.test(f.filed)
  );

  if (nonISODateRecords.length > 0) {
    issues.push({
      id: 'inconsistent-dates',
      title: 'Inconsistent filing date format',
      description:
        `${nonISODateRecords.length} filing record(s) use a date format other than YYYY-MM-DD.`,
      severity: 'low',
      category: 'Data consistency',
      affectedRecords: nonISODateRecords.map(f => f.id),
      resolution:
        'Parse supported date formats explicitly and normalize them for display without changing source records.'
    });
  }

  // 7. Detect loan filing chronology
  const loanRegistered = filings.find(
    f => f.form === 'Loan registered'
  );

  const loanRepaid = filings.find(
    f => f.form === 'Loan repaid'
  );

  if (
    loanRegistered &&
    loanRepaid &&
    parseDate(loanRepaid.filed) <
      parseDate(loanRegistered.filed)
  ) {
    issues.push({
      id: 'loan-chronology',
      title: 'Loan filing chronology inconsistency',
      description:
        'The loan repayment filing date precedes the loan registration filing date.',
      severity: 'high',
      category: 'Chronology',
      affectedRecords: [
        loanRepaid.id,
        loanRegistered.id
      ],
      resolution:
        'Flag both filings for manual verification. Filing dates alone do not establish the actual transaction dates.'
    });
  }

  // 8. Detect mixed financial units
  const units = new Set(
    filings
      .filter(f => f.form === 'Accounts' && f.unit)
      .map(f => f.unit!.toLowerCase())
  );

  if (units.size > 1) {
    issues.push({
      id: 'mixed-units',
      title: 'Multiple financial units detected',
      description:
        `Accounts use different units: ${Array.from(units).join(', ')}.`,
      severity: 'low',
      category: 'Data consistency',
      affectedRecords: [],
      resolution:
        'Normalize all monetary values to INR before calculating growth or comparing financial years.'
    });
  }

  return issues;
}

// Convert revenue to INR for anomaly calculations
function convertRevenueToINR(
  value: number,
  unit: string
): number {

  switch (unit.toLowerCase()) {
    case 'rupees':
      return value;

    case 'lakhs':
      return value * 100000;

    case 'crores':
      return value * 10000000;

    default:
      throw new Error(`Unsupported unit: ${unit}`);
  }
}

// Parse ISO and DD/MM/YYYY dates
function parseDate(date: string): number {
  const isoMatch = /^(\d{4})-(\d{2})-(\d{2})$/.exec(date);

  if (isoMatch) {
    return Date.UTC(
      Number(isoMatch[1]),
      Number(isoMatch[2]) - 1,
      Number(isoMatch[3])
    );
  }

  const indianMatch = /^(\d{2})\/(\d{2})\/(\d{4})$/.exec(date);

  if (indianMatch) {
    return Date.UTC(
      Number(indianMatch[3]),
      Number(indianMatch[2]) - 1,
      Number(indianMatch[1])
    );
  }

  return Number.NaN;
}
