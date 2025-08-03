import React from 'react';
import { Bell, Moon, Users, Shield, Palette } from 'lucide-react';
import Chart from '../components/UI/Chart';

export default function Settings() {
  return (
    <div className="p-6 bg-gray-50 min-h-screen">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Alert Preferences */}
        <Chart title="Alert Preferences">
          <div className="space-y-4">
            {[
              { label: 'Sales Target Alerts', description: 'Get notified when agents fall below 90% target', enabled: true },
              { label: 'Exception Notifications', description: 'Real-time alerts for critical issues', enabled: true },
              { label: 'Weekly Performance Summary', description: 'Automated weekly team performance email', enabled: false },
              { label: 'Predictive Alerts', description: 'AI-powered predictions for potential issues', enabled: true },
            ].map((alert, index) => (
              <div key={index} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                <div className="flex items-center space-x-3">
                  <Bell size={20} className="text-gray-600" />
                  <div>
                    <p className="font-medium text-black">{alert.label}</p>
                    <p className="text-sm text-gray-600">{alert.description}</p>
                  </div>
                </div>
                <label className="relative inline-flex items-center cursor-pointer">
                  <input
                    type="checkbox"
                    defaultChecked={alert.enabled}
                    className="sr-only peer"
                  />
                  <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-yellow-500"></div>
                </label>
              </div>
            ))}
          </div>
        </Chart>

        {/* Appearance Settings */}
        <Chart title="Appearance & Access">
          <div className="space-y-4">
            <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
              <div className="flex items-center space-x-3">
                <Moon size={20} className="text-gray-600" />
                <div>
                  <p className="font-medium text-black">Dark Mode</p>
                  <p className="text-sm text-gray-600">Switch to dark theme</p>
                </div>
              </div>
              <label className="relative inline-flex items-center cursor-pointer">
                <input type="checkbox" className="sr-only peer" />
                <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-yellow-500"></div>
              </label>
            </div>

            <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
              <div className="flex items-center space-x-3">
                <Users size={20} className="text-gray-600" />
                <div>
                  <p className="font-medium text-black">Role Access</p>
                  <p className="text-sm text-gray-600">Sales Manager - South Zone</p>
                </div>
              </div>
              <button className="px-3 py-1.5 bg-black text-white text-sm rounded-lg hover:bg-gray-800 transition-colors">
                Manage
              </button>
            </div>

            <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
              <div className="flex items-center space-x-3">
                <Shield size={20} className="text-gray-600" />
                <div>
                  <p className="font-medium text-black">Data Access</p>
                  <p className="text-sm text-gray-600">Configure data visibility</p>
                </div>
              </div>
              <button className="px-3 py-1.5 bg-black text-white text-sm rounded-lg hover:bg-gray-800 transition-colors">
                Configure
              </button>
            </div>
          </div>
        </Chart>
      </div>

      {/* Agent Assignment */}
      <Chart title="Agent & Outlet Management" className="mt-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div>
            <h4 className="font-medium text-black mb-4">Assign Agents to Zones</h4>
            <div className="space-y-3">
              {['South Zone A', 'South Zone B', 'South Zone C', 'South Zone D'].map((zone) => (
                <div key={zone} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                  <span className="text-sm font-medium text-black">{zone}</span>
                  <select className="border border-gray-300 rounded px-3 py-1 text-sm focus:outline-none focus:border-yellow-500">
                    <option>Select Agent</option>
                    <option>Arjun Kumar</option>
                    <option>Priya Sharma</option>
                    <option>Vikram Reddy</option>
                  </select>
                </div>
              ))}
            </div>
          </div>

          <div>
            <h4 className="font-medium text-black mb-4">Outlet Assignment</h4>
            <div className="space-y-3">
              <div className="p-3 bg-gray-50 rounded-lg">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm font-medium text-black">Bulk Assignment</span>
                  <button className="text-xs bg-yellow-500 text-black px-2 py-1 rounded">
                    Auto-Assign
                  </button>
                </div>
                <p className="text-xs text-gray-600">Automatically assign outlets based on geography and capacity</p>
              </div>
              
              <div className="p-3 bg-gray-50 rounded-lg">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm font-medium text-black">Manual Assignment</span>
                  <button className="text-xs bg-black text-white px-2 py-1 rounded">
                    Manage
                  </button>
                </div>
                <p className="text-xs text-gray-600">Manually assign specific outlets to agents</p>
              </div>
            </div>
          </div>
        </div>
      </Chart>
    </div>
  );
}