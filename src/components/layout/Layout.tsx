import { type ReactNode } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { 
  LayoutDashboard, 
  CheckCircle2, 
  ShieldAlert, 
  Globe2, 
  Scale, 
  Briefcase, 
  Settings, 
  Menu,
  Bell,
  User,
  Search,
  Lightbulb
} from 'lucide-react';
import wiseTalentLogo from '../../assets/wisetalent-logo.jpeg';

interface LayoutProps {
  children: ReactNode;
}

const NavItem = ({ to, icon: Icon, label, active }: { to: string; icon: any; label: string; active: boolean }) => (
  <Link
    to={to}
    className={`flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-200 group ${
      active 
        ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-600/20' 
        : 'text-slate-500 hover:bg-slate-100 hover:text-indigo-600'
    }`}
  >
    <Icon size={20} className={active ? 'text-white' : 'text-slate-400 group-hover:text-indigo-600'} />
    <span className="font-medium text-sm tracking-wide">{label}</span>
  </Link>
);

export const Layout = ({ children }: LayoutProps) => {
  const location = useLocation();

  const navItems = [
    { to: '/', icon: LayoutDashboard, label: 'Visão Executiva' },
    { to: '/projects', icon: Briefcase, label: 'Projetos Estratégicos' },
    { to: '/risks', icon: ShieldAlert, label: 'Risco & Compliance' },
    { to: '/open-finance', icon: Globe2, label: 'Open Finance' },
    { to: '/governance', icon: Scale, label: 'Governança' },
    { to: '/approvals', icon: CheckCircle2, label: 'Aprovações' },
  ];

  return (
    <div className="flex h-screen bg-slate-50 text-slate-900 overflow-hidden font-sans selection:bg-indigo-100 selection:text-indigo-700">
      {/* Sidebar */}
      <aside className="w-72 bg-white border-r border-slate-200 flex flex-col flex-shrink-0 relative z-20 shadow-sm">
        <div className="p-6 border-b border-slate-100">
          <div className="flex items-center gap-3 mb-4">
            <img src={wiseTalentLogo} alt="Wise Talent" className="h-10 w-auto object-contain" />
          </div>
          <div>
            <h2 className="text-xs font-bold text-indigo-600 uppercase tracking-widest mb-1">Candidato</h2>
            <h1 className="font-bold text-slate-900 text-sm leading-tight">Diretor(a) de Tecnologia<br/>e Inovação</h1>
          </div>
        </div>

        <nav className="flex-1 px-4 py-6 space-y-1 overflow-y-auto custom-scrollbar">
          <div className="px-4 mb-2 text-xs font-bold text-slate-400 uppercase tracking-wider">Módulos de Gestão</div>
          {navItems.map((item) => (
            <NavItem
              key={item.to}
              to={item.to}
              icon={item.icon}
              label={item.label}
              active={location.pathname === item.to}
            />
          ))}
          
          <div className="px-4 mt-8 mb-2 text-xs font-bold text-slate-400 uppercase tracking-wider">Sistema</div>
          <NavItem to="/settings" icon={Settings} label="Configurações" active={location.pathname === '/settings'} />
        </nav>

        <div className="p-4 border-t border-slate-100 bg-slate-50/50">
          <div className="flex items-center gap-3 p-2 rounded-xl bg-white border border-slate-200 shadow-sm">
            <div className="w-10 h-10 rounded-full bg-gradient-to-br from-indigo-500 to-purple-600 p-[2px]">
              <div className="w-full h-full rounded-full bg-white flex items-center justify-center overflow-hidden">
                <User size={20} className="text-indigo-600" />
              </div>
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-sm font-bold text-slate-900 truncate">Rafael Rodrigues</p>
              <p className="text-xs text-slate-500 truncate">Candidato - CTO/CIO</p>
            </div>
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 flex flex-col min-w-0 relative bg-slate-50/50">
        {/* Header */}
        <header className="h-16 bg-white/80 backdrop-blur-md border-b border-slate-200 flex items-center justify-between px-8 sticky top-0 z-10 shadow-sm">
          <div className="flex items-center gap-4">
            <Menu className="lg:hidden cursor-pointer text-slate-500 hover:text-slate-900" size={24} />
            <div className="hidden md:flex items-center gap-2 text-slate-400 bg-slate-100 px-3 py-1.5 rounded-lg border border-slate-200 focus-within:ring-2 focus-within:ring-indigo-500 focus-within:border-transparent transition-all">
              <Search size={16} />
              <input 
                type="text" 
                placeholder="Buscar métricas, projetos..." 
                className="bg-transparent border-none focus:outline-none text-sm text-slate-700 placeholder:text-slate-400 w-64"
              />
            </div>
          </div>

          <div className="flex items-center gap-6">
             <div className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-indigo-50 border border-indigo-100 text-indigo-700">
              <Lightbulb size={14} />
              <span className="text-xs font-bold">Modo Demonstração de Inovação</span>
            </div>
            <div className="flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-50 border border-emerald-200">
              <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></div>
              <span className="text-xs font-medium text-emerald-700">Sistema Operacional</span>
            </div>
            <button className="relative text-slate-400 hover:text-indigo-600 transition-colors">
              <Bell size={20} />
              <span className="absolute top-0 right-0 w-2 h-2 bg-red-500 rounded-full border-2 border-white"></span>
            </button>
          </div>
        </header>

        {/* Content Area */}
        <div className="flex-1 overflow-y-auto p-8 custom-scrollbar">
          <div className="max-w-[1600px] mx-auto space-y-8">
            {children}
          </div>
        </div>
      </main>
    </div>
  );
};