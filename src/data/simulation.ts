import { subDays } from 'date-fns';

// Types
export interface Transaction {
  id: string;
  date: string;
  entity: string;
  amount: number;
  status: 'concluido' | 'pendente' | 'falha';
  category: 'infra_nuvem' | 'licencas_software' | 'pessoal' | 'marketing' | 'juridico';
}

export interface KPIMetric {
  label: string;
  value: string;
  trend: number; // percentage
  trendDirection: 'up' | 'down' | 'neutral';
  description: string;
}

export interface RiskItem {
  id: string;
  title: string;
  severity: 'critico' | 'alto' | 'medio' | 'baixo';
  category: 'ciberseguranca' | 'compliance' | 'operacional' | 'financeiro';
  status: 'ativo' | 'mitigado' | 'monitorando';
  probability: number; // 0-100
  impact: number; // 0-100
  owner: string;
}

export interface Project {
  id: string;
  name: string;
  budget: number;
  spent: number;
  progress: number; // 0-100
  status: 'no_prazo' | 'risco' | 'atrasado';
  deadline: string;
  teamSize: number;
}

export interface APIMetric {
  timestamp: string;
  latency: number;
  requests: number;
  errors: number;
}

// Generators
const generateTransactions = (count: number): Transaction[] => {
  const categories = ['infra_nuvem', 'licencas_software', 'pessoal', 'marketing', 'juridico'] as const;
  const statuses = ['concluido', 'pendente', 'falha'] as const;
  const entities = ['AWS Service', 'Microsoft Azure', 'Salesforce', 'Oracle Cloud', 'Google Cloud', 'Snowflake'];

  return Array.from({ length: count }).map((_, i) => ({
    id: `TRX-${10000 + i}`,
    date: subDays(new Date(), Math.floor(Math.random() * 30)).toISOString(),
    entity: entities[Math.floor(Math.random() * entities.length)],
    amount: Math.floor(Math.random() * 50000) + 1000,
    status: statuses[Math.floor(Math.random() * statuses.length)],
    category: categories[Math.floor(Math.random() * categories.length)],
  }));
};

const generateRisks = (count: number): RiskItem[] => {
  const categories = ['ciberseguranca', 'compliance', 'operacional', 'financeiro'] as const;
  const severities = ['critico', 'alto', 'medio', 'baixo'] as const;
  
  return Array.from({ length: count }).map((_, i) => ({
    id: `RSK-${2024}-${i}`,
    title: `Cenário de Risco ${i + 1}: Impacto potencial em ${categories[Math.floor(Math.random() * categories.length)]}`,
    severity: severities[Math.floor(Math.random() * severities.length)],
    category: categories[Math.floor(Math.random() * categories.length)],
    status: Math.random() > 0.7 ? 'mitigado' : 'ativo',
    probability: Math.floor(Math.random() * 100),
    impact: Math.floor(Math.random() * 100),
    owner: `Diretor de ${['Tecnologia', 'Operações', 'Finanças'][Math.floor(Math.random() * 3)]}`,
  }));
};

const generateProjects = (): Project[] => [
  { id: 'PRJ-001', name: 'Migração Core Bancário', budget: 15000000, spent: 8500000, progress: 65, status: 'no_prazo', deadline: '31/12/2025', teamSize: 45 },
  { id: 'PRJ-002', name: 'Gateway Open Finance', budget: 5000000, spent: 1200000, progress: 25, status: 'no_prazo', deadline: '30/06/2025', teamSize: 12 },
  { id: 'PRJ-003', name: 'Detecção Fraude IA', budget: 3500000, spent: 3100000, progress: 90, status: 'risco', deadline: '15/03/2025', teamSize: 8 },
  { id: 'PRJ-004', name: 'Descomissionamento Legado', budget: 2000000, spent: 500000, progress: 15, status: 'atrasado', deadline: '01/09/2025', teamSize: 5 },
  { id: 'PRJ-005', name: 'Modernização Data Lake', budget: 8000000, spent: 2000000, progress: 30, status: 'no_prazo', deadline: '01/01/2026', teamSize: 20 },
];

const generateAPIMetrics = (hours: number): APIMetric[] => {
  return Array.from({ length: hours }).map((_, i) => ({
    timestamp: new Date(subDays(new Date(), 1).setHours(i, 0, 0, 0)).toISOString(),
    latency: 100 + Math.random() * 200, // ms
    requests: 5000 + Math.floor(Math.random() * 10000),
    errors: Math.floor(Math.random() * 50),
  }));
};

// Dashboard KPIs
export const getKPIs = (): KPIMetric[] => [
  { label: 'Total CAPEX (YTD)', value: 'R$ 42.5M', trend: 12.5, trendDirection: 'up', description: 'vs. ano anterior' },
  { label: 'Adoção Digital', value: '87%', trend: 5.2, trendDirection: 'up', description: 'base ativa' },
  { label: 'Latência Média API', value: '142ms', trend: -8.4, trendDirection: 'up', description: 'melhoria perf.' }, 
  { label: 'Exposição a Risco', value: 'R$ 12.1M', trend: -2.1, trendDirection: 'down', description: 'incidentes mitigados' },
];

// Exported Dataset
export const mockData = {
  transactions: generateTransactions(200),
  risks: generateRisks(25),
  projects: generateProjects(),
  apiMetrics: generateAPIMetrics(24),
  kpis: getKPIs(),
};
