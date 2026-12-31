import { Outlet } from 'react-router-dom';
import Sidebar from '../components/Sidebar';
import type { DashboardContext } from '../types/dashboard';

interface DashboardLayoutProps {
  context: DashboardContext;
}

function DashboardLayout({ context }: DashboardLayoutProps) {
  return (
    <div className="min-h-screen bg-slate-50 md:flex">
      <Sidebar />

      <div className="min-w-0 flex-1">
        <header className="border-b border-slate-200 bg-white px-6 py-4">
          <p className="text-sm font-medium text-slate-500">
            FILESURE / COMPANY INTELLIGENCE
          </p>
          <h1 className="mt-1 text-xl font-bold text-slate-900">
            Company Analysis Dashboard
          </h1>
        </header>

        <main className="mx-auto w-full max-w-7xl p-4 sm:p-6 lg:p-8">
          <Outlet context={context} />
        </main>
      </div>
    </div>
  );
}

export default DashboardLayout;