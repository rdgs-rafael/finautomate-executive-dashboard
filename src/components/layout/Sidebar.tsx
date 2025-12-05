import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import {
  LayoutDashboard,
  CheckCircle,
  AlertTriangle,
  CreditCard,
  Shield,
  FolderKanban,
  Settings,
  Sparkles,
  ShieldCheck
} from 'lucide-react';

const menuItems = [
  { path: '/', icon: LayoutDashboard, label: 'Painel Executivo' },
  { path: '/approvals', icon: CheckCircle, label: 'Aprovações Inteligentes' },
  { path: '/risks', icon: AlertTriangle, label: 'Riscos & IA' },
  { path: '/open-finance', icon: CreditCard, label: 'Open Finance' },
  { path: '/governance', icon: Shield, label: 'Governança & Compliance' },
  { path: '/projects', icon: FolderKanban, label: 'Projetos & CAPEX' },
  { path: '/settings', icon: Settings, label: 'Configurações Estratégicas' }
];

export const Sidebar: React.FC = () => {
  const location = useLocation();

  return (
    <aside className="w-72 bg-black/30 backdrop-blur-xl border-r border-white/10 text-slate-100 min-h-screen">
      <div className="p-6 space-y-4">
        <div className="flex items-center gap-3">
          <img
            src="https://static.wixstatic.com/media/0bea0e_99ab81676af64989a43e2f523c4dbe05~mv2.jpeg/v1/fill/w_200,h_112,al_c,q_80,usm_0.66_1.00_0.01,enc_avif,quality_auto/WT.jpeg"
            alt="Wise Talent"
            className="h-12 w-12 rounded-xl object-cover shadow-lg ring-2 ring-cyan-400/40"
          />
          <div>
            <p className="text-xs uppercase tracking-[0.18em] text-cyan-300">Wise Talent</p>
            <h1 className="text-lg font-semibold leading-tight">Case Diretor de Tecnologia & Inovação</h1>
          </div>
        </div>
        <div className="rounded-2xl bg-white/5 border border-white/10 p-4">
          <div className="flex items-center gap-2 text-sm text-emerald-200">
            <Sparkles className="w-4 h-4" />
            <span>Visão + Execução por Rafael Rodrigues</span>
          </div>
          <p className="text-xs text-slate-300 mt-2">
            Plataforma FinAutomate simulando operação de grande porte (CAPEX 300MM+) com IA, open finance e governança nativa.
          </p>
          <div className="mt-3 flex items-center gap-2 text-xs">
            <span className="px-3 py-1 rounded-full bg-emerald-500/20 text-emerald-200 font-semibold">Aderência 97%</span>
            <span className="px-3 py-1 rounded-full bg-cyan-500/20 text-cyan-200 font-semibold">Ready to Demo</span>
          </div>
        </div>
      </div>

      <nav className="mt-2 px-3 space-y-1">
        {menuItems.map((item) => {
          const Icon = item.icon;
          const isActive = location.pathname === item.path;

          return (
            <Link
              key={item.path}
              to={item.path}
              className={`flex items-center gap-3 px-4 py-3 rounded-xl transition-all ${
                isActive
                  ? 'bg-white/10 text-white border border-cyan-400/40 shadow-[0_10px_40px_-20px_rgba(0,255,255,0.5)]'
                  : 'text-slate-200 hover:bg-white/5 border border-transparent'
              }`}
            >
              <Icon className="w-5 h-5" />
              <span className="font-medium">{item.label}</span>
            </Link>
          );
        })}
      </nav>

      <div className="mt-6 mx-4 rounded-2xl border border-white/10 bg-white/5 p-4 space-y-3">
        <div className="flex items-center gap-2 text-sm text-cyan-200">
          <ShieldCheck className="w-4 h-4" />
          <span>Governança ativa • RBAC + Auditoria</span>
        </div>
        <div className="grid grid-cols-2 gap-2 text-xs text-slate-200">
          <div className="rounded-lg bg-black/30 p-2">
            <p className="text-slate-400">Transf. Digital</p>
            <p className="font-semibold text-white">+3 frentes</p>
          </div>
          <div className="rounded-lg bg-black/30 p-2">
            <p className="text-slate-400">IA Operando</p>
            <p className="font-semibold text-white">92% cobertura</p>
          </div>
          <div className="rounded-lg bg-black/30 p-2">
            <p className="text-slate-400">Segurança</p>
            <p className="font-semibold text-emerald-200">Zero falhas</p>
          </div>
          <div className="rounded-lg bg-black/30 p-2">
            <p className="text-slate-400">Open Finance</p>
            <p className="font-semibold text-white">3 integrações</p>
          </div>
        </div>
      </div>
    </aside>
  );
};
