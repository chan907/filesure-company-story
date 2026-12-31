import { NavLink } from 'react-router-dom';
import {
  LayoutDashboard,
  BookOpen,
  ChartNoAxesCombined,
  CalendarDays,
  FileText,
  ShieldAlert,
  Building2,
} from 'lucide-react';

const navigation = [
  {
    title: 'Overview',
    path: '/',
    icon: LayoutDashboard,
  },
  {
    title: 'Company Story',
    path: '/company-story',
    icon: BookOpen,
  },
  {
    title: 'Financial Analysis',
    path: '/financial-analysis',
    icon: ChartNoAxesCombined,
  },
  {
    title: 'Company Timeline',
    path: '/timeline',
    icon: CalendarDays,
  },
  {
    title: 'Filing Register',
    path: '/filings',
    icon: FileText,
  },
  {
    title: 'Data Quality',
    path: '/data-quality',
    icon: ShieldAlert,
  },
];

function Sidebar() {
  return (
    <aside className="flex w-full flex-col border-b border-slate-200 bg-slate-950 text-white md:min-h-screen md:w-64 md:border-b-0 md:border-r md:border-slate-800">
      <div className="flex items-center gap-3 border-b border-slate-800 px-5 py-6">
        <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-600">
          <Building2 size={22} />
        </div>

        <div>
          <h1 className="text-lg font-bold tracking-wide">FileSure</h1>
          <p className="text-xs text-slate-400">Company Intelligence</p>
        </div>
      </div>

      <nav className="flex gap-2 overflow-x-auto p-3 md:flex-1 md:flex-col md:overflow-visible">
        {navigation.map(item => {
          const Icon = item.icon;

          return (
            <NavLink
              key={item.path}
              to={item.path}
              end={item.path === '/'}
              className={({ isActive }) =>
                `flex shrink-0 items-center gap-3 rounded-lg px-4 py-3 text-sm font-medium transition ${
                  isActive
                    ? 'bg-blue-600 text-white'
                    : 'text-slate-300 hover:bg-slate-800 hover:text-white'
                }`
              }
            >
              <Icon size={19} />
              <span>{item.title}</span>
            </NavLink>
          );
        })}
      </nav>

      <div className="hidden border-t border-slate-800 p-5 md:block">
        <p className="text-xs text-slate-500">Powered by</p>
        <p className="mt-1 text-sm font-semibold text-slate-300">
          FileSure Intelligence
        </p>
      </div>
    </aside>
  );
}

export default Sidebar;