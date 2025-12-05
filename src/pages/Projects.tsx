import { Calendar, Users, MoreVertical, Info, CheckCircle2, AlertCircle, Clock } from 'lucide-react';
import { mockData, type Project } from '../data/simulation';

const ContextBanner = () => (
  <div className="bg-white border border-indigo-100 rounded-2xl p-6 mb-8 relative overflow-hidden shadow-sm">
    <div className="relative z-10 flex items-start gap-4">
      <div className="p-3 bg-indigo-50 rounded-xl text-indigo-600">
        <Info size={24} />
      </div>
      <div>
        <h3 className="font-bold text-lg text-slate-900 mb-1">Gestão de Portfólio Estratégico (PMO)</h3>
        <p className="text-slate-500 text-sm leading-relaxed max-w-3xl">
          Gerenciamento centralizado de grandes iniciativas de transformação digital e CAPEX (&gt; R$ 300MM). 
          <br/><strong>Valor para o Negócio:</strong> Garante visibilidade sobre orçamento, prazos e alocação de recursos, assegurando que a execução tecnológica esteja 100% alinhada aos objetivos estratégicos da empresa.
        </p>
      </div>
    </div>
  </div>
);

export const Projects = () => {
  const getStatusColor = (status: Project['status']) => {
    switch (status) {
      case 'no_prazo': return 'bg-emerald-50 text-emerald-600 border-emerald-100';
      case 'risco': return 'bg-amber-50 text-amber-600 border-amber-100';
      case 'atrasado': return 'bg-rose-50 text-rose-600 border-rose-100';
    }
  };

  const getStatusIcon = (status: Project['status']) => {
    switch (status) {
      case 'no_prazo': return <CheckCircle2 size={18} />;
      case 'risco': return <AlertCircle size={18} />;
      case 'atrasado': return <Clock size={18} />;
    }
  };

  return (
    <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-700">
      <ContextBanner />

      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-2xl font-bold text-slate-900 mb-2">Portfólio de Projetos</h2>
          <p className="text-slate-500">Supervisão de investimentos e pipeline de inovação.</p>
        </div>
        <button className="bg-indigo-600 hover:bg-indigo-700 text-white px-6 py-2.5 rounded-xl text-sm font-bold shadow-lg shadow-indigo-200 transition-all hover:-translate-y-0.5">
          + Nova Iniciativa
        </button>
      </div>

      <div className="grid grid-cols-1 gap-6">
        {mockData.projects.map((project) => (
          <div key={project.id} className="bg-white border border-slate-200 rounded-2xl p-6 hover:border-indigo-300 hover:shadow-md transition-all group">
            <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6 mb-6">
              <div className="flex items-start gap-4">
                <div className={`p-4 rounded-2xl ${getStatusColor(project.status)} border`}>
                  <Users size={24} />
                </div>
                <div>
                  <div className="flex items-center gap-3 mb-2">
                    <h3 className="text-xl font-bold text-slate-900 group-hover:text-indigo-700 transition-colors">{project.name}</h3>
                    <span className={`flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wide border ${getStatusColor(project.status)}`}>
                      {getStatusIcon(project.status)}
                      {project.status.replace('_', ' ')}
                    </span>
                  </div>
                  <p className="text-slate-400 text-sm font-mono">ID: {project.id}</p>
                </div>
              </div>
              
              <div className="flex items-center gap-10">
                <div className="text-right">
                  <p className="text-slate-400 text-xs uppercase font-bold mb-1">Utilização do Budget</p>
                  <p className="text-slate-900 font-mono font-bold text-lg">
                    R$ {(project.spent / 1000000).toFixed(1)}M <span className="text-slate-400 text-sm font-normal">/ {(project.budget / 1000000).toFixed(1)}M</span>
                  </p>
                </div>
                <div className="text-right">
                  <p className="text-slate-400 text-xs uppercase font-bold mb-1">Prazo Final</p>
                  <div className="flex items-center gap-2 text-slate-700 font-bold">
                    <Calendar size={16} className="text-indigo-500" />
                    {project.deadline}
                  </div>
                </div>
                <div className="text-right">
                  <p className="text-slate-400 text-xs uppercase font-bold mb-1">Equipe</p>
                  <div className="flex items-center gap-2 text-slate-700 font-bold">
                    <Users size={16} className="text-indigo-500" />
                    {project.teamSize} FTEs
                  </div>
                </div>
                <button className="p-2 hover:bg-slate-100 rounded-lg text-slate-400 hover:text-slate-900 transition-colors">
                  <MoreVertical size={20} />
                </button>
              </div>
            </div>

            <div className="space-y-2">
              <div className="flex justify-between text-sm">
                <span className="text-slate-500 font-medium">Progresso Geral</span>
                <span className="text-slate-900 font-bold">{project.progress}%</span>
              </div>
              <div className="w-full h-3 bg-slate-100 rounded-full overflow-hidden">
                <div 
                  className={`h-full rounded-full transition-all duration-1000 shadow-sm ${
                    project.status === 'no_prazo' ? 'bg-emerald-500' : 
                    project.status === 'risco' ? 'bg-amber-500' : 
                    'bg-rose-500'
                  }`}
                  style={{ width: `${project.progress}%` }}
                ></div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};