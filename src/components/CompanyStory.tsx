
import type { FinancialRecord, Filing } from '../types/filings';

import { generateCompanyStory } from '../utils/companyStory';

interface CompanyStoryProps {
  financials: FinancialRecord[];
  filings: Filing[];
}

export default function CompanyStory({
  financials,
  filings
}: CompanyStoryProps) {

  const story = generateCompanyStory(financials, filings);

  return (
    <section className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm">

      <div className="mb-5 flex items-center gap-3">

        <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-blue-100 text-xl">
          ✦
        </div>

        <div>
          <h2 className="text-xl font-bold text-slate-900">
            Company story
          </h2>

          <p className="text-sm text-slate-500">
            Key developments from available company records
          </p>
        </div>

      </div>

      <div className="rounded-lg bg-slate-50 p-5">

        <p className="text-sm leading-7 text-slate-700">
          {story.summary}
        </p>

      </div>

      <div className="mt-6">

        <h3 className="mb-4 font-semibold text-slate-900">
          Key observations
        </h3>

        <div className="space-y-3">

          {story.insights.map((insight, index) => (

            <div
              key={index}
              className={`rounded-lg border p-4 ${
                insight.type === 'warning'
                  ? 'border-amber-200 bg-amber-50'
                  : insight.type === 'positive'
                    ? 'border-emerald-200 bg-emerald-50'
                    : 'border-slate-200 bg-slate-50'
              }`}
            >

              <h4 className="text-sm font-bold text-slate-900">
                {insight.title}
              </h4>

              <p className="mt-2 text-sm leading-6 text-slate-700">
                {insight.description}
              </p>

            </div>

          ))}

        </div>

      </div>

      <p className="mt-5 text-xs text-slate-400">
        Observations are generated from available filings. They are not
        independent verification of the company's financial position.
      </p>

    </section>
  );
}
