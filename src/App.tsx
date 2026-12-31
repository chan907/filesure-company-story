
import { useEffect, useState, lazy, Suspense } from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';

import DashboardLayout from './layouts/DashboardLayout';

import type {
  CompanyData,
  FinancialRecord,
} from './types/filings';

import type { DashboardContext } from './types/dashboard';

import { loadCompanyData } from './services/dataLoader';
import { getFinancialRecords } from './utils/financialCalculations';

import {
  detectAnomalies,
  type DataIssue,
} from './utils/anomalyDetection';

// Load pages only when users visit them
const Dashboard = lazy(() => import('./pages/Dashboard'));

const CompanyStoryPage = lazy(
  () => import('./pages/CompanyStoryPage')
);

const FinancialAnalysis = lazy(
  () => import('./pages/FinancialAnalysis')
);

const TimelinePage = lazy(
  () => import('./pages/TimelinePage')
);

const FilingRegisterPage = lazy(
  () => import('./pages/FilingRegisterPage')
);

const DataQualityPage = lazy(
  () => import('./pages/DataQualityPage')
);

function App() {
  const [company, setCompany] = useState<CompanyData | null>(null);
  const [financials, setFinancials] = useState<FinancialRecord[]>([]);
  const [issues, setIssues] = useState<DataIssue[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    async function initializeDashboard() {
      try {
        setLoading(true);
        setError(null);

        const data = await loadCompanyData();

        const records = getFinancialRecords(data.filings);

        const anomalies = detectAnomalies(data.filings);

        setCompany(data);
        setFinancials(records);
        setIssues(anomalies);
      } catch (err) {
        setError(
          err instanceof Error
            ? err.message
            : 'Something went wrong while loading data.'
        );
      } finally {
        setLoading(false);
      }
    }

    initializeDashboard();
  }, []);

  // Loading state
  if (loading) {
    return (
      <main className="flex min-h-screen items-center justify-center bg-slate-50">
        <div className="text-center">
          <div className="mx-auto mb-4 h-10 w-10 animate-spin rounded-full border-4 border-slate-200 border-t-blue-600" />

          <p className="text-lg font-medium text-slate-600">
            Loading company information...
          </p>
        </div>
      </main>
    );
  }

  // Error state
  if (error || !company) {
    return (
      <main className="flex min-h-screen items-center justify-center bg-slate-50 p-6">
        <div className="w-full max-w-md rounded-xl border border-red-200 bg-white p-8 text-center shadow-sm">
          <h1 className="text-xl font-bold text-red-700">
            Unable to load company data
          </h1>

          <p className="mt-3 text-slate-600">
            {error || 'Company information is unavailable.'}
          </p>

          <button
            onClick={() => window.location.reload()}
            className="mt-5 rounded-lg bg-slate-900 px-5 py-2 font-medium text-white transition hover:bg-slate-700"
          >
            Try again
          </button>
        </div>
      </main>
    );
  }

  // Shared data for all dashboard pages
  const dashboardContext: DashboardContext = {
    company,
    financials,
    issues,
  };

  return (
    <Suspense
      fallback={
        <div className="flex min-h-screen items-center justify-center bg-slate-50">
          <div className="text-center">
            <div className="mx-auto mb-4 h-10 w-10 animate-spin rounded-full border-4 border-slate-200 border-t-blue-600" />

            <p className="text-sm font-medium text-slate-600">
              Loading section...
            </p>
          </div>
        </div>
      }
    >
      <Routes>
        <Route
          element={
            <DashboardLayout context={dashboardContext} />
          }
        >
          {/* Overview */}
          <Route
            index
            element={<Dashboard />}
          />

          {/* Company Story */}
          <Route
            path="company-story"
            element={<CompanyStoryPage />}
          />

          {/* Financial Analysis */}
          <Route
            path="financial-analysis"
            element={<FinancialAnalysis />}
          />

          {/* Company Timeline */}
          <Route
            path="timeline"
            element={<TimelinePage />}
          />

          {/* Filing Register */}
          <Route
            path="filings"
            element={<FilingRegisterPage />}
          />

          {/* Data Quality */}
          <Route
            path="data-quality"
            element={<DataQualityPage />}
          />

          {/* Unknown routes */}
          <Route
            path="*"
            element={<Navigate to="/" replace />}
          />
        </Route>
      </Routes>
    </Suspense>
  );
}

export default App;
