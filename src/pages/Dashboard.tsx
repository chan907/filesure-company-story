import { Link, useOutletContext } from 'react-router-dom';
import {
  BookOpen,
  ChartNoAxesCombined,
  CalendarDays,
  FileText,
  ShieldAlert,
  ArrowRight,
  Building2,
} from 'lucide-react';

import type { DashboardContext } from '../types/dashboard';

function formatCurrency(value: number): string {
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0,
  }).format(value);
}

function Dashboard() {
  const { company, financials, issues } =
    useOutletContext<DashboardContext>();

  const latest = financials[financials.length - 1];

  const metrics = [
    {
      title: 'Total filings',
      value: company.filings.length.toString(),
      subtitle: 'Original filing records',
    },
    {
      title: 'Financial years',
      value: financials.length.toString(),
      subtitle: 'Available accounts years',
    },
    {
      title: 'Latest revenue',
      value: latest ? formatCurrency(latest.revenue) : 'N/A',
      subtitle: latest?.year || 'Unavailable',
    },
    {
      title: 'Latest profit',
      value: latest ? formatCurrency(latest.profit) : 'N/A',
      subtitle: latest?.year || 'Unavailable',
    },
  ];

  const sections = [
    {
      title: 'Company Story',
      description: 'Understand the company through a one-minute narrative.',
      path: '/company-story',
      icon: BookOpen,
    },
    {
      title: 'Financial Analysis',
      description: 'Explore revenue, profit and financial performance.',
      path: '/financial-analysis',
      icon: ChartNoAxesCombined,
    },
    {
      title: 'Company Timeline',
      description: 'Explore important events in filing history.',
      path: '/timeline',
      icon: CalendarDays,
    },
    {
      title: 'Filing Register',
      description: 'Search and review individual company filings.',
      path: '/filings',
      icon: FileText,
    },
    {
      title: 'Data Quality',
      description: 'Review detected anomalies and how they are handled.',
      path: '/data-quality',
      icon: ShieldAlert,
    },
  ];

  return (
    <div className="space-y-8">
      <section className="rounded-2xl bg-slate-900 p-6 text-white sm:p-8">
        <div className="flex items-start gap-4">
          <div className="rounded-xl bg-blue-600 p-3">
            <Building2 size={28} />
          </div>

          <div>
            <p className="text-sm font-medium text-blue-300">
              COMPANY OVERVIEW
            </p>

            <h2 className="mt-2 text-2xl font-bold sm:text-3xl">
              {company.company}
            </h2>

            <p className="mt-3 max-w-2xl text-sm leading-6 text-slate-300">
              Explore the company's story, financial performance,
              filing history and data-quality insights from one place.
            </p>
          </div>
        </div>

        <Link
          to="/company-story"
          className="mt-6 inline-flex items-center gap-2 rounded-lg bg-blue-600 px-5 py-3 text-sm font-semibold text-white transition hover:bg-blue-500"
        >
          Explore company story
          <ArrowRight size={17} />
        </Link>
      </section>

      <section>
        <div className="mb-4">
          <h2 className="text-xl font-bold text-slate-900">
            Key Metrics
          </h2>
          <p className="mt-1 text-sm text-slate-500">
            A quick snapshot of the available company information.
          </p>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {metrics.map(metric => (
            <div
              key={metric.title}
              className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm"
            >
              <p className="text-sm font-medium text-slate-500">
                {metric.title}
              </p>

              <h3 className="mt-3 break-words text-2xl font-bold text-slate-900">
                {metric.value}
              </h3>

              <p className="mt-2 text-xs text-slate-500">
                {metric.subtitle}
              </p>
            </div>
          ))}
        </div>
      </section>

      <section>
        <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
          <div>
            <h2 className="text-xl font-bold text-slate-900">
              Explore Company Intelligence
            </h2>
            <p className="mt-1 text-sm text-slate-500">
              Select a section to view detailed information.
            </p>
          </div>

          <span className="rounded-full bg-amber-100 px-3 py-1 text-xs font-semibold text-amber-800">
            {issues.length} data issues detected
          </span>
        </div>

        <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
          {sections.map(section => {
            const Icon = section.icon;

            return (
              <Link
                key={section.path}
                to={section.path}
                className="group rounded-xl border border-slate-200 bg-white p-5 shadow-sm transition hover:-translate-y-1 hover:border-blue-300 hover:shadow-md"
              >
                <div className="flex items-center justify-between">
                  <div className="rounded-lg bg-blue-50 p-3 text-blue-700">
                    <Icon size={22} />
                  </div>

                  <ArrowRight
                    size={19}
                    className="text-slate-400 transition group-hover:translate-x-1 group-hover:text-blue-600"
                  />
                </div>

                <h3 className="mt-5 font-bold text-slate-900">
                  {section.title}
                </h3>

                <p className="mt-2 text-sm leading-6 text-slate-500">
                  {section.description}
                </p>
              </Link>
            );
          })}
        </div>
      </section>
    </div>
  );
}

export default Dashboard;