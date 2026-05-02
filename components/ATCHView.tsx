
import React, { useState, useEffect } from 'react';
import { useGlobalContext } from '../context/GlobalContext';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell, Legend } from 'recharts';
import { Supplier, Cohort, JobLog, Project } from '../types';

// --- Local Mock Data for ATCH Specifics ---
const SKILLS_DEMAND_DATA = [
  { skill: 'Bricklayers', required: 150, available: 45, training: 60 },
  { skill: 'Welders', required: 80, available: 10, training: 30 },
  { skill: 'Electricians', required: 60, available: 20, training: 15 },
  { skill: 'Safety Officers', required: 25, available: 5, training: 20 },
  { skill: 'Machine Ops', required: 100, available: 30, training: 40 },
];

const LOCAL_SPEND_DATA = [
  { name: 'Local (Amadiba)', value: 4500000, color: '#10b981' }, // Emerald
  { name: 'Regional (EC)', value: 8200000, color: '#3b82f6' }, // Blue
  { name: 'National/Intl', value: 12500000, color: '#64748b' }, // Slate
];

// --- Modals ---

interface JobLogModalProps {
    isOpen: boolean;
    onClose: () => void;
    onSave: (log: JobLog) => void;
    initialData: JobLog | null;
    projects: Project[];
    suppliers: Supplier[];
}

const JobLogModal: React.FC<JobLogModalProps> = ({ isOpen, onClose, onSave, initialData, projects, suppliers }) => {
    const [formData, setFormData] = useState<Partial<JobLog>>({
        projectId: '',
        supplierId: '',
        role: '',
        count: 0,
        type: 'Construction',
        date: '',
        status: 'Reported'
    });

    useEffect(() => {
        if (initialData) {
            setFormData(initialData);
        } else {
            setFormData({
                projectId: '',
                supplierId: '',
                role: '',
                count: 0,
                type: 'Construction',
                date: new Date().toISOString().split('T')[0],
                status: 'Reported'
            });
        }
    }, [initialData, isOpen]);

    if (!isOpen) return null;

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (!formData.role || !formData.count) return;
        onSave({
            id: initialData?.id || `J-${Date.now()}`,
            ...formData as JobLog
        });
    };

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 backdrop-blur-sm p-4 animate-in fade-in duration-200">
            <div className="bg-white dark:bg-slate-900 rounded-xl shadow-2xl w-full max-w-md overflow-hidden border border-slate-200 dark:border-slate-800">
                <div className="px-6 py-4 border-b border-slate-100 dark:border-slate-800 flex justify-between items-center bg-slate-50 dark:bg-slate-800/50">
                    <h3 className="font-bold text-slate-800 dark:text-white">{initialData ? 'Edit Job Log' : 'Log New Jobs'}</h3>
                    <button onClick={onClose} className="text-slate-400 hover:text-slate-600 dark:hover:text-slate-200">
                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" /></svg>
                    </button>
                </div>
                <form onSubmit={handleSubmit} className="p-6 space-y-4">
                    <div>
                        <label className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1">Project</label>
                        <select 
                            className="w-full text-sm border-slate-300 dark:border-slate-700 dark:bg-slate-800 dark:text-white rounded-md shadow-sm focus:border-indigo-500 py-2 px-3 border"
                            value={formData.projectId}
                            onChange={e => setFormData({...formData, projectId: e.target.value})}
                        >
                            <option value="">-- Select Project --</option>
                            {projects.map(p => <option key={p.id} value={p.id}>{p.name}</option>)}
                        </select>
                    </div>
                    <div>
                        <label className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1">Supplier / Contractor</label>
                        <select 
                            className="w-full text-sm border-slate-300 dark:border-slate-700 dark:bg-slate-800 dark:text-white rounded-md shadow-sm focus:border-indigo-500 py-2 px-3 border"
                            value={formData.supplierId}
                            onChange={e => setFormData({...formData, supplierId: e.target.value})}
                        >
                            <option value="">-- Select Supplier --</option>
                            {suppliers.map(s => <option key={s.id} value={s.id}>{s.name}</option>)}
                        </select>
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                         <div>
                             <label className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1">Job Role</label>
                             <input type="text" required placeholder="e.g. Bricklayer" className="w-full text-sm border-slate-300 dark:border-slate-700 dark:bg-slate-800 dark:text-white rounded-md shadow-sm focus:border-indigo-500 py-2 px-3 border" value={formData.role} onChange={e => setFormData({...formData, role: e.target.value})} />
                         </div>
                         <div>
                             <label className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1">Count</label>
                             <input type="number" required min="1" className="w-full text-sm border-slate-300 dark:border-slate-700 dark:bg-slate-800 dark:text-white rounded-md shadow-sm focus:border-indigo-500 py-2 px-3 border" value={formData.count} onChange={e => setFormData({...formData, count: parseInt(e.target.value)})} />
                         </div>
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                        <div>
                             <label className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1">Job Type</label>
                             <select className="w-full text-sm border-slate-300 dark:border-slate-700 dark:bg-slate-800 dark:text-white rounded-md shadow-sm focus:border-indigo-500 py-2 px-3 border" value={formData.type} onChange={e => setFormData({...formData, type: e.target.value as any})}>
                                 <option value="Construction">Construction</option>
                                 <option value="Permanent">Permanent</option>
                             </select>
                        </div>
                        <div>
                             <label className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1">Status</label>
                             <select className="w-full text-sm border-slate-300 dark:border-slate-700 dark:bg-slate-800 dark:text-white rounded-md shadow-sm focus:border-indigo-500 py-2 px-3 border" value={formData.status} onChange={e => setFormData({...formData, status: e.target.value as any})}>
                                 <option value="Reported">Reported</option>
                                 <option value="Verified">Verified</option>
                             </select>
                        </div>
                    </div>
                    <div>
                        <label className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1">Date</label>
                        <input type="date" required className="w-full text-sm border-slate-300 dark:border-slate-700 dark:bg-slate-800 dark:text-white rounded-md shadow-sm focus:border-indigo-500 py-2 px-3 border" value={formData.date} onChange={e => setFormData({...formData, date: e.target.value})} />
                    </div>

                    <div className="pt-4 flex justify-end gap-3">
                         <button type="button" onClick={onClose} className="px-4 py-2 text-sm font-medium text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800 border border-slate-300 dark:border-slate-700 rounded-lg">Cancel</button>
                         <button type="submit" className="px-4 py-2 text-sm font-medium text-white bg-indigo-600 hover:bg-indigo-700 rounded-lg shadow-sm">Save Log</button>
                    </div>
                </form>
            </div>
        </div>
    );
};

