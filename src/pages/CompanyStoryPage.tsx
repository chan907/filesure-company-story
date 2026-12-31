import { useOutletContext } from 'react-router-dom';
import CompanyStory from '../components/CompanyStory';
import type { DashboardContext } from '../types/dashboard';

function CompanyStoryPage() {
  const { financials, company } =
    useOutletContext<DashboardContext>();

  return (
    <div className="space-y-6">
      <div>
        <p className="text-sm font-semibold text-blue-700">
          COMPANY INTELLIGENCE
        </p>
        <h2 className="mt-2 text-2xl font-bold text-slate-900">
          Company Story
        </h2>
        <p className="mt-2 text-sm text-slate-500">
          Understand the company's journey through its financial
          performance and filing history.
        </p>
      </div>

      <CompanyStory
        financials={financials}
        filings={company.filings}
      />
    </div>
  );
}

export default CompanyStoryPage;