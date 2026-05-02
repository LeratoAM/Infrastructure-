
import React, { useState, useEffect } from 'react';
import { GlobalProvider, useGlobalContext } from './context/GlobalContext';
import { Layout } from './components/Layout';
import { ChecklistStatus, UserRole } from './types';
import { InteractiveMap } from './components/InteractiveMap';
import { RiskDashboard } from './components/RiskDashboard';
import { UrbanGenAI } from './components/UrbanGenAI';
import { ChecklistView } from './components/ChecklistView';
import { ATCHView } from './components/ATCHView';
import { ProjectsView } from './components/ProjectsView';
import { GanttView } from './components/GanttView';
import { FinanceView } from './components/FinanceView';
import { DocsView } from './components/DocsView';
import { FPICView } from './components/FPICView';
import { LandingPage } from './components/LandingPage';
import { MOCK_DISTRICTS } from './constants';

const AppContent: React.FC = () => {
  const { state, dispatch } = useGlobalContext();
  const [page, setPage] = useState('dashboard');
  const [isDarkMode, setIsDarkMode] = useState(false);
  
  // Landing Page State
  const [isLandingPage, setIsLandingPage] = useState(true);

  useEffect(() => {
    if (isDarkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [isDarkMode]);

  const toggleTheme = () => setIsDarkMode(!isDarkMode);

  // Handle "Login" from Landing Page
  const handleLogin = (role: UserRole) => {
    dispatch({ type: 'SET_ROLE', payload: role });
    setIsLandingPage(false);
    setPage('dashboard');
  };

  // --- Widget Components (Dashboard Only) ---

  const StatCard = ({ title, value, sub, trend, color }: any) => (
    <div className="bg-white dark:bg-slate-900 p-6 rounded-xl border border-slate-200 dark:border-slate-800 shadow-sm transition-colors">
      <div className="flex justify-between items-start mb-2">
        <h3 className="text-slate-500 dark:text-slate-400 text-sm font-medium">{title}</h3>
        <span className={`px-2 py-0.5 rounded text-xs font-bold ${color === 'green' ? 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400' : 'bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400'}`}>
          {trend}
        </span>
      </div>
      <div className="text-3xl font-bold text-slate-900 dark:text-white mb-1">{value}</div>
      <div className="text-xs text-slate-400 dark:text-slate-500">{sub}</div>
    </div>
  );

  const GateWidget = () => (
    <div className="bg-white dark:bg-slate-900 p-6 rounded-xl border border-slate-200 dark:border-slate-800 shadow-sm transition-colors">
      <h3 className="font-bold text-slate-800 dark:text-slate-100 mb-4">Phase & Gates</h3>
      <div className="space-y-4">
        {state.gates.map((gate) => (
          <div key={gate.id} className="relative">
            <div className="flex justify-between text-sm mb-1">
              <span className="font-medium text-slate-700 dark:text-slate-300">{gate.phase}: {gate.name}</span>
              <span className={`text-xs px-2 rounded-full ${gate.status === 'Passed' ? 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400' : gate.status === 'Blocked' ? 'bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400' : gate.status === 'Active' ? 'bg-indigo-100 text-indigo-700 dark:bg-indigo-900/30 dark:text-indigo-400' : 'bg-slate-100 text-slate-600 dark:bg-slate-800 dark:text-slate-400'}`}>
                {gate.status}
              </span>
            </div>
            <div className="w-full bg-slate-100 dark:bg-slate-800 rounded-full h-2">
              <div 
                className={`h-2 rounded-full ${gate.status === 'Passed' ? 'bg-green-500' : gate.status === 'Blocked' ? 'bg-red-500' : 'bg-blue-500'}`} 
                style={{ width: `${gate.completion}%` }}
              ></div>
            </div>
            <p className="text-[10px] text-slate-400 dark:text-slate-500 mt-0.5 text-right">{gate.startDate} → {gate.endDate}</p>
          </div>
        ))}
      </div>
    </div>
  );

  const SocioEconomicWidget = () => {
    // Aggregated numbers from MOCK_DISTRICTS
    const totalConstruction = MOCK_DISTRICTS.reduce((acc, curr) => acc + curr.jobsConstruction, 0);
    const totalPermanent = MOCK_DISTRICTS.reduce((acc, curr) => acc + curr.jobsPermanent, 0);

    return (
      <div className="bg-white dark:bg-slate-900 p-6 rounded-xl border border-slate-200 dark:border-slate-800 shadow-sm transition-colors">
        <h3 className="font-bold text-slate-800 dark:text-slate-100 mb-4">Socio-Economic Impact</h3>
        <div className="space-y-6">
           <div>
              <p className="text-sm text-slate-500 dark:text-slate-400 mb-1">Total Investment</p>
              <p className="text-3xl font-bold text-slate-900 dark:text-white">R144B</p>
              <div className="w-full bg-slate-100 dark:bg-slate-800 h-1.5 mt-2 rounded-full">
                <div className="bg-blue-600 h-1.5 rounded-full" style={{width: '5%'}}></div>
              </div>
              <p className="text-xs text-slate-400 dark:text-slate-500 mt-1">5% Secured (Phase 0)</p>
           </div>
           <div className="grid grid-cols-2 gap-4">
              <div className="p-3 bg-slate-50 dark:bg-slate-800 rounded border border-slate-100 dark:border-slate-700">
                 <p className="text-xs text-slate-500 dark:text-slate-400 uppercase">Construction Jobs</p>
                 <p className="text-xl font-bold text-indigo-600 dark:text-indigo-400">{totalConstruction.toLocaleString()}</p>
              </div>
              <div className="p-3 bg-slate-50 dark:bg-slate-800 rounded border border-slate-100 dark:border-slate-700">
                 <p className="text-xs text-slate-500 dark:text-slate-400 uppercase">Permanent Jobs</p>
                 <p className="text-xl font-bold text-emerald-600 dark:text-emerald-400">{totalPermanent.toLocaleString()}</p>
              </div>
           </div>
        </div>
      </div>
    );
  }

  const ChecklistWidget = () => {
    const total = state.checklist.length;
    const completed = state.checklist.filter(i => i.status === ChecklistStatus.COMPLETE).length;
    const progress = total > 0 ? Math.round((completed / total) * 100) : 0;
    const nextTasks = state.checklist.filter(i => i.status !== ChecklistStatus.COMPLETE).slice(0, 3);

    return (
      <div className="bg-white dark:bg-slate-900 p-6 rounded-xl border border-slate-200 dark:border-slate-800 shadow-sm h-full flex flex-col transition-colors">
        <div className="flex justify-between items-center mb-4">
          <h3 className="font-bold text-slate-800 dark:text-slate-100">Governance Checklist</h3>
          <button onClick={() => setPage('checklist')} className="text-xs font-bold text-indigo-600 dark:text-indigo-400 hover:text-indigo-800 dark:hover:text-indigo-300">
            View
          </button>
        </div>
        
        <div className="mb-6">
          <div className="flex justify-between text-sm mb-2">
            <span className="text-slate-500 dark:text-slate-400">Progress</span>
            <span className="font-bold text-slate-700 dark:text-slate-200">{progress}%</span>
          </div>
          <div className="w-full bg-slate-100 dark:bg-slate-800 rounded-full h-2">
            <div className="bg-indigo-600 h-2 rounded-full" style={{ width: `${progress}%` }}></div>
          </div>
        </div>

        <div className="space-y-3 flex-1">
          <p className="text-xs uppercase tracking-wider text-slate-400 dark:text-slate-500 font-semibold mb-2">Critical Path (Phase 0)</p>
          {nextTasks.map(task => (
            <div key={task.id} className="p-3 bg-slate-50 dark:bg-slate-800 rounded border border-slate-100 dark:border-slate-700 flex gap-3 items-start">
               <div className={`mt-1 w-2 h-2 rounded-full flex-shrink-0 ${task.status === ChecklistStatus.IN_PROGRESS ? 'bg-amber-500' : 'bg-red-400'}`}></div>
               <div>
                  <p className="text-xs font-medium text-slate-800 dark:text-slate-200 line-clamp-2">{task.task}</p>
                  <p className="text-[10px] text-slate-500 dark:text-slate-400 mt-1">{task.responsible}</p>
               </div>
            </div>
          ))}
          {nextTasks.length === 0 && <p className="text-xs text-slate-400">All caught up!</p>}
        </div>
      </div>
    );
  };

  const DocumentList = () => (
    <div className="bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-800 shadow-sm overflow-hidden transition-colors">
      <div className="px-6 py-4 border-b border-slate-100 dark:border-slate-800 flex justify-between items-center">
        <h3 className="font-bold text-slate-800 dark:text-slate-100">Recent Documents</h3>
        <button onClick={() => setPage('docs')} className="text-sm text-indigo-600 dark:text-indigo-400 font-medium hover:text-indigo-800 dark:hover:text-indigo-300">View All</button>
      </div>
      <div className="divide-y divide-slate-50 dark:divide-slate-800">
        {state.documents.slice(0, 4).map((doc) => (
          <div key={doc.id} className="px-6 py-3 flex items-center justify-between hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors">
             <div className="flex items-center gap-3">
               <div className="w-8 h-8 rounded bg-indigo-50 dark:bg-indigo-900/30 flex items-center justify-center text-indigo-600 dark:text-indigo-400">
                 <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" /></svg>
               </div>
               <div>
                 <p className="text-sm font-medium text-slate-900 dark:text-slate-100">{doc.title}</p>
                 <p className="text-xs text-slate-500 dark:text-slate-400">{doc.type} • {doc.date}</p>
               </div>
             </div>
             <span className={`text-xs px-2 py-1 rounded-full ${
               doc.status === 'Signed' ? 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400' : 
               doc.status === 'Draft' ? 'bg-slate-100 text-slate-600 dark:bg-slate-800 dark:text-slate-400' : 'bg-amber-100 text-amber-700 dark:bg-amber-900/30 dark:text-amber-400'
             }`}>
               {doc.status}
             </span>
          </div>
        ))}
      </div>
    </div>
  );

  // --- Views Implementation ---

  const DashboardView = () => {
    // Dynamic Stats derived from Context
    const budgetCommitted = state.projects.reduce((sum, p) => sum + p.budget, 0);
    const criticalRisks = state.risks.filter(r => r.level === 'Critical' || r.level === 'High').length;

    return (
      <div className="space-y-6 animate-in fade-in duration-500">
        <div className="flex flex-col lg:flex-row gap-6">
          <div className="flex-1 space-y-6">
             <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <StatCard 
                   title="Budget Committed" 
                   value={`R${budgetCommitted.toFixed(1)}M`} 
                   sub="Allocated across active projects" 
                   trend="Dynamic" 
                   color="green" 
                />
                <StatCard 
                   title="Key Risks" 
                   value={criticalRisks} 
                   sub="Critical / High Level" 
                   trend={criticalRisks > 5 ? "Alert" : "Stable"} 
                   color={criticalRisks > 5 ? "red" : "green"} 
                />
                <StatCard 
                   title="Days to Phase 1" 
                   value="84" 
                   sub="Construction Start" 
                   trend="On Track" 
                   color="green" 
                />
             </div>
             <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <GateWidget />
                <ChecklistWidget />
             </div>
             <DocumentList />
          </div>
          <div className="w-full lg:w-96 space-y-6">
             <UrbanGenAI />
             <SocioEconomicWidget />
          </div>
        </div>
      </div>
    );
  };

  // If on Landing Page, return that component
  if (isLandingPage) {
    return (
      <>
        {/* Toggle Theme Button Floating for Landing Page */}
        <button 
          onClick={toggleTheme}
          className="fixed bottom-4 right-4 z-50 p-3 bg-white dark:bg-slate-800 rounded-full shadow-lg text-slate-600 dark:text-slate-300 hover:text-indigo-600 transition-colors"
        >
          {isDarkMode ? '🌙' : '☀️'}
        </button>
        <LandingPage onLogin={handleLogin} />
      </>
    );
  }

  // Otherwise, return the Dashboard Layout
  return (
    <Layout 
      currentPage={page} 
      onPageChange={setPage}
      isDarkMode={isDarkMode}
      toggleTheme={toggleTheme}
    >
      {page === 'dashboard' && <DashboardView />}
      {page === 'map' && <div className="h-[80vh]"><InteractiveMap /></div>}
      {page === 'gantt' && <GanttView />}
      {page === 'impact' && <ATCHView />}
      {page === 'projects' && <ProjectsView />}
      {page === 'checklist' && <ChecklistView />}
      {page === 'risks' && <RiskDashboard />}
      {page === 'docs' && <DocsView />}
      {page === 'fpic' && <FPICView />}
      {page === 'financials' && <FinanceView />}
    </Layout>
  );
};

// Wrap App in Provider
const App: React.FC = () => {
  return (
    <GlobalProvider>
      <AppContent />
    </GlobalProvider>
  );
};

export default App;
