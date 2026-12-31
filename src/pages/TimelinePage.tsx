import { useOutletContext } from 'react-router-dom';
import CompanyTimeline from '../components/CompanyTimeline';
import type { DashboardContext } from '../types/dashboard';

function TimelinePage() {
  const { company } = useOutletContext<DashboardContext>();

  return (
    <div className="space-y-6">
      <div>
        <p className="text-sm font-semibold text-blue-700">
          COMPANY HISTORY
        </p>
        <h2 className="mt-2 text-2xl font-bold text-slate-900">
          Company Timeline
        </h2>
        <p className="mt-2 text-sm text-slate-500">
          Explore important events recorded in the company's filings.
        </p>
      </div>

      <CompanyTimeline filings={company.filings} />
    </div>
  );
}

export default TimelinePage;