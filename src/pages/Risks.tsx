import { useState } from 'react';
import { AlertTriangle, ShieldCheck, Activity, Lock } from 'lucide-react';
import { ScatterChart, Scatter, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell, ReferenceLine } from 'recharts';
import { mockData, type RiskItem } from '../data/simulation';

const ContextBanner = () => (
  <div className="bg-white border border-indigo-100 rounded-2xl p-6 mb-8 relative overflow-hidden shadow-sm">
    <div className="relative z-10 flex items-start gap-4">
      <div className="p-3 bg-rose-50 rounded-xl text-rose-600">
        <ShieldCheck size={24} />
      </div>
      <div>
        <h3 className="font-bold text-lg text-slate-900 mb-1">Gestão de Riscos & Compliance</h3>
        <p className="text-slate-500 text-sm leading-relaxed max-w-3xl">
          Monitoramento ativo de ameaças cibernéticas, riscos operacionais e conformidade regulatória (LGPD/BACEN).
          <br/><strong>Inovação em Governança:</strong> Utilização de matriz de risco dinâmica para priorização automática de incidentes baseada em impacto financeiro e probabilidade.
        </p>
      </div>
    </div>
  </div>
);

export const Risks = () => {
  const [filter, setFilter] = useState<'all' | 'critico' | 'alto' | 'medio'>('all');

  const filteredRisks = mockData.risks.filter(r => filter === 'all' || r.severity === filter);

  // Prepare data for Matrix (Scatter plot)
  const matrixData = filteredRisks.map(r => ({
    x: r.impact,
    y: r.probability,
    z: r.severity === 'critico' ? 300 : r.severity === 'alto' ? 200 : 100,
    payload: r
  }));

  const StatCard = ({ title, value, sub, icon: Icon, color }: any) => (
    <div className="bg-white border border-slate-200 rounded-2xl p-5 flex items-start justify-between shadow-sm">
      <div>
        <p className="text-slate-500 text-sm font-medium mb-1">{title}</p>
        <h3 className="text-2xl font-bold text-slate-900">{value}</h3>
        <p className="text-xs text-slate-400 mt-1">{sub}</p>
      </div>
      <div className={`p-3 rounded-xl ${color} bg-opacity-10`}>
        <Icon className={color.replace('bg-', 'text-')} size={24} />
      </div>
    </div>
  );

  return (
    <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-700">
      <ContextBanner />

      <div className="flex justify-between items-end">
        <div>
          <h2 className="text-2xl font-bold text-slate-900 mb-2">Gestão de Riscos (ERM)</h2>
          <p className="text-slate-500">Framework de controle e monitoramento de ameaças.</p>
        </div>
        <div className="flex gap-2 bg-slate-100 p-1 rounded-xl">
           <button 
            onClick={() => setFilter('all')}
            className={`px-4 py-2 rounded-lg text-sm font-bold transition-all ${filter === 'all' ? 'bg-white text-indigo-600 shadow-sm' : 'text-slate-500 hover:text-slate-700'}`}
          >
            Todos
          </button>
           <button 
            onClick={() => setFilter('critico')}
            className={`px-4 py-2 rounded-lg text-sm font-bold transition-all ${filter === 'critico' ? 'bg-white text-rose-600 shadow-sm' : 'text-slate-500 hover:text-slate-700'}`}
          >
            Apenas Críticos
          </button>
        </div>
      </div>

      {/* Stats Row */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <StatCard 
          title="Riscos Ativos" 
          value={mockData.risks.filter(r => r.status === 'ativo').length} 
          sub="+2 vs mês anterior"
          icon={AlertTriangle} 
          color="text-amber-500 bg-amber-500" 
        />
        <StatCard 
          title="Exposição Financeira" 
          value="R$ 12.4M" 
          sub="Impacto potencial máximo"
          icon={Activity} 
          color="text-rose-500 bg-rose-500" 
        />
        <StatCard 
          title="Score de Compliance" 
          value="94.2%" 
          sub="Aderência BACEN / LGPD"
          icon={ShieldCheck} 
          color="text-emerald-500 bg-emerald-500" 
        />
         <StatCard 
          title="Incidentes de Seg." 
          value="0" 
          sub="Últimos 30 dias"
          icon={Lock} 
          color="text-indigo-500 bg-indigo-500" 
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Risk Matrix */}
        <div className="lg:col-span-2 bg-white border border-slate-200 rounded-2xl p-6 shadow-sm">
          <h3 className="font-bold text-slate-900 text-lg mb-6">Matriz de Probabilidade vs. Impacto</h3>
          <div className="h-[400px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <ScatterChart margin={{ top: 20, right: 20, bottom: 20, left: 20 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
                <XAxis type="number" dataKey="x" name="Impacto" unit="%" stroke="#94a3b8" label={{ value: 'Impacto no Negócio', position: 'bottom', fill: '#64748b' }} domain={[0, 100]} />
                <YAxis type="number" dataKey="y" name="Probabilidade" unit="%" stroke="#94a3b8" label={{ value: 'Probabilidade', angle: -90, position: 'left', fill: '#64748b' }} domain={[0, 100]} />
                <Tooltip 
                  cursor={{ strokeDasharray: '3 3' }}
                  content={({ active, payload }) => {
                    if (active && payload && payload.length) {
                      const data = payload[0].payload.payload as RiskItem;
                      return (
                        <div className="bg-white border border-slate-200 p-4 rounded-xl shadow-xl">
                          <p className="text-slate-900 font-bold mb-1">{data.title}</p>
                          <p className="text-slate-500 text-xs font-medium">Categoria: {data.category}</p>
                          <p className={`text-xs font-bold mt-1 ${
                             data.severity === 'critico' ? 'text-rose-600' : 'text-amber-600'
                          }`}>Severidade: {data.severity.toUpperCase()}</p>
                        </div>
                      );
                    }
                    return null;
                  }}
                />
                <ReferenceLine y={50} stroke="#cbd5e1" strokeDasharray="3 3" />
                <ReferenceLine x={50} stroke="#cbd5e1" strokeDasharray="3 3" />
                <Scatter name="Risks" data={matrixData} fill="#8884d8">
                  {matrixData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={
                      entry.payload.severity === 'critico' ? '#f43f5e' : 
                      entry.payload.severity === 'alto' ? '#f97316' : 
                      entry.payload.severity === 'medio' ? '#eab308' : '#3b82f6'
                    } />
                  ))}
                </Scatter>
              </ScatterChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Action Plan / Mitigation */}
        <div className="bg-white border border-slate-200 rounded-2xl p-6 flex flex-col shadow-sm">
          <h3 className="font-bold text-slate-900 text-lg mb-6">Plano de Mitigação</h3>
          <div className="flex-1 overflow-y-auto pr-2 custom-scrollbar space-y-4">
            {filteredRisks.slice(0, 6).map((risk) => (
              <div key={risk.id} className="p-4 rounded-xl bg-slate-50 border border-slate-100 hover:border-indigo-200 transition-colors">
                <div className="flex justify-between mb-2">
                  <span className={`text-[10px] font-bold px-2 py-1 rounded-md border ${
                    risk.severity === 'critico' ? 'border-rose-200 text-rose-700 bg-rose-100' : 
                    'border-amber-200 text-amber-700 bg-amber-100'
                  }`}>
                    {risk.severity.toUpperCase()}
                  </span>
                  <span className="text-xs text-slate-500 font-medium">Responsável: {risk.owner.split(' ').slice(2).join(' ')}</span>
                </div>
                <p className="text-sm text-slate-900 font-semibold mb-3 leading-tight">{risk.title}</p>
                
                <div className="space-y-2">
                  <div className="flex justify-between text-xs text-slate-500">
                    <span className="font-medium">Progresso da Mitigação</span>
                    <span className="text-indigo-600 font-bold">{Math.floor(Math.random() * 100)}%</span>
                  </div>
                  <div className="w-full bg-slate-200 rounded-full h-2">
                    <div className="bg-indigo-600 h-2 rounded-full" style={{ width: `${Math.floor(Math.random() * 100)}%` }}></div>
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