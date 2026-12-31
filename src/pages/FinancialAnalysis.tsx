import { useOutletContext } from 'react-router-dom';
import FinancialCharts from '../components/FinancialCharts';
import type { DashboardContext } from '../types/dashboard';

function FinancialAnalysis() {
  const { financials } = useOutletContext<DashboardContext>();

  return (
    <div className="space-y-6">
      <div>
        <p className="text-sm font-semibold text-blue-700">
          FINANCIAL INTELLIGENCE
        </p>
        <h2 className="mt-2 text-2xl font-bold text-slate-900">
          Financial Analysis
        </h2>
        <p className="mt-2 text-sm text-slate-500">
          Analyse the company's revenue and profit trends across
          available financial years.
        </p>
      </div>

      <FinancialCharts data={financials} />

      <section className="overflow-hidden rounded-xl border border-slate-200 bg-white">
        <div className="border-b border-slate-200 p-5">
          <h3 className="font-bold text-slate-900">
            Company Financial History
          </h3>
          <p className="mt-1 text-sm text-slate-500">
            Financial values are displayed in INR.
          </p>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead className="bg-slate-50 text-slate-500">
              <tr>
                <th className="p-3">Financial year</th>
                <th className="p-3">Revenue</th>
                <th className="p-3">Profit / Loss</th>
                <th className="p-3">Filing ID</th>
              </tr>
            </thead>

            <tbody>
              {financials.map(record => (
                <tr key={record.year} className="border-t border-slate-100">
                  <td className="p-3 font-medium">
                    FY {record.year}
                  </td>

                  <td className="p-3">
                    {record.revenue.toLocaleString('en-IN', {
                      style: 'currency',
                      currency: 'INR',
                      maximumFractionDigits: 0,
                    })}
                  </td>

                  <td
                    className={`p-3 font-medium ${
                      record.profit < 0
                        ? 'text-red-600'
                        : 'text-green-600'
                    }`}
                  >
                    {record.profit.toLocaleString('en-IN', {
                      style: 'currency',
                      currency: 'INR',
                      maximumFractionDigits: 0,
                    })}
                  </td>

                  <td className="p-3 text-slate-500">
                    {record.filingId}
                  </td>
                </tr>
              ))}

              {financials.length === 0 && (
                <tr>
                  <td colSpan={4} className="p-6 text-center text-slate-500">
                    No financial records available.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}

export default FinancialAnalysis;