interface SupplierModalProps {
    isOpen: boolean;
    onClose: () => void;
    onSave: (supplier: Supplier) => void;
    initialData: Supplier | null;
}

const SupplierModal: React.FC<SupplierModalProps> = ({ isOpen, onClose, onSave, initialData }) => {
    const [formData, setFormData] = useState<Partial<Supplier>>({
        name: '',
        sector: '',
        tier: 1,
        owner: 'Local',
        status: 'Incubation',
        spend: 0
    });

    useEffect(() => {
        if (initialData) {
            setFormData(initialData);
        } else {
            setFormData({
                name: '',
                sector: '',
                tier: 1,
                owner: 'Local',
                status: 'Incubation',
                spend: 0
            });
        }
    }, [initialData, isOpen]);

    if (!isOpen) return null;

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (!formData.name) return;
        onSave({
            id: initialData?.id || `SUP-${Date.now()}`,
            ...formData as Supplier
        });
    };

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 backdrop-blur-sm p-4 animate-in fade-in duration-200">
            <div className="bg-white dark:bg-slate-900 rounded-xl shadow-2xl w-full max-w-md overflow-hidden border border-slate-200 dark:border-slate-800">
                <div className="px-6 py-4 border-b border-slate-100 dark:border-slate-800 flex justify-between items-center bg-slate-50 dark:bg-slate-800/50">
                    <h3 className="font-bold text-slate-800 dark:text-white">{initialData ? 'Edit Supplier' : 'Register Supplier'}</h3>
                    <button onClick={onClose} className="text-slate-400 hover:text-slate-600 dark:hover:text-slate-200">
                         <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" /></svg>
                    </button>
                </div>
                <form onSubmit={handleSubmit} className="p-6 space-y-4">
                    <div>
                        <label className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1">Business Name</label>
                        <input type="text" required className="w-full text-sm border-slate-300 dark:border-slate-700 dark:bg-slate-800 dark:text-white rounded-md shadow-sm focus:border-indigo-500 py-2 px-3 border" value={formData.name} onChange={e => setFormData({...formData, name: e.target.value})} />
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                        <div>
                            <label className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1">Sector</label>
                            <input type="text" className="w-full text-sm border-slate-300 dark:border-slate-700 dark:bg-slate-800 dark:text-white rounded-md shadow-sm focus:border-indigo-500 py-2 px-3 border" value={formData.sector} onChange={e => setFormData({...formData, sector: e.target.value})} />
                        </div>
                        <div>
                             <label className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1">Ownership</label>
                             <select className="w-full text-sm border-slate-300 dark:border-slate-700 dark:bg-slate-800 dark:text-white rounded-md shadow-sm focus:border-indigo-500 py-2 px-3 border" value={formData.owner} onChange={e => setFormData({...formData, owner: e.target.value as any})}>
                                 <option value="Local">Local</option>
                                 <option value="Regional">Regional</option>
                                 <option value="National">National</option>
                                 <option value="JV">JV</option>
                             </select>
                        </div>
                    </div>
                     <div className="grid grid-cols-2 gap-4">
                        <div>
                             <label className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1">Status</label>
                             <select className="w-full text-sm border-slate-300 dark:border-slate-700 dark:bg-slate-800 dark:text-white rounded-md shadow-sm focus:border-indigo-500 py-2 px-3 border" value={formData.status} onChange={e => setFormData({...formData, status: e.target.value as any})}>
                                 <option value="Incubation">Incubation</option>
                                 <option value="Vetted">Vetted</option>
                                 <option value="Active">Active</option>
                             </select>
                        </div>
                         <div>
                            <label className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1">Spend (YTD)</label>
                            <input type="number" min="0" className="w-full text-sm border-slate-300 dark:border-slate-700 dark:bg-slate-800 dark:text-white rounded-md shadow-sm focus:border-indigo-500 py-2 px-3 border" value={formData.spend} onChange={e => setFormData({...formData, spend: parseFloat(e.target.value)})} />
                        </div>
                    </div>
                    <div className="pt-4 flex justify-end gap-3">
                         <button type="button" onClick={onClose} className="px-4 py-2 text-sm font-medium text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800 border border-slate-300 dark:border-slate-700 rounded-lg">Cancel</button>
                         <button type="submit" className="px-4 py-2 text-sm font-medium text-white bg-indigo-600 hover:bg-indigo-700 rounded-lg shadow-sm">Save</button>
                    </div>
                </form>
            </div>
        </div>
    );
};

