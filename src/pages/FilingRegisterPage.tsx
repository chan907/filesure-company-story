import { useOutletContext } from 'react-router-dom';
import FilingRegister from '../components/FilingRegister';
import type { DashboardContext } from '../types/dashboard';

function FilingRegisterPage() {
  const { company } = useOutletContext<DashboardContext>();

  return (
    <div className="space-y-6">
      <div>
        <p className="text-sm font-semibold text-blue-700">
          COMPANY RECORDS
        </p>
        <h2 className="mt-2 text-2xl font-bold text-slate-900">
          Filing Register
        </h2>
        <p className="mt-2 text-sm text-slate-500">
          Search, filter and inspect the company's filing records.
        </p>
      </div>

      <FilingRegister filings={company.filings} />
    </div>
  );
}

export default FilingRegisterPage;