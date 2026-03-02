import React, { useState } from 'react';
import { LayoutDashboard, Map, Calendar, BarChart3, Menu, X } from 'lucide-react';
import Dashboard from './pages/Dashboard';
import Pathfinding from './pages/Pathfinding';
import Scheduling from './pages/Scheduling';
import Analytics from './pages/Analytics';

const App = () => {
  const [activePage, setActivePage] = useState('dashboard');
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);

  const navItems = [
    { id: 'dashboard', label: 'Dashboard', icon: <LayoutDashboard size={20} /> },
    { id: 'pathfinding', label: 'Pathfinding', icon: <Map size={20} /> },
    { id: 'scheduling', label: 'Task Scheduler', icon: <Calendar size={20} /> },
    { id: 'analytics', label: 'Analytics', icon: <BarChart3 size={20} /> },
  ];

  const renderPage = () => {
    switch (activePage) {
      case 'dashboard': return <Dashboard />;
      case 'pathfinding': return <Pathfinding />;
      case 'scheduling': return <Scheduling />;
      case 'analytics': return <Analytics />;
      default: return <Dashboard />;
    }
  };

  return (
    <div className="min-h-screen bg-[var(--bg-app)] text-[var(--text-main)] flex overflow-hidden dark">
      {/* Sidebar */}
      <aside
        className={`${isSidebarOpen ? 'w-64' : 'w-20'} glass m-4 mr-0 rounded-2xl flex flex-col transition-all duration-300 z-20`}
      >
        <div className="p-6 flex items-center justify-between">
          {isSidebarOpen && <h1 className="text-xl font-bold bg-gradient-to-r from-blue-400 to-indigo-500 bg-clip-text text-transparent">PathFinder</h1>}
          <button
            onClick={() => setIsSidebarOpen(!isSidebarOpen)}
            className="p-2 hover:bg-slate-800 rounded-lg transition-colors text-slate-400"
          >
            {isSidebarOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>

        <nav className="flex-1 px-3 space-y-2">
          {navItems.map((item) => (
            <button
              key={item.id}
              onClick={() => setActivePage(item.id)}
              className={`w-full flex items-center p-3 rounded-xl transition-all ${activePage === item.id
                ? 'bg-blue-600/20 text-blue-400 border border-blue-500/30 font-bold'
                : 'hover:bg-slate-800 text-slate-400 hover:text-slate-200'
                }`}
            >
              <span className="flex-shrink-0">{item.icon}</span>
              {isSidebarOpen && <span className="ml-3 font-medium">{item.label}</span>}
            </button>
          ))}
        </nav>

        <div className="p-4 space-y-2">
          <div className={`p-4 rounded-xl bg-slate-800/50 border border-slate-700/50 ${!isSidebarOpen && 'hidden'}`}>
            <p className="text-xs text-slate-500 uppercase font-bold mb-1">Status</p>
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></div>
              <span className="text-sm font-medium text-slate-200">Systems Nominal</span>
            </div>
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 overflow-y-auto p-4 md:p-8">
        <header className="flex justify-between items-center mb-8">
          <h2 className="text-2xl font-bold capitalize text-slate-100">{activePage.replace('-', ' ')}</h2>
          <div className="flex items-center gap-4">
            <div className="glass px-4 py-2 rounded-full text-sm font-medium text-slate-300">
              Warehouse OS v1.0
            </div>
          </div>
        </header>

        <div className="animate-in fade-in duration-500 text-slate-100">
          {renderPage()}
        </div>
      </main>
    </div>
  );
};

export default App;
