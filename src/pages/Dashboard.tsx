import { 
  TrendingUp, 
  Activity, 
  AlertTriangle, 
  ArrowUpRight, 
  ArrowDownRight,
  Info
} from 'lucide-react';
import { 
  AreaChart, 
  Area, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer
} from 'recharts';
import { mockData, type KPIMetric } from '../data/simulation';

const KPICard = ({ kpi }: { kpi: KPIMetric }) => (
  <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-sm hover:shadow-md transition-all duration-300 group">
    <div className="flex justify-between items-start mb-4">
      <div>
        <p className="text-slate-500 text-sm font-medium mb-1">{kpi.label}</p>
        <h3 className="text-3xl font-bold text-slate-900 tracking-tight group-hover:text-indigo-600 transition-colors">{kpi.value}</h3>
      </div>
      <div className={`p-2 rounded-xl ${
        kpi.trendDirection === 'up' && kpi.label !== 'Latência Média API' ? 'bg-emerald-50 text-emerald-600' : 
        kpi.trendDirection === 'down' && kpi.label === 'Exposição a Risco' ? 'bg-emerald-50 text-emerald-600' :
        'bg-rose-50 text-rose-600'
      }`}>
        {kpi.label === 'Exposição a Risco' ? <Activity size={20} /> : <TrendingUp size={20} />}
      </div>
    </div>
    <div className="flex items-center gap-2">
      {kpi.trendDirection === 'up' ? <ArrowUpRight size={16} className="text-emerald-500" /> : <ArrowDownRight size={16} className="text-rose-500" />}
      <span className={`text-sm font-bold ${kpi.trendDirection === 'up' ? 'text-emerald-600' : 'text-rose-600'}`}>
        {Math.abs(kpi.trend)}%
      </span>
      <span className="text-slate-400 text-sm">{kpi.description}</span>
    </div>
  </div>
);

const ContextBanner = () => (
  <div className="bg-indigo-600 rounded-2xl p-6 text-white shadow-lg shadow-indigo-200 mb-8 relative overflow-hidden">
    <div className="absolute top-0 right-0 w-64 h-64 bg-white opacity-5 rounded-full -mr-16 -mt-16 blur-3xl"></div>
    <div className="relative z-10 flex items-start gap-4">
      <div className="p-3 bg-white/20 rounded-xl backdrop-blur-sm">
        <Info size={24} className="text-white" />
      </div>
      <div>
        <h3 className="font-bold text-lg mb-1">Propósito da Visão Executiva (Cockpit)</h3>
        <p className="text-indigo-100 text-sm leading-relaxed max-w-3xl">
          Esta tela centraliza a tomada de decisão estratégica. Ela resolve a fragmentação de dados ao unificar métricas financeiras (CAPEX), operacionais (APIs) e de risco em um único painel. 
          <br/><strong>Inovação demonstrada:</strong> Capacidade de correlacionar investimentos em transformação digital com melhorias reais de performance (latência) e redução de riscos em tempo real.
        </p>
      </div>
    </div>
  </div>
);

