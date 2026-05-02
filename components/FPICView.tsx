import React, { useState, useEffect } from 'react';
import { useGlobalContext } from '../context/GlobalContext';
import { Meeting } from '../types';

interface MeetingModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSave: (meeting: Meeting) => void;
  initialData: Meeting | null;
}

const MeetingModal: React.FC<MeetingModalProps> = ({ isOpen, onClose, onSave, initialData }) => {
  const [formData, setFormData] = useState<Partial<Meeting>>({
    title: '',
    date: '',
    location: '',
    attendees: 0,
    outcome: '',
    cost: 0,
    category: 'Facilitation'
  });

  useEffect(() => {
    if (initialData) {
      setFormData(initialData);
    } else {
      setFormData({
        title: '',
        date: new Date().toISOString().replace('T', ' ').substring(0, 16),
        location: '',
        attendees: 0,
        outcome: '',
        cost: 0,
        category: 'Facilitation'
      });
    }
  }, [initialData, isOpen]);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.title) return;
    onSave({
      id: initialData?.id || `MTG-${Date.now()}`,
      ...formData as Meeting
    });
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 backdrop-blur-sm p-4 animate-in fade-in duration-200">
      <div className="bg-white dark:bg-slate-900 rounded-xl shadow-2xl w-full max-w-md overflow-hidden border border-slate-200 dark:border-slate-800">
        <div className="px-6 py-4 border-b border-slate-100 dark:border-slate-800 flex justify-between items-center bg-slate-50 dark:bg-slate-800/50">
          <h3 className="font-bold text-slate-800 dark:text-white">{initialData ? 'Edit Consultation' : 'Log New Consultation'}</h3>
          <button onClick={onClose} className="text-slate-400 hover:text-slate-600 dark:hover:text-slate-200">
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" /></svg>
          </button>
        </div>
        
        <form onSubmit={handleSubmit} className="p-6 space-y-4">
          <div>
            <label className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1">Meeting Title</label>
            <input 
              type="text" 
              required
              className="w-full text-sm border-slate-300 dark:border-slate-700 dark:bg-slate-800 dark:text-white rounded-md shadow-sm focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 py-2 px-3 border"
              placeholder="e.g. Village Indaba - Sector 4"
              value={formData.title}
              onChange={e => setFormData({...formData, title: e.target.value})}
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1">Date & Time</label>
                <input 
                  type="datetime-local" 
                  required
                  className="w-full text-sm border-slate-300 dark:border-slate-700 dark:bg-slate-800 dark:text-white rounded-md shadow-sm focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 py-2 px-3 border"
                  value={formData.date}
                  onChange={e => setFormData({...formData, date: e.target.value})}
                />
              </div>
              <div>
                <label className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1">Attendees</label>
                <input 
                  type="number" 
                  min="0"
                  className="w-full text-sm border-slate-300 dark:border-slate-700 dark:bg-slate-800 dark:text-white rounded-md shadow-sm focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 py-2 px-3 border"
                  value={formData.attendees}
                  onChange={e => setFormData({...formData, attendees: parseInt(e.target.value)})}
                />
              </div>
          </div>

          <div>
            <label className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1">Location</label>
            <input 
              type="text" 
              className="w-full text-sm border-slate-300 dark:border-slate-700 dark:bg-slate-800 dark:text-white rounded-md shadow-sm focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 py-2 px-3 border"
              placeholder="e.g. Community Hall"
              value={formData.location}
              onChange={e => setFormData({...formData, location: e.target.value})}
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
              <div>
                 <label className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1">Cost (ZAR)</label>
                 <input 
                    type="number" 
                    min="0"
                    className="w-full text-sm border-slate-300 dark:border-slate-700 dark:bg-slate-800 dark:text-white rounded-md shadow-sm focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 py-2 px-3 border"
                    value={formData.cost}
                    onChange={e => setFormData({...formData, cost: parseFloat(e.target.value)})}
                 />
              </div>
              <div>
                 <label className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1">Category</label>
                 <select
                    className="w-full text-sm border-slate-300 dark:border-slate-700 dark:bg-slate-800 dark:text-white rounded-md shadow-sm focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 py-2 px-3 border"
                    value={formData.category}
                    onChange={e => setFormData({...formData, category: e.target.value as any})}
                 >
                    <option value="Venue">Venue Hire</option>
                    <option value="Catering">Catering</option>
                    <option value="Transport">Transport</option>
                    <option value="Facilitation">Facilitation</option>
                    <option value="Materials">Materials</option>
                 </select>
              </div>
          </div>

          <div>
            <label className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1">Outcome / Notes</label>
            <textarea 
              rows={3}
              className="w-full text-sm border-slate-300 dark:border-slate-700 dark:bg-slate-800 dark:text-white rounded-md shadow-sm focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 py-2 px-3 border"
              placeholder="Key decisions or sentiments..."
              value={formData.outcome}
              onChange={e => setFormData({...formData, outcome: e.target.value})}
            />
          </div>

          <div className="pt-4 flex justify-end gap-3">
            <button type="button" onClick={onClose} className="px-4 py-2 text-sm font-medium text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800 border border-slate-300 dark:border-slate-700 rounded-lg">Cancel</button>
            <button type="submit" className="px-4 py-2 text-sm font-medium text-white bg-indigo-600 hover:bg-indigo-700 rounded-lg shadow-sm">Save Meeting</button>
          </div>
        </form>
      </div>
    </div>
  );
};

