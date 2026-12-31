
import { useMemo, useState } from 'react';
import type { Filing } from '../types/filings';

interface FilingRegisterProps {
  filings: Filing[];
}

// Convert supported date formats into timestamps
function parseFilingDate(date: string): number | null {
  if (!date) return null;

  // YYYY-MM-DD
  const isoMatch = date.match(/^(\d{4})-(\d{2})-(\d{2})$/);

  if (isoMatch) {
    const [, year, month, day] = isoMatch;
    const timestamp = Date.UTC(
      Number(year),
      Number(month) - 1,
      Number(day)
    );

    const parsed = new Date(timestamp);

    if (
      parsed.getUTCFullYear() === Number(year) &&
      parsed.getUTCMonth() === Number(month) - 1 &&
      parsed.getUTCDate() === Number(day)
    ) {
      return timestamp;
    }

    return null;
  }

  // DD/MM/YYYY
  const indianMatch = date.match(
    /^(\d{2})\/(\d{2})\/(\d{4})$/
  );

  if (indianMatch) {
    const [, day, month, year] = indianMatch;

    const timestamp = Date.UTC(
      Number(year),
      Number(month) - 1,
      Number(day)
    );

    const parsed = new Date(timestamp);

    if (
      parsed.getUTCFullYear() === Number(year) &&
      parsed.getUTCMonth() === Number(month) - 1 &&
      parsed.getUTCDate() === Number(day)
    ) {
      return timestamp;
    }
  }

  return null;
}

// Display dates consistently
function formatDate(date: string): string {
  const timestamp = parseFilingDate(date);

  if (timestamp === null) {
    return date || 'Date unavailable';
  }

  return new Intl.DateTimeFormat('en-IN', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
    timeZone: 'UTC'
  }).format(timestamp);
}