export const Dashboard = () => {
  const recentTransactions = mockData.transactions.slice(0, 5);
  
  return (
    <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-700">
      <ContextBanner />

      <div>
        <h2 className="text-2xl font-bold text-slate-900 mb-2">Visão Geral Executiva</h2>
        <p className="text-slate-500">Insights em tempo real sobre performance financeira, transformação digital e exposição a riscos.</p>
      </div>

      {/* KPIs */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {mockData.kpis.map((kpi) => (
          <KPICard key={kpi.label} kpi={kpi} />
        ))}
      </div>

      {/* Main Charts Area */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Digital Adoption Trend */}
        <div className="lg:col-span-2 bg-white border border-slate-200 rounded-2xl p-6 shadow-sm">
          <div className="flex justify-between items-center mb-6">
            <h3 className="font-bold text-slate-900 text-lg">Adoção Digital & Tráfego de APIs</h3>
            <select className="bg-slate-50 border border-slate-200 text-slate-600 text-sm rounded-lg px-3 py-2 focus:ring-2 focus:ring-indigo-500 outline-none">
              <option>Últimas 24 Horas</option>
              <option>Últimos 7 Dias</option>
              <option>Últimos 30 Dias</option>
            </select>
          </div>
          <div className="h-[300px]">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={mockData.apiMetrics}>
                <defs>
                  <linearGradient id="colorRequests" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#4f46e5" stopOpacity={0.2}/>
                    <stop offset="95%" stopColor="#4f46e5" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" vertical={false} />
                <XAxis dataKey="timestamp" tickFormatter={(t) => new Date(t).getHours() + 'h'} stroke="#94a3b8" tick={{fontSize: 12}} />
                <YAxis stroke="#94a3b8" tick={{fontSize: 12}} />
                <Tooltip 
                  contentStyle={{ backgroundColor: '#fff', borderColor: '#e2e8f0', borderRadius: '12px', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
                  itemStyle={{ color: '#1e293b' }}
                />
                <Area type="monotone" dataKey="requests" stroke="#4f46e5" strokeWidth={3} fillOpacity={1} fill="url(#colorRequests)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Project Status */}
        <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-sm">
          <h3 className="font-bold text-slate-900 text-lg mb-6">Status de Projetos Estratégicos</h3>
          <div className="space-y-6">
            {mockData.projects.slice(0, 4).map((project) => (
              <div key={project.id}>
                <div className="flex justify-between text-sm mb-2">
                  <span className="text-slate-700 font-semibold">{project.name}</span>
                  <span className={`font-bold ${
                    project.status === 'no_prazo' ? 'text-emerald-600' : 
                    project.status === 'risco' ? 'text-amber-600' : 'text-rose-600'
                  }`}>
                    {project.progress}%
                  </span>
                </div>
                <div className="w-full bg-slate-100 rounded-full h-2.5">
                  <div 
                    className={`h-2.5 rounded-full transition-all duration-1000 ${
                      project.status === 'no_prazo' ? 'bg-emerald-500' : 
                      project.status === 'risco' ? 'bg-amber-500' : 'bg-rose-500'
                    }`}
                    style={{ width: `${project.progress}%` }}
                  ></div>
                </div>
                <div className="flex justify-between mt-2">
                   <span className="text-xs text-slate-500 font-medium">Budget: {(project.spent / 1000000).toFixed(1)}M / {(project.budget / 1000000).toFixed(1)}M</span>
                   <span className="text-xs text-slate-500 font-medium">Prazo: {project.deadline}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Bottom Row: Risks & Transactions */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        
        {/* Recent Transactions */}
        <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-sm">
          <h3 className="font-bold text-slate-900 text-lg mb-4">Grandes Transações Recentes (CAPEX)</h3>
          <div className="overflow-x-auto">
            <table className="w-full text-sm text-left">
              <thead className="text-xs text-slate-500 uppercase bg-slate-50 border-b border-slate-100">
                <tr>
                  <th className="px-4 py-3 font-semibold">Entidade</th>
                  <th className="px-4 py-3 font-semibold">Categoria</th>
                  <th className="px-4 py-3 font-semibold">Valor</th>
                  <th className="px-4 py-3 font-semibold">Status</th>
                </tr>
              </thead>
              <tbody>
                {recentTransactions.map((tx) => (
                  <tr key={tx.id} className="border-b border-slate-50 hover:bg-slate-50/50 transition-colors">
                    <td className="px-4 py-4 text-slate-700 font-semibold">{tx.entity}</td>
                    <td className="px-4 py-4 text-slate-500 capitalize">{tx.category.replace('_', ' ')}</td>
                    <td className="px-4 py-4 text-slate-700 font-mono">R$ {tx.amount.toLocaleString()}</td>
                    <td className="px-4 py-4">
                      <span className={`px-2.5 py-1 rounded-full text-xs font-bold ${
                        tx.status === 'concluido' ? 'bg-emerald-100 text-emerald-700' :
                        tx.status === 'pendente' ? 'bg-amber-100 text-amber-700' : 'bg-rose-100 text-rose-700'
                      }`}>
                        {tx.status.toUpperCase()}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Top Risks */}
        <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-sm">
          <div className="flex justify-between items-center mb-4">
            <h3 className="font-bold text-slate-900 text-lg">Radar de Riscos Críticos</h3>
            <button className="text-indigo-600 text-sm font-semibold hover:underline">Ver Análise Completa</button>
          </div>
          <div className="space-y-4">
            {mockData.risks.filter(r => r.severity === 'critico' || r.severity === 'alto').slice(0, 3).map((risk) => (
              <div key={risk.id} className="p-4 rounded-xl bg-slate-50 border border-slate-100 flex items-start gap-4 hover:border-indigo-100 transition-colors">
                <div className={`p-2.5 rounded-lg mt-1 ${
                  risk.severity === 'critico' ? 'bg-rose-100 text-rose-600' : 'bg-amber-100 text-amber-600'
                }`}>
                  <AlertTriangle size={20} />
                </div>
                <div className="flex-1">
                  <div className="flex justify-between items-start">
                    <h4 className="text-slate-900 font-bold">{risk.title}</h4>
                    <span className={`text-[10px] px-2 py-1 rounded-full border font-bold ${
                       risk.severity === 'critico' ? 'border-rose-200 text-rose-700 bg-rose-50' : 'border-amber-200 text-amber-700 bg-amber-50'
                    }`}>
                      {risk.severity.toUpperCase()}
                    </span>
                  </div>
                  <p className="text-xs text-slate-500 mt-1 uppercase tracking-wider font-bold">{risk.category}</p>
                  <div className="mt-3 flex items-center gap-4 text-xs font-medium text-slate-600">
                    <span>Prob: {risk.probability}%</span>
                    <span>Impacto: {risk.impact}%</span>
                    <span className="text-indigo-600">{risk.owner}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>
    </div>
  );
};