export const FPICView: React.FC = () => {
    const { state, dispatch } = useGlobalContext();
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [editingMeeting, setEditingMeeting] = useState<Meeting | null>(null);
    const [activeTab, setActiveTab] = useState<'log' | 'budget'>('log');

    const handleAddNew = () => {
        setEditingMeeting(null);
        setIsModalOpen(true);
    };

    const handleEdit = (meeting: Meeting) => {
        setEditingMeeting(meeting);
        setIsModalOpen(true);
    };

    const handleDelete = (id: string) => {
        if(window.confirm('Delete this record?')) {
            dispatch({ type: 'DELETE_MEETING', payload: id });
        }
    };

    const handleSave = (meeting: Meeting) => {
        if (editingMeeting) {
            dispatch({ type: 'UPDATE_MEETING', payload: meeting });
        } else {
            dispatch({ type: 'ADD_MEETING', payload: meeting });
        }
        setIsModalOpen(false);
    };

    // Budget Calculations
    const ENGAGEMENT_BUDGET = 250000; // Mock Budget
    const categories = ['Venue', 'Catering', 'Transport', 'Facilitation', 'Materials'];
    const totalSpent = state.meetings.reduce((sum, m) => sum + (m.cost || 0), 0);
    
    // Mock budget breakdown per category for variance analysis
    const categoryBudgets: Record<string, number> = {
        'Venue': 50000,
        'Catering': 80000,
        'Transport': 60000,
        'Facilitation': 40000,
        'Materials': 20000
    };

     return (
        <div className="space-y-6 animate-in fade-in duration-500">
           <div className="flex justify-between items-center">
              <div>
                 <h2 className="text-2xl font-bold text-slate-800 dark:text-white">Community & FPIC Tracker</h2>
                 <p className="text-slate-500 dark:text-slate-400 text-sm mt-1">Free, Prior and Informed Consent (FPIC) Consultation Log</p>
              </div>
              <div className="flex gap-3">
                 <div className="bg-slate-100 dark:bg-slate-800 p-1 rounded-lg flex">
                    <button 
                        onClick={() => setActiveTab('log')}
                        className={`px-3 py-1.5 text-xs font-medium rounded-md transition-all ${activeTab === 'log' ? 'bg-white dark:bg-slate-600 shadow text-indigo-600 dark:text-white' : 'text-slate-500 hover:text-slate-700 dark:text-slate-400'}`}
                    >
                        Consultation Log
                    </button>
                    <button 
                        onClick={() => setActiveTab('budget')}
                        className={`px-3 py-1.5 text-xs font-medium rounded-md transition-all ${activeTab === 'budget' ? 'bg-white dark:bg-slate-600 shadow text-indigo-600 dark:text-white' : 'text-slate-500 hover:text-slate-700 dark:text-slate-400'}`}
                    >
                        Budget Analysis
                    </button>
                 </div>
                 <button 
                    onClick={handleAddNew}
                    className="bg-indigo-600 text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-indigo-700 transition-colors flex items-center gap-2"
                 >
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" /></svg>
                    Log Consultation
                 </button>
              </div>
           </div>
           
           {activeTab === 'log' && (
               <div className="grid grid-cols-1 md:grid-cols-2 gap-6 animate-in fade-in slide-in-from-bottom-2 duration-300">
                  <div className="bg-white dark:bg-slate-900 p-6 rounded-xl border border-slate-200 dark:border-slate-800 shadow-sm transition-colors flex flex-col">
                     <h3 className="font-bold text-slate-800 dark:text-slate-100 mb-4">Recent Consultations</h3>
                     <div className="space-y-4 flex-1 overflow-y-auto max-h-[500px]">
                        {state.meetings.length === 0 && <p className="text-slate-400 text-sm italic">No consultations logged.</p>}
                        {state.meetings.map(m => (
                           <div key={m.id} className="p-4 bg-slate-50 dark:bg-slate-800 rounded-lg border border-slate-100 dark:border-slate-700 group relative">
                              <div className="absolute top-4 right-4 flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                                    <button onClick={() => handleEdit(m)} className="text-slate-400 hover:text-indigo-600"><svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.572L16.732 3.732z" /></svg></button>
                                    <button onClick={() => handleDelete(m.id)} className="text-slate-400 hover:text-red-600"><svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" /></svg></button>
                              </div>
                              <div className="flex justify-between items-start mb-2 pr-12">
                                 <div>
                                     <h4 className="font-bold text-slate-800 dark:text-slate-200 text-sm">{m.title}</h4>
                                     <div className="text-[10px] text-indigo-600 dark:text-indigo-400 bg-indigo-50 dark:bg-indigo-900/20 px-1.5 py-0.5 rounded inline-block mt-1">{m.category}</div>
                                 </div>
                                 <div className="text-right">
                                     <span className="text-xs text-slate-500 dark:text-slate-400 block">{m.date}</span>
                                     <span className="text-xs font-mono text-slate-600 dark:text-slate-300 block mt-1">R{m.cost?.toLocaleString() ?? 0}</span>
                                 </div>
                              </div>
                              <p className="text-xs text-slate-600 dark:text-slate-400 mb-2">{m.location} • {m.attendees} Attendees</p>
                              <div className="text-xs bg-white dark:bg-slate-900 p-2 rounded border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300">
                                 <span className="font-semibold">Outcome:</span> {m.outcome}
                              </div>
                           </div>
                        ))}
                     </div>
                  </div>
       
                  <div className="bg-white dark:bg-slate-900 p-6 rounded-xl border border-slate-200 dark:border-slate-800 shadow-sm transition-colors">
                     <h3 className="font-bold text-slate-800 dark:text-slate-100 mb-4">Engagement Stats</h3>
                     <div className="grid grid-cols-2 gap-4 mb-6">
                        <div className="p-4 bg-indigo-50 dark:bg-indigo-900/20 rounded-lg text-center border border-indigo-100 dark:border-indigo-800">
                           <div className="text-2xl font-bold text-indigo-700 dark:text-indigo-400">{state.meetings.length}</div>
                           <div className="text-xs text-indigo-600 dark:text-indigo-400 font-medium">Village Indabas</div>
                        </div>
                        <div className="p-4 bg-emerald-50 dark:bg-emerald-900/20 rounded-lg text-center border border-emerald-100 dark:border-emerald-800">
                           <div className="text-2xl font-bold text-emerald-700 dark:text-emerald-400">{state.meetings.reduce((acc, m) => acc + m.attendees, 0).toLocaleString()}</div>
                           <div className="text-xs text-emerald-600 dark:text-emerald-400 font-medium">Members Reached</div>
                        </div>
                     </div>
                     
                     <h4 className="font-bold text-slate-800 dark:text-slate-100 text-sm mb-3">Key Grievances</h4>
                     <ul className="space-y-2 text-sm text-slate-600 dark:text-slate-400">
                        <li className="flex gap-2">
                           <span className="text-red-500 font-bold">•</span> Fear of relocation (Ancestral land)
                        </li>
                        <li className="flex gap-2">
                           <span className="text-red-500 font-bold">•</span> Lack of clarity on jobs for locals vs outsiders
                        </li>
                        <li className="flex gap-2">
                           <span className="text-amber-500 font-bold">•</span> Environmental impact on grazing land
                        </li>
                     </ul>
                  </div>
               </div>
           )}

           {activeTab === 'budget' && (
               <div className="bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-800 shadow-sm overflow-hidden animate-in fade-in slide-in-from-bottom-2 duration-300">
                    <div className="p-6 border-b border-slate-100 dark:border-slate-800 flex justify-between items-center">
                        <div>
                            <h3 className="font-bold text-slate-800 dark:text-slate-100">Consultation Budget Analysis</h3>
                            <p className="text-xs text-slate-500 mt-1">Budget vs. Actual Drawdown (YTD)</p>
                        </div>
                        <div className="text-right">
                            <p className="text-xs text-slate-400 uppercase">Remaining Budget</p>
                            <p className={`text-xl font-bold ${(ENGAGEMENT_BUDGET - totalSpent) > 0 ? 'text-emerald-600' : 'text-red-600'}`}>
                                R{(ENGAGEMENT_BUDGET - totalSpent).toLocaleString()}
                            </p>
                        </div>
                    </div>
                    <div className="overflow-x-auto">
                        <table className="w-full text-sm text-left">
                            <thead className="text-xs text-slate-500 dark:text-slate-400 uppercase bg-slate-50 dark:bg-slate-800 border-b border-slate-100 dark:border-slate-700">
                                <tr>
                                    <th className="px-6 py-4">Expense Category</th>
                                    <th className="px-6 py-4 text-right">Allocated Budget</th>
                                    <th className="px-6 py-4 text-right">Actual Drawdown</th>
                                    <th className="px-6 py-4 text-right">Variance</th>
                                    <th className="px-6 py-4 text-right">% Utilized</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                                {categories.map(cat => {
                                    const actual = state.meetings.filter(m => m.category === cat).reduce((sum, m) => sum + (m.cost || 0), 0);
                                    const budget = categoryBudgets[cat] || 0;
                                    const variance = budget - actual;
                                    const percent = budget > 0 ? (actual / budget) * 100 : 0;
                                    
                                    return (
                                        <tr key={cat} className="hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors">
                                            <td className="px-6 py-4 font-medium text-slate-800 dark:text-slate-200">{cat}</td>
                                            <td className="px-6 py-4 text-right font-mono text-slate-600 dark:text-slate-400">R{budget.toLocaleString()}</td>
                                            <td className="px-6 py-4 text-right font-mono text-slate-800 dark:text-slate-200">R{actual.toLocaleString()}</td>
                                            <td className={`px-6 py-4 text-right font-mono font-medium ${variance >= 0 ? 'text-green-600' : 'text-red-600'}`}>
                                                {variance >= 0 ? '+' : ''}R{variance.toLocaleString()}
                                            </td>
                                            <td className="px-6 py-4 text-right">
                                                <div className="flex items-center justify-end gap-2">
                                                    <span className="text-xs text-slate-500">{percent.toFixed(1)}%</span>
                                                    <div className="w-16 bg-slate-200 dark:bg-slate-700 h-1.5 rounded-full overflow-hidden">
                                                        <div 
                                                            className={`h-full rounded-full ${percent > 100 ? 'bg-red-500' : percent > 80 ? 'bg-amber-500' : 'bg-green-500'}`}
                                                            style={{ width: `${Math.min(percent, 100)}%` }}
                                                        ></div>
                                                    </div>
                                                </div>
                                            </td>
                                        </tr>
                                    );
                                })}
                                {/* Totals Row */}
                                <tr className="bg-slate-50 dark:bg-slate-800 font-bold border-t-2 border-slate-200 dark:border-slate-700">
                                    <td className="px-6 py-4 text-slate-900 dark:text-white">TOTALS</td>
                                    <td className="px-6 py-4 text-right text-slate-900 dark:text-white">R{ENGAGEMENT_BUDGET.toLocaleString()}</td>
                                    <td className="px-6 py-4 text-right text-slate-900 dark:text-white">R{totalSpent.toLocaleString()}</td>
                                    <td className={`px-6 py-4 text-right ${(ENGAGEMENT_BUDGET - totalSpent) >= 0 ? 'text-green-700 dark:text-green-400' : 'text-red-700 dark:text-red-400'}`}>
                                        R{(ENGAGEMENT_BUDGET - totalSpent).toLocaleString()}
                                    </td>
                                    <td className="px-6 py-4 text-right">
                                        {(totalSpent / ENGAGEMENT_BUDGET * 100).toFixed(1)}%
                                    </td>
                                </tr>
                            </tbody>
                        </table>
                    </div>
               </div>
           )}

           <MeetingModal 
              isOpen={isModalOpen}
              onClose={() => setIsModalOpen(false)}
              onSave={handleSave}
              initialData={editingMeeting}
           />
        </div>
     );
   };
