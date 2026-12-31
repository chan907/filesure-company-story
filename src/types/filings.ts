
export interface Filing {
  id: string;
  form: string;
  filed: string;
  financial_year: string | null;

  unit?: string;
  revenue?: number;
  profit?: number;

  directors?: string[];
  capital_inr?: number;
  shareholders?: number;

  shares?: number;
  raised_inr?: number;

  lender?: string;
  amount_inr?: number;

  name?: string;
  note?: string;
}

export interface CompanyData {
  note: string;
  company: string;
  filings: Filing[];
}

export interface FinancialRecord {
  year: string;
  revenue: number;
  profit: number;
  filingId: string;
}
