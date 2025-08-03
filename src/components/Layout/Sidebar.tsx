import React from 'react';
import { 
  BarChart3, 
  TrendingUp, 
  Users, 
  MapPin, 
  AlertTriangle, 
  FileText, 
  Target, 
  Settings 
} from 'lucide-react';

interface SidebarProps {
  activeTab: string;
  onTabChange: (tab: string) => void;
}

const menuItems = [
  { id: 'dashboard', label: 'Dashboard', icon: BarChart3 },
  { id: 'intelligence', label: 'Sales Intelligence', icon: TrendingUp },
  { id: 'agents', label: 'Agent Performance', icon: Users },
  { id: 'outlets', label: 'Outlet Performance', icon: MapPin },
  { id: 'exceptions', label: 'Exceptions & Issues', icon: AlertTriangle },
  { id: 'reports', label: 'Reports & Exports', icon: FileText },
  { id: 'planning', label: 'Strategic Planning', icon: Target },
  { id: 'settings', label: 'Settings', icon: Settings },
];

export default function Sidebar({ activeTab, onTabChange }: SidebarProps) {
  return (
    <div className="w-64 bg-black text-white h-full flex flex-col">
      <div className="p-6 border-b border-gray-800">
        <div className="flex items-center space-x-3">
          <div className="w-8 h-8 bg-gradient-to-r from-yellow-400 to-yellow-600 rounded-lg flex items-center justify-center">
            <span className="text-black font-bold text-sm">AB</span>
          </div>
          <div>
            <h1 className="text-lg font-bold">AB InBev</h1>
            <p className="text-xs text-gray-400">Sales Dashboard</p>
          </div>
        </div>
      </div>

      <nav className="flex-1 p-4">
        <div className="space-y-2">
          {menuItems.map((item) => {
            const Icon = item.icon;
            return (
              <button
                key={item.id}
                onClick={() => onTabChange(item.id)}
                className={`w-full flex items-center space-x-3 px-4 py-3 rounded-lg transition-all duration-200 text-left ${
                  activeTab === item.id
                    ? 'bg-gradient-to-r from-yellow-400 to-yellow-600 text-black'
                    : 'text-gray-300 hover:bg-gray-800 hover:text-white'
                }`}
              >
                <Icon size={20} />
                <span className="text-sm font-medium">{item.label}</span>
              </button>
            );
          })}
        </div>
      </nav>

      <div className="p-4 border-t border-gray-800">
        <div className="flex items-center space-x-3">
          <div className="w-10 h-10 bg-gray-700 rounded-full flex items-center justify-center">
            <span className="text-sm font-medium">RN</span>
          </div>
          <div>
            <p className="text-sm font-medium">Rajesh Nair</p>
            <p className="text-xs text-gray-400">Sales Manager - South</p>
          </div>
        </div>
      </div>
    </div>
  );
}