import { SalesData, Agent, Outlet, Exception, KPI } from '../types/sales';

export const mockKPIs: KPI[] = [
  { label: 'Total Sales', value: '₹45.2L', change: 12.5, trend: 'up' },
  { label: 'Potential Sales', value: '₹58.7L', change: -3.2, trend: 'down' },
  { label: 'Conversion Rate', value: '77.1%', change: 8.1, trend: 'up' },
  { label: 'Active Outlets', value: '1,247', change: 15.3, trend: 'up' },
];

export const mockAgents: Agent[] = [
  {
    id: '1',
    name: 'Arjun Kumar',
    zone: 'South Zone A',
    phone: '+91 98765 43210',
    email: 'arjun.kumar@abinbev.com',
    totalSales: 125000,
    target: 120000,
    outletVisits: 45,
    exceptionsRaised: 2,
    badge: 'Top Closer'
  },
  {
    id: '2',
    name: 'Priya Sharma',
    zone: 'South Zone B',
    phone: '+91 98765 43211',
    email: 'priya.sharma@abinbev.com',
    totalSales: 118000,
    target: 115000,
    outletVisits: 52,
    exceptionsRaised: 1,
    badge: 'Consistent Performer'
  },
  {
    id: '3',
    name: 'Vikram Reddy',
    zone: 'South Zone C',
    phone: '+91 98765 43212',
    email: 'vikram.reddy@abinbev.com',
    totalSales: 95000,
    target: 110000,
    outletVisits: 38,
    exceptionsRaised: 5,
  },
];

export const mockOutlets: Outlet[] = [
  {
    id: '1',
    name: 'City Mall Liquor Store',
    location: 'Bangalore',
    agent: 'Arjun Kumar',
    salesVolume: 85000,
    lastVisit: '2025-01-14',
    visitFrequency: 7,
    status: 'VIP',
    exceptionCount: 0
  },
  {
    id: '2',
    name: 'Highway Junction Bar',
    location: 'Chennai',
    agent: 'Priya Sharma',
    salesVolume: 45000,
    lastVisit: '2025-01-13',
    visitFrequency: 14,
    status: 'Regular',
    exceptionCount: 2
  },
  {
    id: '3',
    name: 'Downtown Pub',
    location: 'Hyderabad',
    agent: 'Vikram Reddy',
    salesVolume: 25000,
    lastVisit: '2025-01-10',
    visitFrequency: 21,
    status: 'Problematic',
    exceptionCount: 8
  },
];

export const mockExceptions: Exception[] = [
  {
    id: '1',
    type: 'Stock Out',
    severity: 'High',
    description: 'Budweiser 330ml bottles out of stock at City Mall',
    timestamp: '2025-01-15T10:30:00Z',
    agent: 'Arjun Kumar',
    outlet: 'City Mall Liquor Store',
    status: 'In Progress'
  },
  {
    id: '2',
    type: 'Payment Delay',
    severity: 'Medium',
    description: 'Outstanding payment of ₹25,000 from Highway Junction',
    timestamp: '2025-01-14T15:45:00Z',
    agent: 'Priya Sharma',
    outlet: 'Highway Junction Bar',
    status: 'Open'
  },
  {
    id: '3',
    type: 'Quality Issue',
    severity: 'Critical',
    description: 'Customer complaints about Stella Artois taste',
    timestamp: '2025-01-14T09:15:00Z',
    agent: 'Vikram Reddy',
    outlet: 'Downtown Pub',
    status: 'Open',
    predictive: true
  },
];

export const salesChartData = [
  { date: '2025-01-01', sales: 120000, target: 115000 },
  { date: '2025-01-02', sales: 135000, target: 118000 },
  { date: '2025-01-03', sales: 128000, target: 120000 },
  { date: '2025-01-04', sales: 142000, target: 125000 },
  { date: '2025-01-05', sales: 138000, target: 127000 },
  { date: '2025-01-06', sales: 155000, target: 130000 },
  { date: '2025-01-07', sales: 148000, target: 132000 },
];

export const zonePerformance = [
  { zone: 'South Zone A', sales: 450000, target: 420000, agents: 12 },
  { zone: 'South Zone B', sales: 380000, target: 390000, agents: 10 },
  { zone: 'South Zone C', sales: 320000, target: 350000, agents: 8 },
  { zone: 'South Zone D', sales: 410000, target: 400000, agents: 11 },
];

export const productSales = [
  { product: 'Budweiser', sales: 285000, change: 15.2 },
  { product: 'Corona', sales: 245000, change: 8.7 },
  { product: 'Stella Artois', sales: 195000, change: -5.3 },
  { product: 'Beck\'s', sales: 165000, change: 12.1 },
  { product: 'Hoegaarden', sales: 125000, change: 22.8 },
];