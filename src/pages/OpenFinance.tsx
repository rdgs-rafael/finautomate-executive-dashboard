import { Globe2, Server, Zap, Database, CheckCircle2, XCircle } from 'lucide-react';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { mockData } from '../data/simulation';

const ContextBanner = () => (
  <div className="bg-white border border-indigo-100 rounded-2xl p-6 mb-8 relative overflow-hidden shadow-sm">
    <div className="relative z-10 flex items-start gap-4">
      <div className="p-3 bg-blue-50 rounded-xl text-blue-600">
        <Globe2 size={24} />
      </div>
      <div>
        <h3 className="font-bold text-lg text-slate-900 mb-1">Ecosistema Open Finance & API Gateway</h3>
        <p className="text-slate-500 text-sm leading-relaxed max-w-3xl">
          Centro de comando para integrações com parceiros externos, bancos e fintechs.
          <br/><strong>Foco em Inovação:</strong> Monitoramento de latência em tempo real e saúde das conexões para garantir uma experiência fluida e escalável em um ambiente de alta demanda.
        </p>
      </div>
    </div>
  </div>
);

export const OpenFinance = () => {
  const partners = [
    { name: 'Banco A', status: 'conectado', latency: '45ms', uptime: '99.99%' },
    { name: 'Fintech B', status: 'conectado', latency: '120ms', uptime: '99.95%' },
    { name: 'Seguradora C', status: 'degradado', latency: '450ms', uptime: '98.50%' },
    { name: 'Corretora D', status: 'conectado', latency: '85ms', uptime: '99.98%' },
    { name: 'Bureau Crédito E', status: 'manutencao', latency: '-', uptime: '-' },
  ];

  return (
    <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-700">
      <ContextBanner />

      <div className="flex justify-between items-start">
        <div>
          <h2 className="text-2xl font-bold text-slate-900 mb-2">Open Finance</h2>
          <p className="text-slate-500">Performance de Gateway, conectividade de parceiros e telemetria.</p>
        </div>
        <div className="flex items-center gap-2 px-4 py-2 bg-emerald-50 border border-emerald-100 rounded-xl">
            <Globe2 className="text-emerald-600" size={20} />
            <span className="text-emerald-700 font-bold text-sm">Gateway Ativo</span>
        </div>
      </div>

      {/* System Status Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white border border-slate-200 p-6 rounded-2xl relative overflow-hidden shadow-sm group hover:shadow-md transition-all">
          <div className="absolute top-0 right-0 p-4 opacity-5 group-hover:opacity-10 transition-opacity text-indigo-600">
            <Server size={100} />
          </div>
          <p className="text-slate-500 text-sm font-bold">Requisições API (24h)</p>
          <h3 className="text-4xl font-bold text-slate-900 mt-2">4.2M</h3>
          <div className="flex items-center gap-2 mt-4 text-sm text-emerald-600 font-medium">
            <Zap size={16} fill="currentColor" />
            <span>+12% de pico suportado</span>
          </div>
        </div>

        <div className="bg-white border border-slate-200 p-6 rounded-2xl relative overflow-hidden shadow-sm group hover:shadow-md transition-all">
          <div className="absolute top-0 right-0 p-4 opacity-5 group-hover:opacity-10 transition-opacity text-blue-600">
            <Database size={100} />
          </div>
          <p className="text-slate-500 text-sm font-bold">Tempo Médio de Resposta</p>
          <h3 className="text-4xl font-bold text-slate-900 mt-2">142ms</h3>
          <div className="flex items-center gap-2 mt-4 text-sm text-emerald-600 font-medium">
            <CheckCircle2 size={16} />
            <span>Dentro do SLA (200ms)</span>
          </div>
        </div>

        <div className="bg-white border border-slate-200 p-6 rounded-2xl relative overflow-hidden shadow-sm group hover:shadow-md transition-all">
          <div className="absolute top-0 right-0 p-4 opacity-5 group-hover:opacity-10 transition-opacity text-rose-600">
            <XCircle size={100} />
          </div>
          <p className="text-slate-500 text-sm font-bold">Taxa de Erros</p>
          <h3 className="text-4xl font-bold text-slate-900 mt-2">0.02%</h3>
          <div className="flex items-center gap-2 mt-4 text-sm text-slate-400 font-medium">
            <span>Estável vs semana anterior</span>
          </div>
        </div>
      </div>

      {/* Main Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Latency Chart */}
        <div className="lg:col-span-2 bg-white border border-slate-200 rounded-2xl p-6 shadow-sm">
          <h3 className="font-bold text-slate-900 text-lg mb-6">Latência & Throughput</h3>
          <div className="h-[350px]">
             <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={mockData.apiMetrics}>
                <defs>
                  <linearGradient id="colorLatency" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#8b5cf6" stopOpacity={0.2}/>
                    <stop offset="95%" stopColor="#8b5cf6" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" vertical={false} />
                <XAxis dataKey="timestamp" tickFormatter={(t) => new Date(t).getHours() + 'h'} stroke="#94a3b8" tick={{fontSize: 12}} />
                <YAxis stroke="#94a3b8" tick={{fontSize: 12}} />
                <Tooltip 
                  contentStyle={{ backgroundColor: '#fff', borderColor: '#e2e8f0', borderRadius: '12px', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
                  itemStyle={{ color: '#1e293b' }}
                />
                <Area type="monotone" dataKey="latency" stroke="#8b5cf6" strokeWidth={3} fillOpacity={1} fill="url(#colorLatency)" name="Latência (ms)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Partner Status */}
        <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-sm">
          <h3 className="font-bold text-slate-900 text-lg mb-6">Conexões de Parceiros</h3>
          <div className="space-y-4">
            {partners.map((p) => (
              <div key={p.name} className="flex items-center justify-between p-4 rounded-xl bg-slate-50 border border-slate-100">
                <div className="flex items-center gap-3">
                  <div className={`w-2.5 h-2.5 rounded-full ${
                    p.status === 'conectado' ? 'bg-emerald-500 shadow-lg shadow-emerald-500/30' :
                    p.status === 'degradado' ? 'bg-amber-500 shadow-lg shadow-amber-500/30' : 'bg-rose-500 shadow-lg shadow-rose-500/30'
                  }`}></div>
                  <div>
                    <p className="text-sm font-bold text-slate-900">{p.name}</p>
                    <p className="text-xs text-slate-500 font-medium">{p.latency !== '-' ? `Latência: ${p.latency}` : 'Offline'}</p>
                  </div>
                </div>
                <div className="text-right">
                  <p className={`text-xs font-bold ${
                     p.status === 'conectado' ? 'text-emerald-600' :
                     p.status === 'degradado' ? 'text-amber-600' : 'text-rose-600'
                  }`}>
                    {p.uptime}
                  </p>
                  <p className="text-[10px] text-slate-400 uppercase font-bold">Uptime</p>
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>
    </div>
  );
};