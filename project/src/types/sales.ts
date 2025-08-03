export interface SalesData {
  id: string;
  date: string;
  zone: string;
  agent: string;
  outlet: string;
  product: string;
  quantity: number;
  value: number;
  target: number;
}

export interface Agent {
  id: string;
  name: string;
  zone: string;
  phone: string;
  email: string;
  totalSales: number;
  target: number;
  outletVisits: number;
  exceptionsRaised: number;
  badge?: 'Top Closer' | 'Consistent Performer' | 'Rising Star';
}

export interface Outlet {
  id: string;
  name: string;
  location: string;
  agent: string;
  salesVolume: number;
  lastVisit: string;
  visitFrequency: number;
  status: 'New' | 'Problematic' | 'VIP' | 'Regular';
  exceptionCount: number;
}

export interface Exception {
  id: string;
  type: string;
  severity: 'Low' | 'Medium' | 'High' | 'Critical';
  description: string;
  timestamp: string;
  agent: string;
  outlet: string;
  status: 'Open' | 'In Progress' | 'Resolved';
  predictive?: boolean;
}

export interface KPI {
  label: string;
  value: string;
  change: number;
  trend: 'up' | 'down' | 'stable';
}