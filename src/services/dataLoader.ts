
import type { CompanyData } from '../types/filings';

export async function loadCompanyData(): Promise<CompanyData> {
  const response = await fetch('/data/filings.json');

  if (!response.ok) {
    throw new Error(
      `Unable to load company data. HTTP ${response.status}`
    );
  }

  const data: unknown = await response.json();

  if (
    typeof data !== 'object' ||
    data === null ||
    !('company' in data) ||
    !('filings' in data) ||
    typeof data.company !== 'string' ||
    !Array.isArray(data.filings)
  ) {
    throw new Error('Invalid company filing data format.');
  }

  if (
    !data.filings.every(
      filing =>
        typeof filing === 'object' &&
        filing !== null &&
        'id' in filing &&
        'form' in filing &&
        'filed' in filing &&
        typeof filing.id === 'string' &&
        typeof filing.form === 'string' &&
        typeof filing.filed === 'string'
    )
  ) {
    throw new Error('One or more filing records are invalid.');
  }

  return data as CompanyData;
}
