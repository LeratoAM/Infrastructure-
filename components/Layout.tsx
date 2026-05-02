
import React from 'react';
import { UserRole, PageId } from '../types';
import { canViewPage } from '../permissions';
import { useGlobalContext } from '../context/GlobalContext';

interface LayoutProps {
  children: React.ReactNode;
  currentPage: string;
  onPageChange: (page: string) => void;
  isDarkMode: boolean;
  toggleTheme: () => void;
}

// Separate Menu Config
const MENU_ITEMS: { id: PageId; label: string; icon: string }[] = [
  { id: 'dashboard', label: 'Dashboard', icon: 'M4 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2V6zM14 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2V6zM4 16a2 2 0 012-2h2a2 2 0 01-2 2H6a2 2 0 01-2-2v-2zM14 16a2 2 0 012-2h2a2 2 0 01-2 2h-2a2 2 0 01-2-2v-2z' },
  { id: 'gantt', label: 'Master Schedule', icon: 'M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z' },
  { id: 'projects', label: 'Projects', icon: 'M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10' },
  { id: 'impact', label: 'Impact', icon: 'M13 7h8m0 0v8m0-8l-8 8-4-4-6 6' },
  { id: 'map', label: 'GIS Map', icon: 'M9 20l-5.447-2.724A1 1 0 013 16.382V5.618a1 1 0 011.447-.894L9 7m0 13l6-3m-6 3V7m6 10l4.553 2.276A1 1 0 0021 18.382V7.618a1 1 0 00-.553-.894L15 4m0 13V4m0 0L9 7' },
  { id: 'checklist', label: 'Checklist', icon: 'M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-6 9l2 2 4-4' },
  { id: 'risks', label: 'Risk Register', icon: 'M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z' },
  { id: 'docs', label: 'Documents', icon: 'M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z' },
  { id: 'fpic', label: 'Community & FPIC', icon: 'M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z' },
  { id: 'financials', label: 'Finance', icon: 'M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z' },
];

export const Layout: React.FC<LayoutProps> = ({ 
  children, 
  currentPage, 
  onPageChange,
  isDarkMode,
  toggleTheme
}) => {
  const { state, dispatch } = useGlobalContext();
  const { currentUserRole } = state;

  const filteredMenuItems = MENU_ITEMS.filter(item => canViewPage(currentUserRole, item.id));

  // Role switching handler (for demo purposes)
  const handleRoleChange = (role: UserRole) => {
    dispatch({ type: 'SET_ROLE', payload: role });
    // Reset to allowed page if current page becomes forbidden
    if (!canViewPage(role, currentPage as any)) {
      // Default fallback strategies
      if (role === UserRole.STAKEHOLDER) onPageChange('projects');
      else if (role === UserRole.FIELD_OFFICER) onPageChange('impact');
      else onPageChange('dashboard');
    }
  };

  return (
    <div className={`flex h-screen bg-slate-50 dark:bg-slate-950 transition-colors duration-200 ${isDarkMode ? 'dark' : ''}`}>
      {/* Sidebar */}
      <aside className="w-64 bg-slate-900 dark:bg-slate-950 border-r border-slate-800 text-slate-300 hidden md:flex flex-col">
        <div className="p-6">
          <h1 className="text-white font-bold text-lg tracking-tight">Amadiba<span className="text-indigo-500">SmartCity</span></h1>
          <p className="text-xs text-slate-500 mt-1 uppercase tracking-wider">Dashboard v1.0</p>
        </div>

        <nav className="flex-1 px-4 space-y-1 overflow-y-auto">
          {filteredMenuItems.map((item) => (
            <button
              key={item.id}
              onClick={() => onPageChange(item.id)}
              className={`flex items-center w-full px-3 py-2.5 text-sm font-medium rounded-lg transition-colors ${
                currentPage === item.id 
                  ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-500/20' 
                  : 'hover:bg-slate-800 hover:text-white dark:hover:bg-slate-800'
              }`}
            >
              <svg className="w-5 h-5 mr-3 opacity-75" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d={item.icon} />
              </svg>
              {item.label}
            </button>
          ))}
        </nav>

        <div className="p-4 border-t border-slate-800 dark:border-slate-800">
           {/* Dark Mode Toggle */}
           <button 
             onClick={toggleTheme}
             className="w-full flex items-center justify-between p-2 mb-4 rounded-lg bg-slate-800 hover:bg-slate-700 text-xs text-slate-300 transition-colors"
           >
             <span className="flex items-center gap-2">
               {isDarkMode ? (
                 <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z" /></svg>
               ) : (
                 <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z" /></svg>
               )}
               {isDarkMode ? 'Dark' : 'Light'}
             </span>
             <div className={`w-8 h-4 rounded-full p-0.5 ${isDarkMode ? 'bg-indigo-600' : 'bg-slate-600'}`}>
                <div className={`w-3 h-3 rounded-full bg-white transform transition-transform ${isDarkMode ? 'translate-x-4' : 'translate-x-0'}`}></div>
             </div>
           </button>

           <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-full bg-slate-700 flex items-center justify-center text-white font-bold">
                 {currentUserRole[0]}
              </div>
              <div className="flex-1 min-w-0">
                 <p className="text-sm font-medium text-white truncate">User Role</p>
                 <select 
                   value={currentUserRole}
                   onChange={(e) => handleRoleChange(e.target.value as UserRole)}
                   className="mt-1 block w-full text-xs bg-slate-800 border-none rounded text-slate-400 focus:ring-0 cursor-pointer hover:text-white"
                 >
                    {Object.values(UserRole).map(r => (
                      <option key={r} value={r}>{r.replace('_', ' ')}</option>
                    ))}
                 </select>
              </div>
           </div>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 flex flex-col overflow-hidden relative">
        {/* Mobile Header */}
        <header className="md:hidden bg-slate-900 p-4 flex justify-between items-center text-white">
          <span className="font-bold">Amadiba</span>
          <div className="flex gap-2">
            <button onClick={toggleTheme} className="p-2 text-slate-300 hover:text-white">
               {isDarkMode ? '🌙' : '☀️'}
            </button>
            <select 
               value={currentPage} 
               onChange={(e) => onPageChange(e.target.value)}
               className="bg-slate-800 text-sm border-none rounded"
            >
               {filteredMenuItems.map(m => <option key={m.id} value={m.id}>{m.label}</option>)}
            </select>
          </div>
        </header>

        <div className="flex-1 overflow-auto p-4 md:p-8">
           {children}
        </div>
      </main>
    </div>
  );
};
