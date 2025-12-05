import type {
  Approval,
  RiskAlert,
  Transaction,
  Account,
  Project,
  KPI,
  AuditLog,
  RiskForecastPoint,
  RiskMatrixRow,
  CashFlowPoint
} from '../types';

export const mockApprovals: Approval[] = [
  {
    id: 'APR-001',
    type: 'payment',
    title: 'Pagamento Fornecedor Cloud Services',
    amount: 125000,
    requester: 'Carlos Silva',
    date: new Date('2025-12-03'),
    status: 'pending',
    riskScore: 15,
    aiRecommendation: 'approve',
    aiConfidence: 92,
    description: 'Pagamento mensal de serviços de cloud computing AWS',
    department: 'TI'
  },
  {
    id: 'APR-002',
    type: 'investment',
    title: 'Investimento em IA e Machine Learning',
    amount: 450000,
    requester: 'Ana Santos',
    date: new Date('2025-12-02'),
    status: 'pending',
    riskScore: 35,
    aiRecommendation: 'review',
    aiConfidence: 78,
    description: 'Aquisição de plataforma de IA para automação de processos',
    department: 'Inovação'
  },
  {
    id: 'APR-003',
    type: 'contract',
    title: 'Contrato Consultoria Segurança',
    amount: 280000,
    requester: 'Pedro Oliveira',
    date: new Date('2025-12-01'),
    status: 'approved',
    riskScore: 22,
    aiRecommendation: 'approve',
    aiConfidence: 88,
    description: 'Serviços de consultoria em segurança da informação',
    department: 'Segurança'
  },
  {
    id: 'APR-004',
    type: 'loan',
    title: 'Financiamento Equipamentos',
    amount: 850000,
    requester: 'Maria Costa',
    date: new Date('2025-11-30'),
    status: 'pending',
    riskScore: 42,
    aiRecommendation: 'review',
    aiConfidence: 65,
    description: 'Financiamento para aquisição de servidores e equipamentos',
    department: 'Infraestrutura'
  },
  {
    id: 'APR-005',
    type: 'payment',
    title: 'Licenças Microsoft 365',
    amount: 95000,
    requester: 'João Ferreira',
    date: new Date('2025-11-29'),
    status: 'approved',
    riskScore: 8,
    aiRecommendation: 'approve',
    aiConfidence: 95,
    description: 'Renovação anual de licenças Microsoft 365',
    department: 'TI'
  },
  {
    id: 'APR-006',
    type: 'payment',
    title: 'Pagamento Suspeito - Fornecedor Desconhecido',
    amount: 320000,
    requester: 'Usuário Externo',
    date: new Date('2025-12-04'),
    status: 'pending',
    riskScore: 85,
    aiRecommendation: 'reject',
    aiConfidence: 91,
    description: 'Pagamento para fornecedor não cadastrado previamente',
    department: 'Financeiro'
  }
];

export const mockRiskAlerts: RiskAlert[] = [
  {
    id: 'RISK-001',
    severity: 'critical',
    title: 'Tentativa de Acesso Não Autorizado',
    description: 'Múltiplas tentativas de login falhadas detectadas no sistema de core banking',
    timestamp: new Date('2025-12-04T14:32:00'),
    category: 'security',
    affectedArea: 'Core Banking System'
  },
  {
    id: 'RISK-002',
    severity: 'high',
    title: 'Anomalia em Transações Financeiras',
    description: 'Padrão atípico de transações detectado na conta empresarial',
    timestamp: new Date('2025-12-04T10:15:00'),
    category: 'fraud',
    affectedArea: 'Transações Corporativas'
  },
  {
    id: 'RISK-003',
    severity: 'medium',
    title: 'Compliance - Documentação Pendente',
    description: 'Documentos KYC pendentes de atualização para 15 clientes',
    timestamp: new Date('2025-12-03T16:45:00'),
    category: 'compliance',
    affectedArea: 'Onboarding de Clientes'
  },
  {
    id: 'RISK-004',
    severity: 'low',
    title: 'Atualização de Sistema Requerida',
    description: 'Sistema de backup necessita atualização de segurança',
    timestamp: new Date('2025-12-02T09:20:00'),
    category: 'operational',
    affectedArea: 'Infraestrutura'
  }
];

export const mockTransactions: Transaction[] = [
  {
    id: 'TRX-001',
    date: new Date('2025-12-04'),
    type: 'debit',
    amount: 125000,
    description: 'AWS Cloud Services',
    category: 'Tecnologia',
    account: 'Conta Corrente Principal',
    isAnomaly: false
  },
  {
    id: 'TRX-002',
    date: new Date('2025-12-04'),
    type: 'credit',
    amount: 450000,
    description: 'Receita Serviços Digitais',
    category: 'Receitas',
    account: 'Conta Corrente Principal',
    isAnomaly: false
  },
  {
    id: 'TRX-003',
    date: new Date('2025-12-03'),
    type: 'debit',
    amount: 890000,
    description: 'Transferência Internacional - Origem Desconhecida',
    category: 'Transferências',
    account: 'Conta Investimentos',
    isAnomaly: true
  },
  {
    id: 'TRX-004',
    date: new Date('2025-12-03'),
    type: 'debit',
    amount: 65000,
    description: 'Folha de Pagamento',
    category: 'Pessoal',
    account: 'Conta Corrente Principal',
    isAnomaly: false
  }
];