export default function FilingRegister({
  filings
}: FilingRegisterProps) {

  const [search, setSearch] = useState('');
  const [selectedType, setSelectedType] = useState('All');
  const [selectedYear, setSelectedYear] = useState('All');

  // Get unique filing types
  const filingTypes = useMemo(
    () =>
      [...new Set(filings.map(f => f.form))]
        .filter(Boolean)
        .sort(),
    [filings]
  );

  // Get available financial years
  const financialYears = useMemo(
    () =>
      [...new Set(
        filings
          .map(f => f.financial_year)
          .filter((year): year is string => Boolean(year))
      )].sort(),
    [filings]
  );

  // Identify duplicate filing IDs
  const duplicateIds = useMemo(() => {
    const counts = new Map<string, number>();

    filings.forEach(filing => {
      counts.set(
        filing.id,
        (counts.get(filing.id) ?? 0) + 1
      );
    });

    return new Set(
      [...counts.entries()]
        .filter(([, count]) => count > 1)
        .map(([id]) => id)
    );
  }, [filings]);

  // Search, filter and sort filing records
  const filteredFilings = useMemo(() => {

    const query = search.trim().toLowerCase();

    return filings
      .map((filing, index) => ({
        filing,
        index
      }))
      .filter(({ filing }) => {

        const searchableValues = [
          filing.id,
          filing.form,
          filing.filed,
          filing.financial_year,
          filing.note,
          filing.name,
          filing.lender
        ];

        const matchesSearch =
          !query ||
          searchableValues.some(value =>
            String(value ?? '')
              .toLowerCase()
              .includes(query)
          );

        const matchesType =
          selectedType === 'All' ||
          filing.form === selectedType;

        const matchesYear =
          selectedYear === 'All' ||
          filing.financial_year === selectedYear;

        return (
          matchesSearch &&
          matchesType &&
          matchesYear
        );
      })
      .sort((a, b) => {

        const dateA = parseFilingDate(a.filing.filed);
        const dateB = parseFilingDate(b.filing.filed);

        // Put invalid dates last
        if (dateA === null && dateB === null) {
          return a.index - b.index;
        }

        if (dateA === null) return 1;
        if (dateB === null) return -1;

        // Latest filing first
        return dateB - dateA;
      });

  }, [filings, search, selectedType, selectedYear]);

  // Reset all filters
  function resetFilters() {
    setSearch('');
    setSelectedType('All');
    setSelectedYear('All');
  }

  const hasActiveFilters =
    search.trim() !== '' ||
    selectedType !== 'All' ||
    selectedYear !== 'All';

  return (
    <section
      className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6"
      aria-labelledby="filing-register-title"
    >

      {/* Heading */}

      <div className="mb-6">

        <div className="flex flex-wrap items-center justify-between gap-3">

          <div>
            <h2
              id="filing-register-title"
              className="text-xl font-bold text-slate-900"
            >
              Filing register
            </h2>

            <p className="mt-1 text-sm text-slate-500">
              Search and explore the company's official filing history.
            </p>
          </div>

          <span className="rounded-full bg-blue-50 px-3 py-1 text-xs font-semibold text-blue-700">
            {filings.length} Records
          </span>

        </div>

      </div>

      {/* Search and filters */}

      <div className="grid grid-cols-1 gap-4 md:grid-cols-3">

        {/* Search */}

        <div>

          <label
            htmlFor="filing-search"
            className="mb-2 block text-sm font-medium text-slate-700"
          >
            Search filings
          </label>

          <input
            id="filing-search"
            type="search"
            value={search}
            onChange={e => setSearch(e.target.value)}
            placeholder="Search ID, form or details..."
            className="w-full rounded-lg border border-slate-300 px-4 py-3 text-sm outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
          />

        </div>

        {/* Filing type */}

        <div>

          <label
            htmlFor="filing-type"
            className="mb-2 block text-sm font-medium text-slate-700"
          >
            Filing type
          </label>

          <select
            id="filing-type"
            value={selectedType}
            onChange={e => setSelectedType(e.target.value)}
            className="w-full rounded-lg border border-slate-300 bg-white px-4 py-3 text-sm outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
          >

            <option value="All">
              All filing types
            </option>

            {filingTypes.map(type => (
              <option key={type} value={type}>
                {type}
              </option>
            ))}

          </select>

        </div>

        {/* Financial year */}

        <div>

          <label
            htmlFor="filing-year"
            className="mb-2 block text-sm font-medium text-slate-700"
          >
            Financial year
          </label>

          <select
            id="filing-year"
            value={selectedYear}
            onChange={e => setSelectedYear(e.target.value)}
            className="w-full rounded-lg border border-slate-300 bg-white px-4 py-3 text-sm outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
          >

            <option value="All">
              All financial years
            </option>

            {financialYears.map(year => (
              <option key={year} value={year}>
                FY {year}
              </option>
            ))}

          </select>

        </div>

      </div>

      {/* Result count and reset */}

      <div className="mt-5 flex flex-wrap items-center justify-between gap-3">

        <p
          className="text-sm text-slate-500"
          aria-live="polite"
        >
          Showing{' '}
          <strong className="text-slate-900">
            {filteredFilings.length}
          </strong>{' '}
          of {filings.length} filing records
        </p>

        <button
          onClick={resetFilters}
          disabled={!hasActiveFilters}
          className="rounded-lg border border-slate-300 px-4 py-2 text-sm font-medium text-slate-700 transition hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-40"
        >
          Reset filters
        </button>

      </div>

      {/* Filing table */}

      <div className="mt-4 overflow-x-auto rounded-lg border border-slate-200">

        {filteredFilings.length > 0 ? (

          <table className="w-full min-w-[700px] text-left text-sm">

            <thead className="bg-slate-50 text-slate-500">

              <tr>
                <th className="px-4 py-4 font-semibold">
                  Filing ID
                </th>

                <th className="px-4 py-4 font-semibold">
                  Filing type
                </th>

                <th className="px-4 py-4 font-semibold">
                  Filed date
                </th>

                <th className="px-4 py-4 font-semibold">
                  Financial year
                </th>

                <th className="px-4 py-4 font-semibold">
                  Record status
                </th>
              </tr>

            </thead>

            <tbody className="divide-y divide-slate-100">

              {filteredFilings.map(({ filing, index }) => {

                const isDuplicate =
                  duplicateIds.has(filing.id);

                const isRevised =
                  filing.note?.toLowerCase().includes('revised') ??
                  false;

                return (

                  <tr
                    key={`${filing.id}-${index}`}
                    className="transition hover:bg-slate-50"
                  >

                    <td className="whitespace-nowrap px-4 py-4 font-semibold text-blue-700">
                      {filing.id}
                    </td>

                    <td className="px-4 py-4 font-medium text-slate-800">
                      {filing.form}
                    </td>

                    <td className="whitespace-nowrap px-4 py-4 text-slate-600">
                      {formatDate(filing.filed)}
                    </td>

                    <td className="whitespace-nowrap px-4 py-4 text-slate-600">
                      {filing.financial_year
                        ? `FY ${filing.financial_year}`
                        : '—'}
                    </td>

                    <td className="px-4 py-4">

                      <div className="flex flex-wrap gap-1">

                        {isDuplicate && (
                          <span className="rounded-full bg-amber-100 px-2 py-1 text-xs font-semibold text-amber-800">
                            Duplicate
                          </span>
                        )}

                        {isRevised && (
                          <span className="rounded-full bg-blue-100 px-2 py-1 text-xs font-semibold text-blue-800">
                            Revised
                          </span>
                        )}

                        {!isDuplicate && !isRevised && (
                          <span className="text-xs text-slate-500">
                            Recorded
                          </span>
                        )}

                      </div>

                    </td>

                  </tr>

                );
              })}

            </tbody>

          </table>

        ) : (

          /* Empty state */

          <div className="px-5 py-12 text-center">

            <div className="mx-auto mb-3 flex h-12 w-12 items-center justify-center rounded-full bg-slate-100">
              <span className="text-xl text-slate-500">
                ?
              </span>
            </div>

            <h3 className="font-semibold text-slate-800">
              No matching filings found
            </h3>

            <p className="mt-2 text-sm text-slate-500">
              Try another search term or change your filters.
            </p>

            <button
              onClick={resetFilters}
              className="mt-4 rounded-lg bg-slate-900 px-4 py-2 text-sm font-medium text-white transition hover:bg-slate-700"
            >
              Clear filters
            </button>

          </div>

        )}

      </div>

      {/* Footer note */}

      <p className="mt-4 text-xs text-slate-400">
        Original filing records are preserved, including duplicate entries.
        Records with unsupported dates are displayed after dated records.
      </p>

    </section>
  );
}

