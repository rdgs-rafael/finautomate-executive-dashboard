import React from 'react';
import { Bell, User, BadgeCheck, Rocket, Presentation } from 'lucide-react';

export const Header: React.FC = () => {
  return (
    <header className="px-6 lg:px-10 py-5 border-b border-white/10 bg-white/5 backdrop-blur">
      <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
        <div className="space-y-2">
          <p className="text-xs uppercase tracking-[0.18em] text-cyan-200">
            Diretor de Tecnologia & Inovação • Wise Talent
          </p>
          <div className="flex items-center gap-3 flex-wrap">
            <h2 className="text-2xl font-semibold text-white">
              FinAutomate | Visão IA + Governança para Serviços Financeiros
            </h2>
            <span className="px-3 py-1 text-xs rounded-full bg-emerald-500/20 text-emerald-200 border border-emerald-400/40 font-semibold">
              Execução guiada por dados
            </span>
          </div>
          <p className="text-sm text-slate-200 max-w-3xl">
            Demonstração criada por Rafael Rodrigues para a vaga de Diretor(a) de Tecnologia e Inovação: automação financeira inteligente,
            gestão de risco em tempo real, open finance e governança viva.
          </p>
        </div>

        <div className="flex items-center gap-3">
          <button className="hidden md:flex items-center gap-2 px-3 py-2 rounded-xl bg-cyan-500/15 text-cyan-100 border border-cyan-400/40 hover:bg-cyan-500/25 transition-colors">
            <Presentation className="w-4 h-4" />
            Pitch executivo
          </button>
          <button className="hidden md:flex items-center gap-2 px-3 py-2 rounded-xl bg-emerald-500/15 text-emerald-100 border border-emerald-400/40 hover:bg-emerald-500/25 transition-colors">
            <Rocket className="w-4 h-4" />
            Plano 90 dias
          </button>
          <button className="relative p-2 text-slate-100 hover:bg-white/10 rounded-full transition-colors border border-white/10">
            <Bell className="w-5 h-5" />
            <span className="absolute top-1 right-1 w-2 h-2 bg-emerald-400 rounded-full"></span>
          </button>
          <div className="flex items-center gap-2 px-3 py-2 rounded-xl bg-black/30 border border-white/10">
            <User className="w-5 h-5 text-cyan-200" />
            <div>
              <p className="text-sm font-semibold text-white leading-tight">Rafael Rodrigues</p>
              <p className="text-xs text-slate-300 leading-tight">Diretor Tech & Inovação (candidato)</p>
            </div>
          </div>
        </div>
      </div>

      <div className="mt-4 grid grid-cols-1 md:grid-cols-3 gap-3">
        <div className="flex items-center gap-2 text-sm text-cyan-100 bg-white/5 border border-white/10 rounded-xl px-4 py-3">
          <BadgeCheck className="w-4 h-4" />
          <span>IA em produção: 92% das decisões pré-analisadas</span>
        </div>
        <div className="flex items-center gap-2 text-sm text-emerald-100 bg-white/5 border border-white/10 rounded-xl px-4 py-3">
          <BadgeCheck className="w-4 h-4" />
          <span>Governança viva: RBAC, auditoria, LGPD by design</span>
        </div>
        <div className="flex items-center gap-2 text-sm text-indigo-100 bg-white/5 border border-white/10 rounded-xl px-4 py-3">
          <BadgeCheck className="w-4 h-4" />
          <span>Open Finance conectado: 3 bancos + alertas de anomalia</span>
        </div>
      </div>
    </header>
  );
};