export const mockAccounts: Account[] = [
  {
    id: 'ACC-001',
    bankName: 'Banco Bradesco',
    accountNumber: '0001-23456-7',
    type: 'checking',
    balance: 2450000,
    currency: 'BRL',
    lastSync: new Date('2025-12-04T15:30:00')
  },
  {
    id: 'ACC-002',
    bankName: 'Banco Itaú',
    accountNumber: '0002-98765-4',
    type: 'savings',
    balance: 1850000,
    currency: 'BRL',
    lastSync: new Date('2025-12-04T15:28:00')
  },
  {
    id: 'ACC-003',
    bankName: 'XP Investimentos',
    accountNumber: '0003-45678-9',
    type: 'investment',
    balance: 5200000,
    currency: 'BRL',
    lastSync: new Date('2025-12-04T15:25:00')
  }
];

export const mockProjects: Project[] = [
  {
    id: 'PRJ-001',
    name: 'Modernização Core Banking',
    status: 'in-progress',
    budget: 3500000,
    spent: 1450000,
    startDate: new Date('2025-01-15'),
    endDate: new Date('2025-12-31'),
    owner: 'Rafael Rodrigues',
    category: 'digital'
  },
  {
    id: 'PRJ-002',
    name: 'Implementação Open Finance',
    status: 'in-progress',
    budget: 1200000,
    spent: 380000,
    startDate: new Date('2025-03-01'),
    endDate: new Date('2025-10-30'),
    owner: 'Ana Santos',
    category: 'digital'
  },
  {
    id: 'PRJ-003',
    name: 'Infraestrutura Cloud Migration',
    status: 'in-progress',
    budget: 2800000,
    spent: 1950000,
    startDate: new Date('2024-11-01'),
    endDate: new Date('2025-06-30'),
    owner: 'Carlos Silva',
    category: 'infrastructure'
  },
  {
    id: 'PRJ-004',
    name: 'Plataforma de IA e Automação',
    status: 'planning',
    budget: 1500000,
    spent: 120000,
    startDate: new Date('2025-05-01'),
    endDate: new Date('2026-02-28'),
    owner: 'Maria Costa',
    category: 'innovation'
  },
  {
    id: 'PRJ-005',
    name: 'Security Operations Center',
    status: 'completed',
    budget: 950000,
    spent: 920000,
    startDate: new Date('2024-06-01'),
    endDate: new Date('2025-01-31'),
    owner: 'Pedro Oliveira',
    category: 'security'
  }
];

export const mockKPIs: KPI[] = [
  {
    label: 'Aprovações Pendentes',
    value: '12',
    change: -15,
    trend: 'down'
  },
  {
    label: 'Score de Compliance',
    value: '94%',
    change: 2,
    trend: 'up'
  },
  {
    label: 'Transações Processadas',
    value: '1.2M',
    change: 8,
    trend: 'up'
  },
  {
    label: 'Tempo Médio de Aprovação',
    value: '4.2h',
    change: -22,
    trend: 'down'
  },
  {
    label: 'Alertas de Risco Ativos',
    value: '8',
    change: -3,
    trend: 'down'
  },
  {
    label: 'Projetos em Andamento',
    value: '5',
    change: 0,
    trend: 'stable'
  }
];

export const mockAuditLogs: AuditLog[] = [
  {
    id: 'AUD-001',
    timestamp: new Date('2025-12-04T15:45:00'),
    user: 'admin@finautomate.com',
    action: 'Aprovação de Pagamento',
    resource: 'APR-003',
    result: 'success',
    ipAddress: '192.168.1.100'
  },
  {
    id: 'AUD-002',
    timestamp: new Date('2025-12-04T14:32:00'),
    user: 'security@finautomate.com',
    action: 'Bloqueio de Acesso',
    resource: 'Sistema Core',
    result: 'success',
    ipAddress: '203.45.67.89'
  },
  {
    id: 'AUD-003',
    timestamp: new Date('2025-12-04T13:20:00'),
    user: 'user@finautomate.com',
    action: 'Tentativa de Login',
    resource: 'Dashboard',
    result: 'failure',
    ipAddress: '10.0.0.55'
  }
];

export const mockRiskForecast: RiskForecastPoint[] = [
  { label: 'H-48h', incidents: 6, prevented: 14, anomalies: 3 },
  { label: 'H-24h', incidents: 4, prevented: 12, anomalies: 2 },
  { label: 'Agora', incidents: 3, prevented: 15, anomalies: 3 },
  { label: 'H+24h', incidents: 2, prevented: 16, anomalies: 2 },
  { label: 'H+72h', incidents: 2, prevented: 18, anomalies: 1 }
];

export const mockRiskMatrix: RiskMatrixRow[] = [
  { category: 'Fraude', low: 1, medium: 2, high: 2, critical: 1 },
  { category: 'Compliance', low: 0, medium: 3, high: 1, critical: 0 },
  { category: 'Segurança', low: 1, medium: 1, high: 2, critical: 1 },
  { category: 'Operacional', low: 2, medium: 2, high: 1, critical: 0 }
];

export const mockCashFlow: CashFlowPoint[] = [
  { label: 'Seg', credits: 1.2, debits: 0.82 },
  { label: 'Ter', credits: 0.95, debits: 0.65 },
  { label: 'Qua', credits: 1.35, debits: 0.92 },
  { label: 'Qui', credits: 1.05, debits: 0.78 },
  { label: 'Sex', credits: 1.5, debits: 1.02 }
];
