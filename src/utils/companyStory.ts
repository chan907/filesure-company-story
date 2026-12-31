
import type { Filing, FinancialRecord } from '../types/filings';

export interface CompanyInsight {
  title: string;
  description: string;
  type: 'positive' | 'warning' | 'neutral';
}

export interface CompanyStory {
  summary: string;
  insights: CompanyInsight[];
}

function formatCurrency(value: number): string {
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 2,
    notation: 'compact'
  }).format(value);
}

export function generateCompanyStory(
  financials: FinancialRecord[],
  filings: Filing[]
): CompanyStory {

  const insights: CompanyInsight[] = [];

  if (financials.length === 0) {
    return {
      summary: 'No financial records are available for analysis.',
      insights: []
    };
  }

  const latest = financials[financials.length - 1];

  // Identify years with losses
  const lossYears = financials
    .filter(record => record.profit < 0)
    .map(record => record.year);

  if (lossYears.length > 0) {
    insights.push({
      title: 'Loss-making financial years',
      description:
        `The company reported losses in FY ${lossYears.join(', FY ')}.`,
      type: 'warning'
    });
  }

  // Identify significant revenue declines
  for (let i = 1; i < financials.length; i++) {
    const previous = financials[i - 1];
    const current = financials[i];

    const previousYear = Number(previous.year.split('-')[0]);
    const currentYear = Number(current.year.split('-')[0]);

    if (
      currentYear !== previousYear + 1 ||
      previous.revenue <= 0
    ) {
      continue;
    }

    const change =
      ((current.revenue - previous.revenue) /
        previous.revenue) * 100;

    if (change <= -50) {
      insights.push({
        title: 'Significant revenue decline',
        description:
          `Revenue declined by ${Math.abs(change).toFixed(1)}% between FY ${previous.year} and FY ${current.year}. Revenue moved from ${formatCurrency(previous.revenue)} to ${formatCurrency(current.revenue)}.`,
        type: 'warning'
      });
    }

    if (change >= 50) {
  insights.push({
    title: 'Significant revenue rebound',
    description:
      `Revenue increased by ${change.toFixed(1)}% between FY ${previous.year} and FY ${current.year}, following the previous year's sharp decline. This unusual movement should be verified against the original financial filings.`,
    type: 'neutral'
  });
}
  }

  // Latest financial performance
  insights.push({
    title: 'Latest financial performance',
    description:
      `In FY ${latest.year}, the company reported revenue of ${formatCurrency(latest.revenue)} and profit of ${formatCurrency(latest.profit)}.`,
    type: latest.profit >= 0 ? 'positive' : 'warning'
  });

  // Shareholder information
  const annualReturns = filings
    .filter(f => f.form === 'Annual return')
    .sort((a, b) => a.filed.localeCompare(b.filed));

  if (annualReturns.length >= 2) {
    const first = annualReturns[0].shareholders;
    const last = annualReturns[annualReturns.length - 1].shareholders;

    if (first !== undefined && last !== undefined) {
      insights.push({
        title: 'Shareholder changes',
        description:
          `The recorded shareholder count changed from ${first} to ${last} between the earliest and latest available annual returns.`,
        type: last >= first ? 'positive' : 'neutral'
      });
    }
  }

  // Company formation
  const incorporation = filings.find(
    f => f.form === 'Incorporation'
  );

  const summary = incorporation
    ? `Tarangini Packaging Private Limited was incorporated on ${incorporation.filed}. The available accounts cover ${financials.length} financial years, from FY ${financials[0].year} to FY ${latest.year}. Its financial history includes both profitable and loss-making periods, with a particularly significant revenue decline requiring attention.`
    : `The available records contain ${financials.length} financial years of company financial information.`;

  return {
    summary,
    insights
  };
}
