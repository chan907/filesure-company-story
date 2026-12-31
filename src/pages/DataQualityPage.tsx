import { useOutletContext } from 'react-router-dom';
import { ShieldAlert, CheckCircle2 } from 'lucide-react';
import type { DashboardContext } from '../types/dashboard';

function DataQualityPage() {
  const { issues } = useOutletContext<DashboardContext>();

  return (
    <div className="space-y-6">
      <div>
        <p className="text-sm font-semibold text-blue-700">
          DATA VALIDATION
        </p>
        <h2 className="mt-2 text-2xl font-bold text-slate-900">
          Data Quality & Anomalies
        </h2>
        <p className="mt-2 text-sm text-slate-500">
          Review issues identified during company filing analysis
          and understand how each issue is handled.
        </p>
      </div>

      <section className="rounded-xl border border-slate-200 bg-white p-5">
        <div className="flex items-center gap-3">
          <div className="rounded-lg bg-amber-100 p-3 text-amber-700">
            <ShieldAlert size={23} />
          </div>

          <div>
            <p className="text-sm text-slate-500">
              Detected data issues
            </p>
            <h3 className="text-2xl font-bold text-slate-900">
              {issues.length}
            </h3>
          </div>
        </div>
      </section>

      {issues.length === 0 ? (
        <div className="rounded-xl border border-green-200 bg-green-50 p-6">
          <div className="flex items-center gap-3 text-green-800">
            <CheckCircle2 size={24} />
            <h3 className="font-semibold">No issues detected</h3>
          </div>
        </div>
      ) : (
        <div className="space-y-4">
          {issues.map(issue => (
            <article
              key={issue.id}
              className="rounded-xl border border-slate-200 bg-white p-5"
            >
              <div className="flex flex-wrap items-center justify-between gap-3">
                <h3 className="font-bold text-slate-900">
                  {issue.title}
                </h3>

                <span className="rounded-full bg-amber-100 px-3 py-1 text-xs font-semibold uppercase text-amber-800">
                  {issue.severity}
                </span>
              </div>

              <p className="mt-3 text-sm leading-6 text-slate-600">
                {issue.description}
              </p>

              <div className="mt-4 rounded-lg bg-slate-50 p-4">
                <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">
                  How handled
                </p>
                <p className="mt-2 text-sm text-slate-700">
                  {issue.resolution}
                </p>
              </div>
            </article>
          ))}
        </div>
      )}
    </div>
  );
}

export default DataQualityPage;