interface CohortModalProps {
    isOpen: boolean;
    onClose: () => void;
    onSave: (cohort: Cohort) => void;
    initialData: Cohort | null;
}

const CohortModal: React.FC<CohortModalProps> = ({ isOpen, onClose, onSave, initialData }) => {
    const [formData, setFormData] = useState<Partial<Cohort>>({
        name: '',
        partner: '',
        students: 0,
        progress: 0,
        endDate: ''
    });

    useEffect(() => {
        if (initialData) {
            setFormData(initialData);
        } else {
            setFormData({
                name: '',
                partner: '',
                students: 0,
                progress: 0,
                endDate: new Date().toISOString().split('T')[0]
            });
        }
    }, [initialData, isOpen]);

    if (!isOpen) return null;

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (!formData.name) return;
        onSave({
            id: initialData?.id || `C-${Date.now()}`,
            ...formData as Cohort
        });
    };

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 backdrop-blur-sm p-4 animate-in fade-in duration-200">
             <div className="bg-white dark:bg-slate-900 rounded-xl shadow-2xl w-full max-w-md overflow-hidden border border-slate-200 dark:border-slate-800">
                <div className="px-6 py-4 border-b border-slate-100 dark:border-slate-800 flex justify-between items-center bg-slate-50 dark:bg-slate-800/50">
                    <h3 className="font-bold text-slate-800 dark:text-white">{initialData ? 'Edit Training Program' : 'New Training Program'}</h3>
                    <button onClick={onClose} className="text-slate-400 hover:text-slate-600 dark:hover:text-slate-200">
                         <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" /></svg>
                    </button>
                </div>
                 <form onSubmit={handleSubmit} className="p-6 space-y-4">
                    <div>
                        <label className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1">Program Name</label>
                        <input type="text" required className="w-full text-sm border-slate-300 dark:border-slate-700 dark:bg-slate-800 dark:text-white rounded-md shadow-sm focus:border-indigo-500 py-2 px-3 border" value={formData.name} onChange={e => setFormData({...formData, name: e.target.value})} />
                    </div>
                     <div>
                        <label className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1">Training Partner</label>
                        <input type="text" className="w-full text-sm border-slate-300 dark:border-slate-700 dark:bg-slate-800 dark:text-white rounded-md shadow-sm focus:border-indigo-500 py-2 px-3 border" value={formData.partner} onChange={e => setFormData({...formData, partner: e.target.value})} />
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                        <div>
                             <label className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1">Students</label>
                             <input type="number" min="0" className="w-full text-sm border-slate-300 dark:border-slate-700 dark:bg-slate-800 dark:text-white rounded-md shadow-sm focus:border-indigo-500 py-2 px-3 border" value={formData.students} onChange={e => setFormData({...formData, students: parseInt(e.target.value)})} />
                        </div>
                         <div>
                             <label className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1">Progress (%)</label>
                             <input type="number" min="0" max="100" className="w-full text-sm border-slate-300 dark:border-slate-700 dark:bg-slate-800 dark:text-white rounded-md shadow-sm focus:border-indigo-500 py-2 px-3 border" value={formData.progress} onChange={e => setFormData({...formData, progress: parseInt(e.target.value)})} />
                        </div>
                    </div>
                     <div>
                        <label className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1">End Date</label>
                        <input type="date" required className="w-full text-sm border-slate-300 dark:border-slate-700 dark:bg-slate-800 dark:text-white rounded-md shadow-sm focus:border-indigo-500 py-2 px-3 border" value={formData.endDate} onChange={e => setFormData({...formData, endDate: e.target.value})} />
                    </div>
                    <div className="pt-4 flex justify-end gap-3">
                         <button type="button" onClick={onClose} className="px-4 py-2 text-sm font-medium text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800 border border-slate-300 dark:border-slate-700 rounded-lg">Cancel</button>
                         <button type="submit" className="px-4 py-2 text-sm font-medium text-white bg-indigo-600 hover:bg-indigo-700 rounded-lg shadow-sm">Save</button>
                    </div>
                 </form>
             </div>
        </div>
    );
};

