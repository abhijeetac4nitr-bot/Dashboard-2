import React, { useState } from 'react';
import Sidebar from './components/Layout/Sidebar';
import Header from './components/Layout/Header';
import Dashboard from './pages/Dashboard';
import SalesIntelligence from './pages/SalesIntelligence';
import AgentPerformance from './pages/AgentPerformance';
import OutletPerformance from './pages/OutletPerformance';
import Exceptions from './pages/Exceptions';
import Reports from './pages/Reports';
import StrategicPlanning from './pages/StrategicPlanning';
import Settings from './pages/Settings';

function App() {
  const [activeTab, setActiveTab] = useState('dashboard');

  const getPageTitle = () => {
    switch (activeTab) {
      case 'dashboard': return 'Dashboard';
      case 'intelligence': return 'Sales Intelligence';
      case 'agents': return 'Agent Performance';
      case 'outlets': return 'Outlet Performance';
      case 'exceptions': return 'Exceptions & Issues';
      case 'reports': return 'Reports & Exports';
      case 'planning': return 'Strategic Planning';
      case 'settings': return 'Settings';
      default: return 'Dashboard';
    }
  };

  const renderPage = () => {
    switch (activeTab) {
      case 'dashboard': return <Dashboard />;
      case 'intelligence': return <SalesIntelligence />;
      case 'agents': return <AgentPerformance />;
      case 'outlets': return <OutletPerformance />;
      case 'exceptions': return <Exceptions />;
      case 'reports': return <Reports />;
      case 'planning': return <StrategicPlanning />;
      case 'settings': return <Settings />;
      default: return <Dashboard />;
    }
  };

  return (
    <div className="flex h-screen bg-gray-50">
      <Sidebar activeTab={activeTab} onTabChange={setActiveTab} />
      <div className="flex-1 flex flex-col overflow-hidden">
        <Header title={getPageTitle()} />
        <main className="flex-1 overflow-y-auto">
          {renderPage()}
        </main>
      </div>
    </div>
  );
}

export default App;