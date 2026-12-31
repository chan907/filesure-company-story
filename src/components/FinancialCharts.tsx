
import {
  ResponsiveContainer,
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip
} from 'recharts';

import type { FinancialRecord } from '../types/filings';

interface FinancialChartsProps {
  data: FinancialRecord[];
}

function formatAxisValue(value: number): string {
  if (Math.abs(value) >= 10000000) {
    return `₹${(value / 10000000).toFixed(1)}Cr`;
  }

  if (Math.abs(value) >= 100000) {
    return `₹${(value / 100000).toFixed(0)}L`;
  }

  return `₹${value.toLocaleString('en-IN')}`;
}

function formatTooltipValue(value: number | undefined) {
  if (value === undefined) return 'N/A';

  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0
  }).format(value);
}

export default function FinancialCharts({
  data
}: FinancialChartsProps) {

  return (
    <section className="grid grid-cols-1 gap-6 lg:grid-cols-2">

      {/* Revenue Chart */}

      <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">

        <h2 className="text-lg font-bold">
          Revenue Growth
        </h2>

        <p className="mb-6 mt-1 text-sm text-slate-500">
          Annual revenue performance
        </p>

        <div className="h-72 w-full">

          <ResponsiveContainer width="100%" height="100%">

            <LineChart data={data}>

              <CartesianGrid
                strokeDasharray="3 3"
                vertical={false}
              />

              <XAxis
                dataKey="year"
                tick={{ fontSize: 11 }}
              />

              <YAxis
                tickFormatter={formatAxisValue}
                tick={{ fontSize: 11 }}
                width={75}
              />

              <Tooltip
                formatter={value =>
                  formatTooltipValue(Number(value))
                }
              />

              <Line
                type="monotone"
                dataKey="revenue"
                name="Revenue"
                stroke="#2563eb"
                strokeWidth={3}
                dot={{ r: 4 }}
                activeDot={{ r: 7 }}
              />

            </LineChart>

          </ResponsiveContainer>

        </div>

      </div>

      {/* Profit Chart */}

      <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">

        <h2 className="text-lg font-bold">
          Profit & Loss
        </h2>

        <p className="mb-6 mt-1 text-sm text-slate-500">
          Annual profitability performance
        </p>

        <div className="h-72 w-full">

          <ResponsiveContainer width="100%" height="100%">

            <LineChart data={data}>

              <CartesianGrid
                strokeDasharray="3 3"
                vertical={false}
              />

              <XAxis
                dataKey="year"
                tick={{ fontSize: 11 }}
              />

              <YAxis
                tickFormatter={formatAxisValue}
                tick={{ fontSize: 11 }}
                width={75}
              />

              <Tooltip
                formatter={value =>
                  formatTooltipValue(Number(value))
                }
              />

              <Line
                type="monotone"
                dataKey="profit"
                name="Profit / Loss"
                stroke="#16a34a"
                strokeWidth={3}
                dot={{ r: 4 }}
                activeDot={{ r: 7 }}
              />

            </LineChart>

          </ResponsiveContainer>

        </div>

      </div>

    </section>
  );
}