export const ATCHView: React.FC = () => {
  const { state, dispatch } = useGlobalContext();
  const [activeTab, setActiveTab] = useState<'workforce' | 'suppliers'>('workforce');

  // Modal States
  const [isSupplierModalOpen, setIsSupplierModalOpen] = useState(false);
  const [editingSupplier, setEditingSupplier] = useState<Supplier | null>(null);

  const [isCohortModalOpen, setIsCohortModalOpen] = useState(false);
  const [editingCohort, setEditingCohort] = useState<Cohort | null>(null);

  const [isJobLogModalOpen, setIsJobLogModalOpen] = useState(false);
  const [editingJobLog, setEditingJobLog] = useState<JobLog | null>(null);

  // Derive dynamic stats from Global Context
  const totalJobs = state.jobLogs.reduce((acc, log) => acc + log.count, 0);
  const localSpend = state.localSpend;
  
  // Calculate percentage for display
  const totalProcurement = 25200000; 
  const spendPercentage = Math.round((localSpend / totalProcurement) * 100);

  // Update chart data to reflect context change
  const dynamicSpendData = LOCAL_SPEND_DATA.map(d => {
    if (d.name.includes('Local')) return { ...d, value: localSpend };
    return d;
  });

  // Supplier CRUD
  const handleAddSupplier = () => {
      setEditingSupplier(null);
      setIsSupplierModalOpen(true);
  };
  const handleEditSupplier = (supplier: Supplier) => {
      setEditingSupplier(supplier);
      setIsSupplierModalOpen(true);
  };
  const handleSaveSupplier = (supplier: Supplier) => {
      if (editingSupplier) {
          dispatch({ type: 'UPDATE_SUPPLIER', payload: supplier });
      } else {
          dispatch({ type: 'ADD_SUPPLIER', payload: supplier });
      }
      setIsSupplierModalOpen(false);
  };
  const handleDeleteSupplier = (id: string) => {
      if(window.confirm("Are you sure you want to delete this supplier?")) {
          dispatch({ type: 'DELETE_SUPPLIER', payload: id });
      }
  };

  // Cohort CRUD
  const handleAddCohort = () => {
      setEditingCohort(null);
      setIsCohortModalOpen(true);
  };
  const handleEditCohort = (cohort: Cohort) => {
      setEditingCohort(cohort);
      setIsCohortModalOpen(true);
  };
  const handleSaveCohort = (cohort: Cohort) => {
      if (editingCohort) {
          dispatch({ type: 'UPDATE_COHORT', payload: cohort });
      } else {
          dispatch({ type: 'ADD_COHORT', payload: cohort });
      }
      setIsCohortModalOpen(false);
  };
  const handleDeleteCohort = (id: string) => {
       if(window.confirm("Are you sure you want to delete this training program?")) {
          dispatch({ type: 'DELETE_COHORT', payload: id });
      }
  };

  // Job Log CRUD
  const handleAddJobLog = () => {
      setEditingJobLog(null);
      setIsJobLogModalOpen(true);
  };
  const handleEditJobLog = (log: JobLog) => {
      setEditingJobLog(log);
      setIsJobLogModalOpen(true);
  };
  const handleSaveJobLog = (log: JobLog) => {
      if (editingJobLog) {
          dispatch({ type: 'UPDATE_JOB_LOG', payload: log });
      } else {
          dispatch({ type: 'ADD_JOB_LOG', payload: log });
      }
      setIsJobLogModalOpen(false);
  };
  const handleDeleteJobLog = (id: string) => {
      if(window.confirm("Delete this job creation record?")) {
          dispatch({ type: 'DELETE_JOB_LOG', payload: id });
      }
  };


  return (
    <div className="space-y-6 animate-in fade-in duration-500">
      
      {/* Header Section */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h2 className="text-2xl font-bold text-slate-800 dark:text-white">Impact & Economic Development</h2>
          <p className="text-slate-500 dark:text-slate-400 text-sm mt-1">Central registry for Jobs, Skills, and Local Business participation.</p>
        </div>
        <div className="flex bg-slate-100 dark:bg-slate-800 p-1 rounded-lg">
           <button 
             onClick={() => setActiveTab('workforce')}
             className={`px-4 py-2 text-sm font-medium rounded-md transition-all ${
               activeTab === 'workforce' 
                 ? 'bg-white dark:bg-slate-600 text-indigo-600 dark:text-white shadow-sm' 
                 : 'text-slate-500 dark:text-slate-400 hover:text-slate-700'
             }`}
           >
             Skills & Workforce
           </button>
           <button 
             onClick={() => setActiveTab('suppliers')}
             className={`px-4 py-2 text-sm font-medium rounded-md transition-all ${
               activeTab === 'suppliers' 
                 ? 'bg-white dark:bg-slate-600 text-indigo-600 dark:text-white shadow-sm' 
                 : 'text-slate-500 dark:text-slate-400 hover:text-slate-700'
             }`}
           >
             Suppliers & SMMEs
           </button>
        </div>
      </div>

      {/* Top Level KPIs - Powered by Context */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <div className="bg-white dark:bg-slate-900 p-6 rounded-xl border border-slate-200 dark:border-slate-800 shadow-sm transition-colors cursor-pointer hover:bg-slate-50 dark:hover:bg-slate-800/50" onClick={handleAddJobLog}>
           <div className="flex justify-between items-center mb-2">
                <h3 className="text-slate-500 dark:text-slate-400 text-xs font-bold uppercase tracking-wider">Total Jobs Created</h3>
                <svg className="w-4 h-4 text-slate-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.572L16.732 3.732z" /></svg>
           </div>
           <div className="text-3xl font-bold text-slate-900 dark:text-white">{totalJobs.toLocaleString()}</div>
           <div className="text-xs text-green-600 dark:text-green-400 mt-2 font-medium flex items-center">
             <span className="bg-green-100 dark:bg-green-900/30 px-1.5 py-0.5 rounded mr-2">+120</span> this month
           </div>
           <p className="text-[10px] text-indigo-600 dark:text-indigo-400 mt-2 text-right">Manage Logs →</p>
        </div>
        <div className="bg-white dark:bg-slate-900 p-6 rounded-xl border border-slate-200 dark:border-slate-800 shadow-sm transition-colors">
           <h3 className="text-slate-500 dark:text-slate-400 text-xs font-bold uppercase tracking-wider mb-2">Locals Trained</h3>
           <div className="text-3xl font-bold text-indigo-600 dark:text-indigo-400">450</div>
           <div className="text-xs text-slate-400 dark:text-slate-500 mt-2">Certified & Job-Ready</div>
        </div>
        <div className="bg-white dark:bg-slate-900 p-6 rounded-xl border border-slate-200 dark:border-slate-800 shadow-sm transition-colors">
           <h3 className="text-slate-500 dark:text-slate-400 text-xs font-bold uppercase tracking-wider mb-2">Local Spend (YTD)</h3>
           <div className="text-3xl font-bold text-emerald-600 dark:text-emerald-400">R{(localSpend / 1000000).toFixed(1)}M</div>
           <div className="text-xs text-slate-400 dark:text-slate-500 mt-2">{spendPercentage}% of Total Procurement</div>
        </div>
        <div className="bg-white dark:bg-slate-900 p-6 rounded-xl border border-slate-200 dark:border-slate-800 shadow-sm transition-colors">
           <h3 className="text-slate-500 dark:text-slate-400 text-xs font-bold uppercase tracking-wider mb-2">Active Suppliers</h3>
           <div className="text-3xl font-bold text-amber-600 dark:text-amber-500">{state.suppliers.length}</div>
           <div className="text-xs text-slate-400 dark:text-slate-500 mt-2">Registered on Database</div>
        </div>
      </div>

      {/* --- WORKFORCE TAB CONTENT --- */}
      {activeTab === 'workforce' && (
        <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Skills Gap Chart */}
            <div className="lg:col-span-2 bg-white dark:bg-slate-900 p-6 rounded-xl border border-slate-200 dark:border-slate-800 shadow-sm transition-colors">
              <div className="flex justify-between items-center mb-6">
                <h3 className="font-bold text-slate-800 dark:text-slate-100">Skills Gap Analysis (Construction Phase)</h3>
                <div className="flex gap-4 text-xs">
                  <div className="flex items-center gap-1"><div className="w-3 h-3 bg-slate-300 rounded-sm"></div> Required</div>
                  <div className="flex items-center gap-1"><div className="w-3 h-3 bg-indigo-500 rounded-sm"></div> Available</div>
                  <div className="flex items-center gap-1"><div className="w-3 h-3 bg-emerald-500 rounded-sm"></div> In Training</div>
                </div>
              </div>
              <div className="h-72">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={SKILLS_DEMAND_DATA} layout="vertical" margin={{ left: 40 }}>
                    <CartesianGrid strokeDasharray="3 3" horizontal={true} vertical={true} stroke="#e2e8f0" />
                    <XAxis type="number" fontSize={10} tick={{fill: '#94a3b8'}} />
                    <YAxis dataKey="skill" type="category" width={80} fontSize={11} tick={{fill: '#94a3b8'}} />
                    <Tooltip cursor={{fill: 'transparent'}} contentStyle={{ backgroundColor: '#1e293b', border: 'none', borderRadius: '8px', color: 'white', fontSize: '12px' }} />
                    <Bar dataKey="required" stackId="a" fill="#cbd5e1" barSize={20} name="Total Required" />
                    <Bar dataKey="available" stackId="b" fill="#6366f1" barSize={20} name="Ready Now" />
                    <Bar dataKey="training" stackId="b" fill="#10b981" barSize={20} name="In Training" />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </div>

            {/* Active Training List */}
            <div className="bg-white dark:bg-slate-900 p-6 rounded-xl border border-slate-200 dark:border-slate-800 shadow-sm overflow-hidden flex flex-col transition-colors">
              <div className="flex justify-between items-center mb-4">
                <h3 className="font-bold text-slate-800 dark:text-slate-100">Active Cohorts</h3>
                <button className="text-xs text-indigo-600 dark:text-indigo-400 font-medium hover:underline">View Schedule</button>
              </div>
              <div className="space-y-4 overflow-y-auto flex-1">
                {state.cohorts.map(cohort => (
                  <div key={cohort.id} className="p-3 bg-slate-50 dark:bg-slate-800 rounded-lg border border-slate-100 dark:border-slate-700 group relative">
                    <div className="absolute top-2 right-2 flex gap-1 opacity-0 group-hover:opacity-100">
                        <button onClick={() => handleEditCohort(cohort)} className="text-slate-400 hover:text-indigo-600 p-1"><svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.572L16.732 3.732z" /></svg></button>
                        <button onClick={() => handleDeleteCohort(cohort.id)} className="text-slate-400 hover:text-red-600 p-1"><svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" /></svg></button>
                    </div>
                    <div className="flex justify-between mb-1">
                      <span className="text-xs font-bold text-slate-700 dark:text-slate-200">{cohort.name}</span>
                      <span className="text-[10px] text-slate-500 dark:text-slate-400">{cohort.students} Students</span>
                    </div>
                    <div className="flex justify-between items-end mb-2">
                      <span className="text-[10px] text-slate-500 dark:text-slate-400">Partner: {cohort.partner}</span>
                      <span className="text-[10px] text-slate-500 dark:text-slate-400">Ends: {cohort.endDate}</span>
                    </div>
                    <div className="w-full bg-slate-200 dark:bg-slate-700 rounded-full h-1.5">
                      <div className="bg-indigo-500 h-1.5 rounded-full" style={{ width: `${cohort.progress}%` }}></div>
                    </div>
                  </div>
                ))}
                <button 
                    onClick={handleAddCohort}
                    className="w-full py-2 border border-dashed border-slate-300 dark:border-slate-600 rounded text-slate-500 dark:text-slate-400 text-xs hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors"
                >
                  + Add New Training Program
                </button>
              </div>
            </div>
          </div>

          {/* Job Creation Register Table */}
          <div className="bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-800 shadow-sm overflow-hidden flex flex-col transition-colors">
              <div className="p-4 border-b border-slate-100 dark:border-slate-800 flex justify-between items-center bg-slate-50 dark:bg-slate-800/50">
                  <h3 className="font-bold text-slate-800 dark:text-slate-100">Job Creation Registry</h3>
                  <button onClick={handleAddJobLog} className="bg-indigo-600 text-white text-xs px-3 py-1.5 rounded hover:bg-indigo-700 transition-colors">Log New Jobs</button>
              </div>
              <div className="overflow-x-auto">
                 <table className="w-full text-sm text-left">
                     <thead className="text-xs text-slate-500 dark:text-slate-400 uppercase bg-slate-50 dark:bg-slate-800 border-b border-slate-100 dark:border-slate-700">
                         <tr>
                             <th className="px-4 py-3">Date</th>
                             <th className="px-4 py-3">Project / Source</th>
                             <th className="px-4 py-3">Role</th>
                             <th className="px-4 py-3 text-right">Count</th>
                             <th className="px-4 py-3">Type</th>
                             <th className="px-4 py-3">Status</th>
                             <th className="px-4 py-3 text-right">Actions</th>
                         </tr>
                     </thead>
                     <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                         {state.jobLogs.map(log => {
                             const project = state.projects.find(p => p.id === log.projectId);
                             const supplier = state.suppliers.find(s => s.id === log.supplierId);
                             return (
                                 <tr key={log.id} className="hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-colors">
                                     <td className="px-4 py-3 text-slate-500 dark:text-slate-400 font-mono text-xs">{log.date}</td>
                                     <td className="px-4 py-3">
                                         <div className="font-medium text-slate-800 dark:text-slate-200 text-xs">
                                             {project ? project.name : (supplier ? supplier.name : 'Unassigned')}
                                         </div>
                                         <div className="text-[10px] text-slate-400">{log.projectId || log.supplierId}</div>
                                     </td>
                                     <td className="px-4 py-3 text-slate-700 dark:text-slate-300 text-xs font-semibold">{log.role}</td>
                                     <td className="px-4 py-3 text-right font-bold text-indigo-600 dark:text-indigo-400">{log.count}</td>
                                     <td className="px-4 py-3">
                                         <span className={`px-2 py-0.5 rounded text-[10px] border ${
                                             log.type === 'Permanent' ? 'bg-emerald-50 text-emerald-700 border-emerald-200 dark:bg-emerald-900/30 dark:text-emerald-400 dark:border-emerald-800' : 
                                             'bg-blue-50 text-blue-700 border-blue-200 dark:bg-blue-900/30 dark:text-blue-400 dark:border-blue-800'
                                         }`}>{log.type}</span>
                                     </td>
                                     <td className="px-4 py-3">
                                         {log.status === 'Verified' ? (
                                             <span className="flex items-center gap-1 text-[10px] text-green-600 dark:text-green-400 font-medium">
                                                 <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" /></svg> Verified
                                             </span>
                                         ) : (
                                             <span className="text-[10px] text-amber-600 dark:text-amber-400 italic">Reported</span>
                                         )}
                                     </td>
                                     <td className="px-4 py-3 text-right">
                                         <div className="flex justify-end gap-2">
                                            <button onClick={() => handleEditJobLog(log)} className="text-slate-400 hover:text-indigo-600 p-1"><svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.572L16.732 3.732z" /></svg></button>
                                            <button onClick={() => handleDeleteJobLog(log.id)} className="text-slate-400 hover:text-red-600 p-1"><svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" /></svg></button>
                                         </div>
                                     </td>
                                 </tr>
                             );
                         })}
                     </tbody>
                 </table>
              </div>
          </div>
        </div>
      )}

      {/* --- SUPPLIERS TAB CONTENT --- */}
      {activeTab === 'suppliers' && (
        <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            
            {/* Local Spend Chart */}
            <div className="bg-white dark:bg-slate-900 p-6 rounded-xl border border-slate-200 dark:border-slate-800 shadow-sm flex flex-col transition-colors">
               <h3 className="font-bold text-slate-800 dark:text-slate-100 mb-2">Local Spend Distribution</h3>
               <p className="text-xs text-slate-500 dark:text-slate-400 mb-6">Target: 30% Local Spending by 2025</p>
               <div className="flex-1 relative">
                 <ResponsiveContainer width="100%" height={250}>
                   <PieChart>
                     <Pie
                       data={dynamicSpendData}
                       cx="50%"
                       cy="50%"
                       innerRadius={60}
                       outerRadius={80}
                       paddingAngle={5}
                       dataKey="value"
                     >
                       {dynamicSpendData.map((entry, index) => (
                         <Cell key={`cell-${index}`} fill={entry.color} />
                       ))}
                     </Pie>
                     <Tooltip 
                       formatter={(value: number) => `R${(value / 1000000).toFixed(1)}M`}
                       contentStyle={{ backgroundColor: '#1e293b', border: 'none', borderRadius: '8px', color: 'white', fontSize: '12px' }}
                     />
                     <Legend verticalAlign="bottom" height={36} iconType="circle" wrapperStyle={{ fontSize: '11px', color: '#94a3b8' }} />
                   </PieChart>
                 </ResponsiveContainer>
                 {/* Center Text */}
                 <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 text-center -mt-4">
                    <div className="text-2xl font-bold text-slate-800 dark:text-white">{spendPercentage}%</div>
                    <div className="text-[10px] text-slate-500 uppercase">Local Spend</div>
                 </div>
               </div>
            </div>

            {/* Supplier Database Table */}
            <div className="lg:col-span-2 bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-800 shadow-sm overflow-hidden flex flex-col transition-colors">
               <div className="p-4 border-b border-slate-100 dark:border-slate-800 flex justify-between items-center bg-slate-50 dark:bg-slate-800/50">
                  <h3 className="font-bold text-slate-800 dark:text-slate-100">Local Business Registry</h3>
                  <button onClick={handleAddSupplier} className="bg-indigo-600 text-white text-xs px-3 py-1.5 rounded hover:bg-indigo-700 transition-colors">Register Supplier</button>
               </div>
               <div className="overflow-x-auto flex-1">
                 <table className="w-full text-sm text-left">
                   <thead className="text-xs text-slate-500 dark:text-slate-400 uppercase bg-slate-50 dark:bg-slate-800 border-b border-slate-100 dark:border-slate-700">
                     <tr>
                       <th className="px-4 py-3">Business Name</th>
                       <th className="px-4 py-3">Sector</th>
                       <th className="px-4 py-3">Ownership</th>
                       <th className="px-4 py-3">Status</th>
                       <th className="px-4 py-3 text-right">Spend (YTD)</th>
                       <th className="px-4 py-3 text-right">Actions</th>
                     </tr>
                   </thead>
                   <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                     {state.suppliers.map(sup => (
                       <tr key={sup.id} className="hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-colors">
                         <td className="px-4 py-3 font-medium text-slate-800 dark:text-slate-200">
                           {sup.name}
                           <div className="text-[10px] text-slate-400 font-normal">{sup.id}</div>
                         </td>
                         <td className="px-4 py-3 text-slate-600 dark:text-slate-400">{sup.sector}</td>
                         <td className="px-4 py-3">
                           <span className={`px-2 py-0.5 rounded text-[10px] border ${
                             sup.owner === 'Local' ? 'bg-green-50 text-green-700 border-green-200 dark:bg-green-900/30 dark:text-green-400 dark:border-green-800' : 'bg-slate-50 text-slate-600 border-slate-200 dark:bg-slate-800 dark:text-slate-400'
                           }`}>
                             {sup.owner}
                           </span>
                         </td>
                         <td className="px-4 py-3">
                            <span className={`flex items-center gap-1.5 text-xs ${
                              sup.status === 'Vetted' ? 'text-indigo-600 dark:text-indigo-400' : 
                              sup.status === 'Active' ? 'text-green-600 dark:text-green-400' : 'text-amber-600'
                            }`}>
                              <span className={`w-1.5 h-1.5 rounded-full ${
                                sup.status === 'Vetted' ? 'bg-indigo-600' : 
                                sup.status === 'Active' ? 'bg-green-600' : 'bg-amber-600'
                              }`}></span>
                              {sup.status}
                            </span>
                         </td>
                         <td className="px-4 py-3 text-right font-mono text-slate-700 dark:text-slate-300">
                           {sup.spend > 0 ? `R${sup.spend.toLocaleString()}` : '-'}
                         </td>
                         <td className="px-4 py-3 text-right">
                             <div className="flex justify-end gap-2">
                                <button onClick={() => handleEditSupplier(sup)} className="text-indigo-600 hover:underline text-[10px]">Edit</button>
                                <button onClick={() => handleDeleteSupplier(sup.id)} className="text-red-600 hover:underline text-[10px]">Del</button>
                             </div>
                         </td>
                       </tr>
                     ))}
                   </tbody>
                 </table>
               </div>
            </div>
          </div>
        </div>
      )}

      {/* Modals */}
      <SupplierModal 
         isOpen={isSupplierModalOpen} 
         onClose={() => setIsSupplierModalOpen(false)} 
         onSave={handleSaveSupplier}
         initialData={editingSupplier}
      />
      <CohortModal
         isOpen={isCohortModalOpen}
         onClose={() => setIsCohortModalOpen(false)}
         onSave={handleSaveCohort}
         initialData={editingCohort}
      />
      <JobLogModal
         isOpen={isJobLogModalOpen}
         onClose={() => setIsJobLogModalOpen(false)}
         onSave={handleSaveJobLog}
         initialData={editingJobLog}
         projects={state.projects}
         suppliers={state.suppliers}
      />
    </div>
  );
};
