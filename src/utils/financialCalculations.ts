
import type { Filing, FinancialRecord } from '../types/filings';

export function convertToINR(
  value: number,
  unit: string
): number {
  if (!Number.isFinite(value)) {
    throw new Error('Invalid financial value.');
  }

  const normalizedUnit = unit.trim().toLowerCase();

  switch (normalizedUnit) {
    case 'rupees':
    case 'rupee':
    case 'inr':
      return value;

    case 'lakhs':
    case 'lakh':
      return value * 100000;

    case 'crores':
    case 'crore':
      return value * 10000000;

    default:
      throw new Error(`Unknown currency unit: ${unit}`);
  }
}

export function getFinancialRecords(
  filings: Filing[]
): FinancialRecord[] {

  const accounts = filings.filter(filing =>
    filing.form === 'Accounts' &&
    filing.financial_year !== null &&
    Number.isFinite(filing.revenue) &&
    Number.isFinite(filing.profit) &&
    typeof filing.unit === 'string' &&
    filing.unit.trim() !== ''
  );

  const selected = new Map<string, Filing>();

  accounts.forEach(filing => {
    const year = filing.financial_year!;

    const existing = selected.get(year);

    const isRevised =
      filing.note?.trim().toLowerCase() === 'revised';

    const existingIsRevised =
      existing?.note?.trim().toLowerCase() === 'revised';

    if (!existing || (isRevised && !existingIsRevised)) {
      selected.set(year, filing);
    } else if (
      isRevised &&
      existingIsRevised &&
      filing.filed > existing.filed
    ) {
      selected.set(year, filing);
    }
  });

  return Array.from(selected.values())
    .map(filing => ({
      year: filing.financial_year!,
      revenue: convertToINR(
        filing.revenue!,
        filing.unit!
      ),
      profit: convertToINR(
        filing.profit!,
        filing.unit!
      ),
      filingId: filing.id
    }))
    .sort((a, b) => a.year.localeCompare(b.year));
}
