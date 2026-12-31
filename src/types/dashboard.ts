import type { CompanyData, FinancialRecord } from './filings';
import type { DataIssue } from '../utils/anomalyDetection';

export interface DashboardContext {
  company: CompanyData;
  financials: FinancialRecord[];
  issues: DataIssue[];
}