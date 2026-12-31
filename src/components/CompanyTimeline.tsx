
import type { Filing } from '../types/filings';

interface CompanyTimelineProps {
  filings: Filing[];
}

function parseFilingDate(date: string): Date {
  if (date.includes('/')) {
    const [day, month, year] = date.split('/').map(Number);
    return new Date(year, month - 1, day);
  }

  return new Date(`${date}T00:00:00`);
}

function formatDate(date: string): string {
  return parseFilingDate(date).toLocaleDateString('en-IN', {
    day: 'numeric',
    month: 'short',
    year: 'numeric'
  });
}

function getEventDescription(filing: Filing): string {
  switch (filing.form) {
    case 'Incorporation':
      return `Company incorporated with initial capital of ₹${filing.capital_inr?.toLocaleString('en-IN')}.`;

    case 'Accounts':
      return filing.note === 'Revised'
        ? 'Revised annual financial accounts submitted.'
        : 'Annual financial accounts submitted.';

    case 'Annual return':
      return `Annual return submitted with ${filing.shareholders} shareholders.`;

    case 'Share allotment':
      return `${filing.shares?.toLocaleString('en-IN')} shares allotted, raising ₹${filing.raised_inr?.toLocaleString('en-IN')}.`;

    case 'Loan registered':
      return `Loan of ₹${filing.amount_inr?.toLocaleString('en-IN')} registered with ${filing.lender}.`;

    case 'Loan repaid':
      return `Loan repayment of ₹${filing.amount_inr?.toLocaleString('en-IN')} recorded for ${filing.lender}.`;

    case 'Director joined':
      return `${filing.name} joined the company's board of directors.`;

    case 'Director left':
      return `${filing.name} left the company's board of directors.`;

    default:
      return 'Company filing submitted.';
  }
}

function getEventStyle(form: string): string {
  if (form === 'Accounts') {
    return 'bg-blue-100 text-blue-700';
  }

  if (form === 'Incorporation') {
    return 'bg-purple-100 text-purple-700';
  }

  if (form.includes('Director')) {
    return 'bg-orange-100 text-orange-700';
  }

  if (form.includes('Loan')) {
    return 'bg-rose-100 text-rose-700';
  }

  return 'bg-emerald-100 text-emerald-700';
}

export default function CompanyTimeline({
  filings
}: CompanyTimelineProps) {

  const sortedFilings = [...filings].sort(
    (a, b) =>
      parseFilingDate(a.filed).getTime() -
      parseFilingDate(b.filed).getTime()
  );

  return (
    <section className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm">

      <div className="mb-6">
        <h2 className="text-xl font-bold text-slate-900">
          Company timeline
        </h2>

        <p className="mt-1 text-sm text-slate-500">
          Important events and filing history, in chronological order.
        </p>
      </div>

      <div className="relative ml-2 space-y-6 border-l-2 border-slate-200 pl-6">

        {sortedFilings.map((filing, index) => (

          <div key={`${filing.id}-${index}`} className="relative">

            <div className="absolute -left-[33px] top-1 h-4 w-4 rounded-full border-[3px] border-white bg-blue-600 ring-2 ring-blue-100" />

            <div className="rounded-lg border border-slate-100 bg-slate-50 p-4">

              <div className="flex flex-wrap items-center justify-between gap-2">

                <span className="text-xs font-semibold text-slate-500">
                  {formatDate(filing.filed)}
                </span>

                <span className={`rounded-full px-3 py-1 text-xs font-semibold ${getEventStyle(filing.form)}`}>
                  {filing.form}
                </span>

              </div>

              <p className="mt-3 text-sm font-semibold text-slate-900">
                {getEventDescription(filing)}
              </p>

              <div className="mt-3 flex flex-wrap items-center gap-3 text-xs text-slate-500">

                <span>Filing ID: {filing.id}</span>

                {filing.financial_year && (
                  <span>FY {filing.financial_year}</span>
                )}

                {filing.note && (
                  <span className="font-semibold text-blue-700">
                    {filing.note}
                  </span>
                )}

              </div>

            </div>

          </div>

        ))}

      </div>

    </section>
  );
}
