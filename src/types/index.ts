export interface Approval {
  id: string;
  type: 'payment' | 'contract' | 'investment' | 'loan';
  title: string;
  amount: number;
  requester: string;
  date: Date;
  status: 'pending' | 'approved' | 'rejected';
  riskScore: number;
  aiRecommendation: 'approve' | 'reject' | 'review';
  aiConfidence: number;
  description: string;
  department: string;
}

export interface RiskAlert {
  id: string;
  severity: 'low' | 'medium' | 'high' | 'critical';
  title: string;
  description: string;
  timestamp: Date;
  category: 'fraud' | 'compliance' | 'security' | 'operational';
  affectedArea: string;
}

export interface Transaction {
  id: string;
  date: Date;
  type: 'credit' | 'debit';
  amount: number;
  description: string;
  category: string;
  account: string;
  isAnomaly: boolean;
}

export interface Account {
  id: string;
  bankName: string;
  accountNumber: string;
  type: 'checking' | 'savings' | 'investment';
  balance: number;
  currency: string;
  lastSync: Date;
}

export interface Project {
  id: string;
  name: string;
  status: 'planning' | 'in-progress' | 'completed' | 'on-hold';
  budget: number;
  spent: number;
  startDate: Date;
  endDate: Date;
  owner: string;
  category: 'infrastructure' | 'digital' | 'security' | 'innovation';
}

export interface KPI {
  label: string;
  value: string | number;
  change: number;
  trend: 'up' | 'down' | 'stable';
}

export interface AuditLog {
  id: string;
  timestamp: Date;
  user: string;
  action: string;
  resource: string;
  result: 'success' | 'failure';
  ipAddress: string;
}

export interface RiskForecastPoint {
  label: string;
  incidents: number;
  prevented: number;
  anomalies: number;
}

export interface RiskMatrixRow {
  category: string;
  low: number;
  medium: number;
  high: number;
  critical: number;
}

export interface CashFlowPoint {
  label: string;
  credits: number;
  debits: number;
}
