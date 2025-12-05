import { ScrollText, Scale, ShieldCheck } from 'lucide-react';

const ContextBanner = () => (
  <div className="bg-white border border-indigo-100 rounded-2xl p-6 mb-8 relative overflow-hidden shadow-sm">
    <div className="relative z-10 flex items-start gap-4">
      <div className="p-3 bg-emerald-50 rounded-xl text-emerald-600">
        <Scale size={24} />
      </div>
      <div>
        <h3 className="font-bold text-lg text-slate-900 mb-1">Governança & Auditoria</h3>
        <p className="text-slate-500 text-sm leading-relaxed max-w-3xl">
          Repositório central de políticas, auditorias e conformidade regulatória.
          <br/><strong>Pilar Estratégico:</strong> Assegura que a velocidade da inovação não comprometa a segurança jurídica e operacional da instituição.
        </p>
      </div>
    </div>
  </div>
);

export const Governance = () => {
  const policies = [
    { id: 1, name: 'Política InfoSec v4.2', status: 'Ativo', reviewDate: '15/06/2025', owner: 'Escritório CISO' },
    { id: 2, name: 'Diretrizes de Privacidade (LGPD)', status: 'Em Revisão', reviewDate: '28/02/2025', owner: 'Jurídico' },
    { id: 3, name: 'Padrões de Arquitetura Cloud', status: 'Ativo', reviewDate: '01/12/2025', owner: 'Arq. Corporativa' },
    { id: 4, name: 'Gestão de Risco de Fornecedores', status: 'Ativo', reviewDate: '10/04/2025', owner: 'Compras' },
  ];

  return (
    <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-700">
      <ContextBanner />

      <div>
        <h2 className="text-2xl font-bold text-slate-900 mb-2">Governança & Controles</h2>
        <p className="text-slate-500">Gestão de políticas, logs de auditoria e alinhamento regulatório.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-sm">
          <div className="flex items-center gap-3 mb-6">
            <div className="p-2 bg-indigo-50 rounded-lg text-indigo-600">
              <Scale size={24} />
            </div>
            <h3 className="font-bold text-slate-900 text-lg">Políticas Ativas</h3>
          </div>
          <div className="space-y-4">
            {policies.map((policy) => (
              <div key={policy.id} className="flex items-center justify-between p-4 bg-slate-50 border border-slate-100 rounded-xl hover:border-indigo-200 transition-colors">
                <div className="flex items-start gap-3">
                  <ScrollText size={20} className="text-slate-400 mt-1" />
                  <div>
                    <p className="text-sm font-bold text-slate-900">{policy.name}</p>
                    <p className="text-xs text-slate-500 font-medium">{policy.owner}</p>
                  </div>
                </div>
                <span className={`px-2 py-1 text-xs font-bold rounded ${
                  policy.status === 'Ativo' ? 'bg-emerald-100 text-emerald-700' : 'bg-amber-100 text-amber-700'
                }`}>
                  {policy.status.toUpperCase()}
                </span>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-sm">
          <div className="flex items-center gap-3 mb-6">
             <div className="p-2 bg-emerald-50 rounded-lg text-emerald-600">
              <ShieldCheck size={24} />
            </div>
            <h3 className="font-bold text-slate-900 text-lg">Prontidão para Auditoria</h3>
          </div>
          
          <div className="space-y-6">
            <div>
              <div className="flex justify-between text-sm mb-2">
                <span className="text-slate-600 font-medium">Controles ISO 27001</span>
                <span className="text-emerald-600 font-bold">92%</span>
              </div>
              <div className="w-full h-2.5 bg-slate-100 rounded-full overflow-hidden">
                <div className="h-full bg-emerald-500 w-[92%] rounded-full"></div>
              </div>
            </div>
             <div>
              <div className="flex justify-between text-sm mb-2">
                <span className="text-slate-600 font-medium">Compliance PCI-DSS</span>
                <span className="text-emerald-600 font-bold">100%</span>
              </div>
              <div className="w-full h-2.5 bg-slate-100 rounded-full overflow-hidden">
                <div className="h-full bg-emerald-500 w-full rounded-full"></div>
              </div>
            </div>
             <div>
              <div className="flex justify-between text-sm mb-2">
                <span className="text-slate-600 font-medium">Resolução BACEN 4.893</span>
                <span className="text-amber-600 font-bold">78%</span>
              </div>
              <div className="w-full h-2.5 bg-slate-100 rounded-full overflow-hidden">
                <div className="h-full bg-amber-500 w-[78%] rounded-full"></div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};