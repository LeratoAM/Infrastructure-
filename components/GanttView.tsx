
import React, { useState, useMemo, useEffect } from 'react';
import { useGlobalContext } from '../context/GlobalContext';
import { ProjectStatus, RiskLevel, Gate } from '../types';

// --- Gate Modal Component ---
interface GateModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSave: (gate: Gate) => void;
  initialData: Gate | null;
}

const GateModal: React.FC<GateModalProps> = ({ isOpen, onClose, onSave, initialData }) => {
  const [formData, setFormData] = useState<Partial<Gate>>({
    phase: '',
    name: '',
    status: 'Pending',
    completion: 0,
    startDate: '',
    endDate: '',
    description: '',
    deliverables: []
  });
  const [deliverablesText, setDeliverablesText] = useState('');

  useEffect(() => {
    if (initialData) {
      setFormData(initialData);
      setDeliverablesText(initialData.deliverables ? initialData.deliverables.join(', ') : '');
    } else {
      setFormData({
        phase: 'Phase X',
        name: '',
        status: 'Pending',
        completion: 0,
        startDate: new Date().toISOString().split('T')[0],
        endDate: new Date(new Date().setFullYear(new Date().getFullYear() + 1)).toISOString().split('T')[0],
        description: '',
        deliverables: []
      });
      setDeliverablesText('');
    }
  }, [initialData, isOpen]);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.phase) return;

    // Convert deliverables text back to array
    const deliverablesArray = deliverablesText.split(',').map(d => d.trim()).filter(d => d.length > 0);

    onSave({
      id: initialData?.id || `G-${Date.now()}`,
      ...formData as Gate,
      deliverables: deliverablesArray
    });
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 backdrop-blur-sm p-4 animate-in fade-in duration-200">
      <div className="bg-white dark:bg-slate-900 rounded-xl shadow-2xl w-full max-w-lg overflow-hidden border border-slate-200 dark:border-slate-800">
        <div className="px-6 py-4 border-b border-slate-100 dark:border-slate-800 flex justify-between items-center bg-slate-50 dark:bg-slate-800/50">
          <h3 className="font-bold text-slate-800 dark:text-white">{initialData ? 'Edit Phase' : 'New Phase / Gate'}</h3>
          <button onClick={onClose} className="text-slate-400 hover:text-slate-600 dark:hover:text-slate-200">
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" /></svg>
          </button>
        </div>
        
        <form onSubmit={handleSubmit} className="p-6 space-y-4">
          <div className="grid grid-cols-2 gap-4">
             <div>
                <label className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1">Phase ID</label>
                <input type="text" required className="w-full text-sm border-slate-300 dark:border-slate-700 dark:bg-slate-800 dark:text-white rounded-md shadow-sm focus:border-indigo-500 py-2 px-3 border" placeholder="e.g. Phase 2" value={formData.phase} onChange={e => setFormData({...formData, phase: e.target.value})} />
             </div>
             <div>
                <label className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1">Phase Name</label>
                <input type="text" required className="w-full text-sm border-slate-300 dark:border-slate-700 dark:bg-slate-800 dark:text-white rounded-md shadow-sm focus:border-indigo-500 py-2 px-3 border" placeholder="e.g. Construction" value={formData.name} onChange={e => setFormData({...formData, name: e.target.value})} />
             </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
             <div>
                <label className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1">Status</label>
                <select className="w-full text-sm border-slate-300 dark:border-slate-700 dark:bg-slate-800 dark:text-white rounded-md shadow-sm focus:border-indigo-500 py-2 px-3 border" value={formData.status} onChange={e => setFormData({...formData, status: e.target.value as any})}>
                   <option value="Pending">Pending</option>
                   <option value="Active">Active</option>
                   <option value="Passed">Passed</option>
                   <option value="Blocked">Blocked</option>
                </select>
             </div>
             <div>
                <label className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1">Completion (%)</label>
                <input type="number" min="0" max="100" className="w-full text-sm border-slate-300 dark:border-slate-700 dark:bg-slate-800 dark:text-white rounded-md shadow-sm focus:border-indigo-500 py-2 px-3 border" value={formData.completion} onChange={e => setFormData({...formData, completion: parseInt(e.target.value)})} />
             </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
             <div>
                <label className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1">Start Date</label>
                <input type="date" required className="w-full text-sm border-slate-300 dark:border-slate-700 dark:bg-slate-800 dark:text-white rounded-md shadow-sm focus:border-indigo-500 py-2 px-3 border" value={formData.startDate} onChange={e => setFormData({...formData, startDate: e.target.value})} />
             </div>
             <div>
                <label className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1">End Date</label>
                <input type="date" required className="w-full text-sm border-slate-300 dark:border-slate-700 dark:bg-slate-800 dark:text-white rounded-md shadow-sm focus:border-indigo-500 py-2 px-3 border" value={formData.endDate} onChange={e => setFormData({...formData, endDate: e.target.value})} />
             </div>
          </div>

          <div>
            <label className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1">Description & Goal</label>
            <textarea rows={2} className="w-full text-sm border-slate-300 dark:border-slate-700 dark:bg-slate-800 dark:text-white rounded-md shadow-sm focus:border-indigo-500 py-2 px-3 border" value={formData.description} onChange={e => setFormData({...formData, description: e.target.value})} />
          </div>

          <div>
            <label className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1">Key Deliverables (comma separated)</label>
            <textarea rows={2} className="w-full text-sm border-slate-300 dark:border-slate-700 dark:bg-slate-800 dark:text-white rounded-md shadow-sm focus:border-indigo-500 py-2 px-3 border" placeholder="e.g. EIA Report, MOA Signed" value={deliverablesText} onChange={e => setDeliverablesText(e.target.value)} />
          </div>

          <div className="pt-4 flex justify-end gap-3">
            <button type="button" onClick={onClose} className="px-4 py-2 text-sm font-medium text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800 border border-slate-300 dark:border-slate-700 rounded-lg">Cancel</button>
            <button type="submit" className="px-4 py-2 text-sm font-medium text-white bg-indigo-600 hover:bg-indigo-700 rounded-lg shadow-sm">Save Phase</button>
          </div>
        </form>
      </div>
    </div>
  );
};

export const GanttView: React.FC = () => {
  const { state, dispatch } = useGlobalContext();
  const [zoomLevel, setZoomLevel] = useState<'Quarter' | 'Month'>('Month');
  
  // Modal State
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingGate, setEditingGate] = useState<Gate | null>(null);

  // CRUD Handlers
  const handleAddGate = () => {
    setEditingGate(null);
    setIsModalOpen(true);
  };

  const handleEditGate = (gate: Gate) => {
    setEditingGate(gate);
    setIsModalOpen(true);
  };

  const handleDeleteGate = (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    if(window.confirm('Are you sure you want to delete this phase?')) {
      dispatch({ type: 'DELETE_GATE', payload: id });
    }
  };

  const handleSaveGate = (gate: Gate) => {
    if (editingGate) {
      dispatch({ type: 'UPDATE_GATE', payload: gate });
    } else {
      dispatch({ type: 'ADD_GATE', payload: gate });
    }
    setIsModalOpen(false);
  };

  // 1. Setup Timeline Range (Jan 2026 - Dec 2027)
  const START_YEAR = 2026;
  const END_YEAR = 2027;
  const MONTHS = [
    'Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 
    'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'
  ];
  
  const timelineMonths = useMemo(() => {
    const months = [];
    for (let y = START_YEAR; y <= END_YEAR; y++) {
      MONTHS.forEach((m, i) => months.push({ year: y, month: m, index: i }));
    }
    return months;
  }, []);

  // 2. Helper to calculate position and width
  const getPosition = (start: string, end: string) => {
    if (!start || !end) return { left: '0px', width: '0px' };

    const startDate = new Date(start);
    const endDate = new Date(end);
    const baseDate = new Date(`${START_YEAR}-01-01`);

    // Calculate months difference
    const startOffset = (startDate.getFullYear() - START_YEAR) * 12 + startDate.getMonth();
    // Rough approximation for days within month
    const startDayFraction = startDate.getDate() / 30; 
    
    let durationMonths = ((endDate.getFullYear() - startDate.getFullYear()) * 12 + (endDate.getMonth() - startDate.getMonth())) + ((endDate.getDate() - startDate.getDate()) / 30);
    
    // Clamp values to view
    let finalStart = Math.max(0, startOffset + startDayFraction);
    
    return {
      left: `${finalStart * (zoomLevel === 'Month' ? 60 : 30)}px`,
      width: `${Math.max(durationMonths, 0.2) * (zoomLevel === 'Month' ? 60 : 30)}px`
    };
  };

  // 3. Helper for Milestone positioning
  const getMilestonePos = (dateStr: string) => {
    const date = new Date(dateStr);
    const offset = (date.getFullYear() - START_YEAR) * 12 + date.getMonth() + (date.getDate() / 30);
    return `${offset * (zoomLevel === 'Month' ? 60 : 30)}px`;
  };

  return (
    <div className="flex flex-col h-full bg-white dark:bg-slate-900 rounded-xl shadow-sm border border-slate-200 dark:border-slate-800 overflow-hidden transition-colors">
      {/* Header */}
      <div className="p-4 border-b border-slate-100 dark:border-slate-800 bg-slate-50 dark:bg-slate-900 flex flex-col md:flex-row justify-between items-center gap-4">
        <div>
          <h2 className="text-xl font-bold text-slate-800 dark:text-white">Master Schedule & Risk Timeline</h2>
          <p className="text-sm text-slate-500 dark:text-slate-400">Integrated view of Projects, Governance Gates, and Critical Risks</p>
        </div>
        <div className="flex gap-2">
          <button 
            onClick={handleAddGate}
            className="px-3 py-1.5 bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-medium rounded-md shadow-sm transition-colors flex items-center gap-1"
          >
            <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" /></svg>
            Add Phase
          </button>
          <div className="flex gap-2 bg-white dark:bg-slate-800 p-1 rounded-lg border border-slate-200 dark:border-slate-700">
            <button 
              onClick={() => setZoomLevel('Month')}
              className={`px-3 py-1 text-xs font-medium rounded-md transition-all ${zoomLevel === 'Month' ? 'bg-indigo-100 text-indigo-700 dark:bg-indigo-900/50 dark:text-indigo-300' : 'text-slate-500 dark:text-slate-400'}`}
            >
              Monthly
            </button>
            <button 
              onClick={() => setZoomLevel('Quarter')}
              className={`px-3 py-1 text-xs font-medium rounded-md transition-all ${zoomLevel === 'Quarter' ? 'bg-indigo-100 text-indigo-700 dark:bg-indigo-900/50 dark:text-indigo-300' : 'text-slate-500 dark:text-slate-400'}`}
            >
              Compact
            </button>
          </div>
        </div>
      </div>

      {/* Main Gantt Container */}
      <div className="flex-1 overflow-hidden flex flex-col relative">
        
        {/* Timeline Header Row */}
        <div className="flex border-b border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-800/50 z-10">
          <div className="w-64 flex-shrink-0 p-3 text-xs font-bold text-slate-500 dark:text-slate-400 border-r border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900 sticky left-0 z-20 shadow-[2px_0_5px_rgba(0,0,0,0.05)]">
            Activity / Workstream
          </div>
          <div className="flex-1 overflow-x-auto no-scrollbar" id="timeline-header-scroll">
            <div className="flex" style={{ width: `${timelineMonths.length * (zoomLevel === 'Month' ? 60 : 30)}px` }}>
              {timelineMonths.map((tm, i) => (
                <div 
                  key={`${tm.year}-${tm.month}`} 
                  className={`flex-shrink-0 border-r border-slate-100 dark:border-slate-800 text-[10px] text-slate-400 uppercase text-center py-2 font-medium ${tm.month === 'Jan' ? 'border-l-2 border-l-slate-300 dark:border-l-slate-600' : ''}`}
                  style={{ width: `${zoomLevel === 'Month' ? 60 : 30}px` }}
                >
                  {tm.month === 'Jan' ? <span className="font-bold text-slate-900 dark:text-white block">{tm.year}</span> : tm.month}
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Scrollable Body */}
        <div className="flex-1 overflow-auto relative">
          <div className="flex min-h-full">
            
            {/* Sticky Sidebar */}
            <div className="w-64 flex-shrink-0 bg-white dark:bg-slate-900 border-r border-slate-200 dark:border-slate-800 sticky left-0 z-10 shadow-[2px_0_5px_rgba(0,0,0,0.05)]">
              {/* Group: Phases */}
              <div className="bg-slate-50 dark:bg-slate-800/80 px-4 py-2 text-xs font-bold text-slate-700 dark:text-slate-300 border-b border-slate-100 dark:border-slate-800 flex justify-between items-center">
                <span>Strategic Phases</span>
              </div>
              {state.gates.map(g => (
                <div 
                  key={g.id} 
                  onClick={() => handleEditGate(g)}
                  className="h-10 px-4 flex items-center justify-between text-xs text-slate-600 dark:text-slate-400 border-b border-slate-50 dark:border-slate-800 hover:bg-slate-50 dark:hover:bg-slate-800 cursor-pointer group" 
                  title={g.description}
                >
                  <span className="truncate">{g.phase}</span>
                  <div className="flex gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                     <button className="p-1 hover:text-indigo-600"><svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.572L16.732 3.732z" /></svg></button>
                     <button onClick={(e) => handleDeleteGate(g.id, e)} className="p-1 hover:text-red-600"><svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" /></svg></button>
                  </div>
                </div>
              ))}

              {/* Group: Projects */}
              <div className="bg-slate-50 dark:bg-slate-800/80 px-4 py-2 text-xs font-bold text-slate-700 dark:text-slate-300 border-b border-slate-100 dark:border-slate-800 border-t border-t-slate-200 dark:border-t-slate-700">
                Projects
              </div>
              {state.projects.map(p => (
                <div key={p.id} className="h-10 px-4 flex items-center justify-between text-xs text-slate-600 dark:text-slate-400 border-b border-slate-50 dark:border-slate-800">
                  <span className="truncate w-32" title={p.name}>{p.name}</span>
                  <span className={`w-2 h-2 rounded-full ${p.status === ProjectStatus.ACTIVE ? 'bg-green-500' : p.status === ProjectStatus.DELAYED ? 'bg-red-500' : 'bg-slate-300'}`}></span>
                </div>
              ))}

              {/* Group: Governance */}
              <div className="bg-slate-50 dark:bg-slate-800/80 px-4 py-2 text-xs font-bold text-slate-700 dark:text-slate-300 border-b border-slate-100 dark:border-slate-800 border-t border-t-slate-200 dark:border-t-slate-700">
                Critical Governance Items
              </div>
              {state.checklist.slice(0, 5).map(c => (
                <div key={c.id} className="h-10 px-4 flex items-center text-xs text-slate-600 dark:text-slate-400 border-b border-slate-50 dark:border-slate-800 truncate" title={c.task}>
                  {c.task.substring(0, 30)}...
                </div>
              ))}
            </div>

            {/* Timeline Canvas */}
            <div className="relative flex-1 bg-white dark:bg-slate-900" style={{ width: `${timelineMonths.length * (zoomLevel === 'Month' ? 60 : 30)}px` }}>
              
              {/* Grid Lines */}
              <div className="absolute inset-0 flex pointer-events-none">
                {timelineMonths.map((tm, i) => (
                  <div 
                    key={i} 
                    className={`flex-shrink-0 border-r border-slate-50 dark:border-slate-800 h-full ${tm.month === 'Jan' ? 'border-l-2 border-l-slate-100 dark:border-l-slate-800' : ''}`}
                    style={{ width: `${zoomLevel === 'Month' ? 60 : 30}px` }}
                  />
                ))}
              </div>

              {/* Rows Container */}
              <div className="relative z-0">
                {/* 1. Phases Rows */}
                <div className="h-8"></div> {/* Header Spacer */}
                {state.gates.map((g, i) => {
                   const pos = getPosition(g.startDate, g.endDate);
                   
                   return (
                    <div key={g.id} className="h-10 w-full relative border-b border-transparent group">
                      <div 
                        onClick={() => handleEditGate(g)}
                        className={`absolute top-2 h-6 rounded flex items-center px-2 text-[10px] font-bold text-white shadow-sm cursor-pointer hover:brightness-110
                          ${g.status === 'Passed' ? 'bg-emerald-500/80' : g.status === 'Blocked' ? 'bg-red-500/80' : g.status === 'Active' ? 'bg-indigo-500/80' : 'bg-slate-500/80'}
                        `}
                        style={{ left: pos.left, width: pos.width }}
                      >
                        <span className="truncate">{g.name} ({g.completion}%)</span>
                      </div>
                      <div className="opacity-0 group-hover:opacity-100 absolute top-0 -translate-y-full bg-slate-800 text-white text-xs p-2 rounded z-50 pointer-events-none whitespace-nowrap z-50" style={{ left: pos.left }}>
                        {g.description}
                        {g.deliverables && g.deliverables.length > 0 && (
                          <ul className="mt-1 text-[10px] list-disc pl-3">
                            {g.deliverables.slice(0,3).map((d, idx) => <li key={idx}>{d}</li>)}
                          </ul>
                        )}
                      </div>
                    </div>
                   );
                })}

                {/* 2. Projects Spacer */}
                <div className="h-8"></div>
                {state.projects.map(p => {
                  const pos = getPosition(p.startDate, p.endDate);
                  return (
                    <div key={p.id} className="h-10 w-full relative border-b border-transparent group">
                      {/* Project Bar */}
                      <div 
                        className={`absolute top-2.5 h-5 rounded-full shadow-sm overflow-hidden border border-white/20
                          ${p.status === ProjectStatus.DELAYED ? 'bg-red-400 dark:bg-red-600' : 
                            p.type === 'Tactical' ? 'bg-indigo-500 dark:bg-indigo-600' : 'bg-cyan-500 dark:bg-cyan-600'}
                        `}
                        style={{ left: pos.left, width: pos.width }}
                      >
                        {/* Progress Fill */}
                        <div className="h-full bg-white/30" style={{ width: `${p.progress}%` }}></div>
                      </div>
                      
                      <div className="opacity-0 group-hover:opacity-100 absolute top-0 -translate-y-full bg-slate-800 text-white text-xs p-2 rounded z-50 pointer-events-none whitespace-nowrap" style={{ left: pos.left }}>
                        {p.name} ({p.progress}%)
                      </div>
                    </div>
                  );
                })}

                {/* 3. Governance Spacer */}
                <div className="h-8"></div>
                {state.checklist.slice(0, 5).map(c => {
                  const left = getMilestonePos(c.dueDate);
                  return (
                    <div key={c.id} className="h-10 w-full relative border-b border-transparent">
                      <div 
                        className={`absolute top-3 w-4 h-4 rotate-45 border-2 border-white dark:border-slate-900 shadow-sm
                          ${c.status === 'Complete' ? 'bg-green-500' : 'bg-amber-500'}
                        `}
                        style={{ left }}
                        title={`Due: ${c.dueDate}`}
                      ></div>
                      <div className="absolute top-3 text-[9px] text-slate-400 ml-5" style={{ left }}>
                        {c.dueDate}
                      </div>
                    </div>
                  );
                })}
              </div>

              {/* Risk Overlays (Vertical Lines) */}
              {state.risks.filter(r => r.level === RiskLevel.CRITICAL).map((r, i) => {
                 // Mocking a date for the risk impact based on index to distribute lines
                 const dateStr = i === 0 ? '2026-03-15' : '2026-06-01'; 
                 const left = getMilestonePos(dateStr);
                 return (
                   <div key={r.id} className="absolute top-0 bottom-0 w-0.5 border-l-2 border-dashed border-red-400/50 z-0" style={{ left }}>
                      <div className="absolute top-0 bg-red-100 text-red-700 text-[10px] font-bold px-1 rounded border border-red-200 whitespace-nowrap z-20">
                        RISK: {r.title.substring(0, 15)}...
                      </div>
                   </div>
                 );
              })}

              {/* Current Date Line */}
              <div className="absolute top-0 bottom-0 w-0.5 bg-blue-500 z-10" style={{ left: getMilestonePos(new Date().toISOString()) }}>
                 <div className="bg-blue-600 text-white text-[9px] px-1 rounded absolute -top-2 -left-3">Today</div>
              </div>

            </div>
          </div>
        </div>
      </div>
      
      {/* Legend / Footer */}
      <div className="p-3 bg-slate-50 dark:bg-slate-900 border-t border-slate-200 dark:border-slate-800 flex gap-6 text-xs text-slate-600 dark:text-slate-400">
         <div className="flex items-center gap-2">
            <div className="w-3 h-3 bg-emerald-500 rounded"></div> Passed Phase
         </div>
         <div className="flex items-center gap-2">
            <div className="w-3 h-3 bg-indigo-500 rounded"></div> Active Phase
         </div>
         <div className="flex items-center gap-2">
            <div className="w-3 h-3 bg-slate-500 rounded"></div> Pending Phase
         </div>
         <div className="flex items-center gap-2">
            <div className="w-3 h-3 bg-red-500 rounded"></div> Blocked Phase
         </div>
         <div className="flex items-center gap-2">
            <div className="w-3 h-3 rotate-45 bg-amber-500"></div> Governance Milestone
         </div>
      </div>

      <GateModal 
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onSave={handleSaveGate}
        initialData={editingGate}
      />
    </div>
  );
};
