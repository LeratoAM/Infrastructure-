
import React, { useState, useEffect } from 'react';
import { useGlobalContext } from '../context/GlobalContext';
import { Project, ProjectType, ProjectStatus } from '../types';
import { generateProjectSuggestions } from '../services/geminiService';
import { canPerformAction } from '../permissions';

// --- Project Modal Component ---

interface ProjectModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSave: (project: Project) => void;
  initialData: Project | null;
}

const ProjectModal: React.FC<ProjectModalProps> = ({ isOpen, onClose, onSave, initialData }) => {
  const [formData, setFormData] = useState<Partial<Project>>({
    name: '',
    type: ProjectType.TACTICAL,
    category: 'Infrastructure',
    lead: '',
    budget: 0,
    startDate: '',
    endDate: '',
    progress: 0,
    status: ProjectStatus.PLANNING,
    criticalPath: false,
    description: ''
  });

  useEffect(() => {
    if (initialData) {
      setFormData(initialData);
    } else {
      setFormData({
        name: '',
        type: ProjectType.TACTICAL,
        category: 'Infrastructure',
        lead: '',
        budget: 0,
        startDate: new Date().toISOString().split('T')[0],
        endDate: '',
        progress: 0,
        status: ProjectStatus.PLANNING,
        criticalPath: false,
        description: ''
      });
    }
  }, [initialData, isOpen]);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.lead) return;

    onSave({
      id: initialData?.id || `PRJ-${Date.now()}`,
      ...formData as Project
    });
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 backdrop-blur-sm p-4 animate-in fade-in duration-200">
      <div className="bg-white dark:bg-slate-900 rounded-xl shadow-2xl w-full max-w-2xl overflow-hidden border border-slate-200 dark:border-slate-800 max-h-[90vh] flex flex-col">
        <div className="px-6 py-4 border-b border-slate-100 dark:border-slate-800 flex justify-between items-center bg-slate-50 dark:bg-slate-800/50">
          <h3 className="font-bold text-slate-800 dark:text-white">{initialData ? 'Edit Project' : 'New Project'}</h3>
          <button onClick={onClose} className="text-slate-400 hover:text-slate-600 dark:hover:text-slate-200">
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" /></svg>
          </button>
        </div>
        
        <form onSubmit={handleSubmit} className="p-6 space-y-4 overflow-y-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="md:col-span-2">
              <label className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1">Project Name</label>
              <input 
                type="text" 
                required
                className="w-full text-sm border-slate-300 dark:border-slate-700 dark:bg-slate-800 dark:text-white rounded-md shadow-sm focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 py-2 px-3 border"
                placeholder="e.g. Access Road Upgrade"
                value={formData.name}
                onChange={e => setFormData({...formData, name: e.target.value})}
              />
            </div>

            <div>
              <label className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1">Type</label>
              <select 
                className="w-full text-sm border-slate-300 dark:border-slate-700 dark:bg-slate-800 dark:text-white rounded-md shadow-sm focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 py-2 px-3 border"
                value={formData.type}
                onChange={e => setFormData({...formData, type: e.target.value as ProjectType})}
              >
                {Object.values(ProjectType).map(t => <option key={t} value={t}>{t}</option>)}
              </select>
            </div>

            <div>
              <label className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1">Category</label>
              <select 
                className="w-full text-sm border-slate-300 dark:border-slate-700 dark:bg-slate-800 dark:text-white rounded-md shadow-sm focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 py-2 px-3 border"
                value={formData.category}
                onChange={e => setFormData({...formData, category: e.target.value as any})}
              >
                {['Infrastructure', 'Community', 'Environment', 'Governance', 'Technology'].map(c => <option key={c} value={c}>{c}</option>)}
              </select>
            </div>

            <div>
              <label className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1">Project Lead</label>
              <input 
                type="text" 
                required
                className="w-full text-sm border-slate-300 dark:border-slate-700 dark:bg-slate-800 dark:text-white rounded-md shadow-sm focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 py-2 px-3 border"
                value={formData.lead}
                onChange={e => setFormData({...formData, lead: e.target.value})}
              />
            </div>

            <div>
              <label className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1">Budget (ZAR Millions)</label>
              <input 
                type="number" 
                step="0.01"
                min="0"
                className="w-full text-sm border-slate-300 dark:border-slate-700 dark:bg-slate-800 dark:text-white rounded-md shadow-sm focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 py-2 px-3 border"
                value={formData.budget}
                onChange={e => setFormData({...formData, budget: parseFloat(e.target.value)})}
              />
            </div>

            <div>
              <label className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1">Start Date</label>
              <input 
                type="date" 
                className="w-full text-sm border-slate-300 dark:border-slate-700 dark:bg-slate-800 dark:text-white rounded-md shadow-sm focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 py-2 px-3 border"
                value={formData.startDate}
                onChange={e => setFormData({...formData, startDate: e.target.value})}
              />
            </div>

            <div>
              <label className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1">End Date</label>
              <input 
                type="date" 
                className="w-full text-sm border-slate-300 dark:border-slate-700 dark:bg-slate-800 dark:text-white rounded-md shadow-sm focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 py-2 px-3 border"
                value={formData.endDate}
                onChange={e => setFormData({...formData, endDate: e.target.value})}
              />
            </div>

            <div>
              <label className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1">Progress (%)</label>
              <input 
                type="number" 
                min="0" max="100"
                className="w-full text-sm border-slate-300 dark:border-slate-700 dark:bg-slate-800 dark:text-white rounded-md shadow-sm focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 py-2 px-3 border"
                value={formData.progress}
                onChange={e => setFormData({...formData, progress: parseInt(e.target.value)})}
              />
            </div>

            <div>
              <label className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1">Status</label>
              <select 
                className="w-full text-sm border-slate-300 dark:border-slate-700 dark:bg-slate-800 dark:text-white rounded-md shadow-sm focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 py-2 px-3 border"
                value={formData.status}
                onChange={e => setFormData({...formData, status: e.target.value as ProjectStatus})}
              >
                {Object.values(ProjectStatus).map(s => <option key={s} value={s}>{s}</option>)}
              </select>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <input 
              type="checkbox" 
              id="criticalPath"
              checked={formData.criticalPath}
              onChange={e => setFormData({...formData, criticalPath: e.target.checked})}
              className="rounded border-slate-300 text-indigo-600 focus:ring-indigo-500"
            />
            <label htmlFor="criticalPath" className="text-sm text-slate-700 dark:text-slate-300">Mark as Critical Path (Impacts Timeline)</label>
          </div>

          <div>
            <label className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1">Description</label>
            <textarea 
              rows={3}
              className="w-full text-sm border-slate-300 dark:border-slate-700 dark:bg-slate-800 dark:text-white rounded-md shadow-sm focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 py-2 px-3 border"
              value={formData.description}
              onChange={e => setFormData({...formData, description: e.target.value})}
            />
          </div>

          <div className="pt-4 flex justify-end gap-3">
            <button type="button" onClick={onClose} className="px-4 py-2 text-sm font-medium text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800 border border-slate-300 dark:border-slate-700 rounded-lg">Cancel</button>
            <button type="submit" className="px-4 py-2 text-sm font-medium text-white bg-indigo-600 hover:bg-indigo-700 rounded-lg shadow-sm">Save Project</button>
          </div>
        </form>
      </div>
    </div>
  );
};

interface AiSuggestionsModalProps {
  isOpen: boolean;
  onClose: () => void;
  onAccept: (project: Partial<Project>) => void;
  currentProjects: Project[];
}

const AiSuggestionsModal: React.FC<AiSuggestionsModalProps> = ({ isOpen, onClose, onAccept, currentProjects }) => {
  const [suggestions, setSuggestions] = useState<Partial<Project>[]>([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (isOpen) {
      loadSuggestions();
    }
  }, [isOpen]);

  const loadSuggestions = async () => {
    setLoading(true);
    const context = currentProjects.map(p => `${p.name} (${p.category})`).join(', ');
    const results = await generateProjectSuggestions(context);
    setSuggestions(results);
    setLoading(false);
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 backdrop-blur-sm p-4 animate-in fade-in duration-200">
      <div className="bg-white dark:bg-slate-900 rounded-xl shadow-2xl w-full max-w-2xl overflow-hidden border border-slate-200 dark:border-slate-800 max-h-[80vh] flex flex-col">
        <div className="px-6 py-4 border-b border-indigo-100 dark:border-indigo-900 flex justify-between items-center bg-indigo-50 dark:bg-indigo-900/20">
          <div className="flex items-center gap-2">
             <span className="text-lg">✨</span>
             <h3 className="font-bold text-indigo-900 dark:text-indigo-100">AI Project Suggestions</h3>
          </div>
          <button onClick={onClose} className="text-slate-400 hover:text-slate-600 dark:hover:text-slate-200">
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" /></svg>
          </button>
        </div>
        
        <div className="p-6 overflow-y-auto">
           {loading ? (
             <div className="flex flex-col items-center justify-center py-12 text-slate-500 dark:text-slate-400">
               <svg className="animate-spin h-8 w-8 mb-4 text-indigo-600" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                 <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                 <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
               </svg>
               <p>Analyzing gap analysis & generating ideas...</p>
             </div>
           ) : (
             <div className="space-y-4">
                <p className="text-sm text-slate-500 dark:text-slate-400 mb-2">Based on your current portfolio, here are 3 suggested high-impact projects:</p>
                {suggestions.map((s, idx) => (
                  <div key={idx} className="border border-indigo-100 dark:border-indigo-900/50 rounded-lg p-4 bg-indigo-50/50 dark:bg-indigo-900/10 hover:border-indigo-200 transition-all">
                     <div className="flex justify-between items-start mb-2">
                        <div>
                           <h4 className="font-bold text-indigo-900 dark:text-indigo-200 text-sm">{s.name}</h4>
                           <div className="flex gap-2 mt-1">
                              <span className="text-[10px] bg-white dark:bg-slate-800 px-2 py-0.5 rounded border border-indigo-100 dark:border-indigo-800 text-indigo-600 dark:text-indigo-400">{s.category}</span>
                              <span className="text-[10px] bg-white dark:bg-slate-800 px-2 py-0.5 rounded border border-indigo-100 dark:border-indigo-800 text-indigo-600 dark:text-indigo-400">{s.type}</span>
                           </div>
                        </div>
                        <button 
                          onClick={() => onAccept(s)}
                          className="text-xs bg-indigo-600 hover:bg-indigo-700 text-white px-3 py-1.5 rounded shadow-sm transition-colors"
                        >
                          Accept & Add
                        </button>
                     </div>
                     <p className="text-xs text-slate-600 dark:text-slate-400 mb-2">{s.description}</p>
                     <div className="text-[10px] text-slate-500 dark:text-slate-500 flex justify-between">
                        <span>Est. Budget: R{s.budget}M</span>
                        <span>Suggested Lead: {s.lead}</span>
                     </div>
                  </div>
                ))}
             </div>
           )}
        </div>
      </div>
    </div>
  );
};

// --- Main View Component ---

export const ProjectsView: React.FC = () => {
  const { state, dispatch } = useGlobalContext();
  const { currentUserRole } = state;
  const [filterType, setFilterType] = useState<ProjectType | 'All'>('All');
  const [searchTerm, setSearchTerm] = useState('');

  // Modal State
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isAiModalOpen, setIsAiModalOpen] = useState(false);
  const [editingProject, setEditingProject] = useState<Project | null>(null);

  const filteredProjects = state.projects.filter(p => {
    const matchesType = filterType === 'All' || p.type === filterType;
    const matchesSearch = p.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
                          p.lead.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesType && matchesSearch;
  });

  const getStatusColor = (status: ProjectStatus) => {
    switch(status) {
      case ProjectStatus.ACTIVE: return 'bg-emerald-100 text-emerald-700 border-emerald-200 dark:bg-emerald-900/30 dark:text-emerald-400 dark:border-emerald-800';
      case ProjectStatus.PLANNING: return 'bg-blue-100 text-blue-700 border-blue-200 dark:bg-blue-900/30 dark:text-blue-400 dark:border-blue-800';
      case ProjectStatus.DELAYED: return 'bg-red-100 text-red-700 border-red-200 dark:bg-red-900/30 dark:text-red-400 dark:border-red-800';
      case ProjectStatus.COMPLETED: return 'bg-slate-100 text-slate-700 border-slate-200 dark:bg-slate-800 dark:text-slate-400 dark:border-slate-700';
      default: return 'bg-gray-100 text-gray-700 dark:bg-gray-800 dark:text-gray-400';
    }
  };

  const getCategoryIcon = (category: string) => {
    switch(category) {
      case 'Infrastructure': return (
        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" /></svg>
      );
      case 'Technology': return (
        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" /></svg>
      );
      case 'Governance': return (
        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 6l3 1m0 0l-3 9a5.002 5.002 0 006.001 0M6 7l3 9M6 7l6-2m6 2l3-1m-3 1l-3 9a5.002 5.002 0 006.001 0M18 7l3 9m-3-9l-6-2m0-2v2m0 16V5m0 16H9m3 0h3" /></svg>
      );
      case 'Environment': return (
        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.286 6.857L21 12l-5.714 2.143L13 21l-2.286-6.857L5 12l5.714-2.143L13 3z" /></svg>
      );
      default: return (
        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" /></svg>
      );
    }
  };

  const totalBudget = state.projects.reduce((sum, p) => sum + p.budget, 0);
  const activeCount = state.projects.filter(p => p.status === ProjectStatus.ACTIVE).length;
  const criticalCount = state.projects.filter(p => p.criticalPath && p.status !== ProjectStatus.COMPLETED).length;

  const canEdit = canPerformAction(currentUserRole, 'edit');
  const canCreate = canPerformAction(currentUserRole, 'create');

  // CRUD Handlers
  const handleAddNew = () => {
    setEditingProject(null);
    setIsModalOpen(true);
  };

  const handleEdit = (project: Project) => {
    setEditingProject(project);
    setIsModalOpen(true);
  };

  const handleDelete = (id: string) => {
    if (window.confirm('Are you sure you want to delete this project?')) {
      dispatch({ type: 'DELETE_PROJECT', payload: id });
    }
  };

  const handleSaveProject = (project: Project) => {
    if (editingProject) {
      dispatch({ type: 'UPDATE_PROJECT', payload: project });
    } else {
      dispatch({ type: 'ADD_PROJECT', payload: project });
    }
    setIsModalOpen(false);
  };

  const handleAiAccept = (projectPart: Partial<Project>) => {
    const newProject: Project = {
      id: `PRJ-AI-${Date.now()}`,
      name: projectPart.name || 'AI Suggested Project',
      type: projectPart.type as ProjectType || ProjectType.TACTICAL,
      category: projectPart.category as any || 'Infrastructure',
      lead: projectPart.lead || 'TBD',
      budget: projectPart.budget || 0,
      startDate: new Date().toISOString().split('T')[0],
      endDate: new Date(new Date().setFullYear(new Date().getFullYear() + 1)).toISOString().split('T')[0],
      progress: 0,
      status: ProjectStatus.PLANNING,
      criticalPath: false,
      description: projectPart.description || ''
    };
    dispatch({ type: 'ADD_PROJECT', payload: newProject });
    setIsAiModalOpen(false);
  };

  return (
    <div className="space-y-6 animate-in fade-in duration-500">
      <div className="flex flex-col md:flex-row justify-between items-end md:items-center gap-4">
        <div>
          <h2 className="text-2xl font-bold text-slate-800 dark:text-white">Tactical & Operational Projects</h2>
          <p className="text-slate-500 dark:text-slate-400 text-sm mt-1">Execution dashboard for enabling works and ongoing operations</p>
        </div>
        <div className="flex gap-2">
          {canCreate && (
            <>
              <button 
                onClick={() => setIsAiModalOpen(true)}
                className="bg-indigo-50 border border-indigo-200 text-indigo-700 dark:bg-indigo-900/30 dark:border-indigo-800 dark:text-indigo-400 px-4 py-2 rounded-lg text-sm font-medium shadow-sm transition-colors flex items-center gap-2 hover:bg-indigo-100 dark:hover:bg-indigo-900/50"
              >
                <span>✨</span> Suggest Projects
              </button>
              <button 
                onClick={handleAddNew}
                className="bg-indigo-600 hover:bg-indigo-700 text-white px-4 py-2 rounded-lg text-sm font-medium shadow-sm transition-colors flex items-center gap-2"
              >
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" /></svg>
                New Project
              </button>
            </>
          )}
        </div>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white dark:bg-slate-900 p-6 rounded-xl border border-slate-200 dark:border-slate-800 shadow-sm transition-colors">
           <div className="text-slate-500 dark:text-slate-400 text-xs font-bold uppercase tracking-wider mb-1">Total Allocated Budget</div>
           <div className="text-3xl font-bold text-slate-900 dark:text-white">R{totalBudget.toFixed(2)}M</div>
           <div className="text-xs text-slate-400 dark:text-slate-500 mt-2">Across all active workstreams</div>
        </div>
        <div className="bg-white dark:bg-slate-900 p-6 rounded-xl border border-slate-200 dark:border-slate-800 shadow-sm transition-colors">
           <div className="text-slate-500 dark:text-slate-400 text-xs font-bold uppercase tracking-wider mb-1">Active Projects</div>
           <div className="text-3xl font-bold text-indigo-600 dark:text-indigo-400">{activeCount}</div>
           <div className="text-xs text-slate-400 dark:text-slate-500 mt-2">Currently in execution phase</div>
        </div>
        <div className="bg-white dark:bg-slate-900 p-6 rounded-xl border border-slate-200 dark:border-slate-800 shadow-sm transition-colors">
           <div className="text-slate-500 dark:text-slate-400 text-xs font-bold uppercase tracking-wider mb-1">Critical Path Items</div>
           <div className="text-3xl font-bold text-amber-600 dark:text-amber-500">{criticalCount}</div>
           <div className="text-xs text-slate-400 dark:text-slate-500 mt-2">Projects affecting Phase 1 timeline</div>
        </div>
      </div>

      {/* Filter & Search Bar */}
      <div className="bg-white dark:bg-slate-900 rounded-t-xl border border-slate-200 dark:border-slate-800 p-4 border-b-0 flex flex-col sm:flex-row justify-between items-center gap-4 transition-colors">
        <div className="flex bg-slate-100 dark:bg-slate-800 p-1 rounded-lg">
           {(['All', 'Tactical', 'Operational'] as const).map(type => (
              <button
                key={type}
                onClick={() => setFilterType(type === 'All' ? 'All' : type === 'Tactical' ? ProjectType.TACTICAL : ProjectType.OPERATIONAL)}
                className={`px-4 py-1.5 text-xs font-medium rounded-md transition-all ${
                  filterType === (type === 'All' ? 'All' : type === 'Tactical' ? ProjectType.TACTICAL : ProjectType.OPERATIONAL)
                    ? 'bg-white dark:bg-slate-600 text-slate-900 dark:text-white shadow-sm'
                    : 'text-slate-500 dark:text-slate-400 hover:text-slate-700 dark:hover:text-slate-300'
                }`}
              >
                {type}
              </button>
           ))}
        </div>
        <div className="relative w-full sm:w-64">
           <input 
             type="text" 
             placeholder="Search projects..." 
             className="w-full text-sm border-slate-200 dark:border-slate-700 dark:bg-slate-800 dark:text-white rounded-lg pl-9 focus:ring-indigo-500 focus:border-indigo-500"
             value={searchTerm}
             onChange={(e) => setSearchTerm(e.target.value)}
           />
           <svg className="w-4 h-4 text-slate-400 absolute left-3 top-3" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" /></svg>
        </div>
      </div>

      {/* Projects List */}
      <div className="bg-white dark:bg-slate-900 rounded-b-xl border border-slate-200 dark:border-slate-800 shadow-sm overflow-hidden -mt-6 transition-colors">
        <div className="overflow-x-auto">
          <table className="w-full text-sm text-left">
            <thead className="text-xs text-slate-500 dark:text-slate-400 uppercase bg-slate-50 dark:bg-slate-800 border-b border-slate-100 dark:border-slate-700">
              <tr>
                <th className="px-6 py-4">Project Name</th>
                <th className="px-6 py-4">Type/Cat</th>
                <th className="px-6 py-4">Lead & Timeline</th>
                <th className="px-6 py-4">Progress</th>
                <th className="px-6 py-4">Status</th>
                <th className="px-6 py-4 text-right">Budget</th>
                <th className="px-6 py-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
              {filteredProjects.map((project) => (
                <tr key={project.id} className="hover:bg-slate-50 dark:hover:bg-slate-800/50 group transition-colors">
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-3">
                       {project.criticalPath && (
                         <span className="w-2 h-2 rounded-full bg-amber-500 animate-pulse" title="Critical Path"></span>
                       )}
                       <div>
                         <div className="font-bold text-slate-800 dark:text-slate-100">{project.name}</div>
                         <div className="text-xs text-slate-500 dark:text-slate-400 truncate max-w-xs">{project.description}</div>
                       </div>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                     <div className="flex flex-col gap-1">
                        <span className="text-xs font-semibold text-slate-700 dark:text-slate-300">{project.type}</span>
                        <div className="flex items-center gap-1.5 text-xs text-slate-500 dark:text-slate-400">
                           {getCategoryIcon(project.category)}
                           <span>{project.category}</span>
                        </div>
                     </div>
                  </td>
                  <td className="px-6 py-4">
                    <div className="text-slate-900 dark:text-slate-200 font-medium text-xs">{project.lead}</div>
                    <div className="text-[10px] text-slate-500 dark:text-slate-400 font-mono mt-0.5">
                      {project.startDate} → {project.endDate}
                    </div>
                  </td>
                  <td className="px-6 py-4 w-48">
                    <div className="flex justify-between text-xs mb-1">
                      <span className="text-slate-600 dark:text-slate-400 font-medium">{project.progress}%</span>
                    </div>
                    <div className="w-full bg-slate-100 dark:bg-slate-800 rounded-full h-1.5 overflow-hidden">
                      <div 
                        className={`h-1.5 rounded-full ${
                          project.status === ProjectStatus.DELAYED ? 'bg-red-500' : 
                          project.progress === 100 ? 'bg-green-500' : 'bg-indigo-600'
                        }`} 
                        style={{ width: `${project.progress}%` }}
                      ></div>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <span className={`px-2.5 py-1 rounded-full text-xs font-medium border ${getStatusColor(project.status)}`}>
                      {project.status}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-right font-mono text-slate-700 dark:text-slate-300">
                    R{project.budget.toFixed(2)}M
                  </td>
                  <td className="px-6 py-4 text-right">
                    {canEdit && (
                      <div className="flex justify-end gap-2">
                        <button 
                          onClick={() => handleEdit(project)}
                          className="text-slate-400 hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors"
                          title="Edit Project"
                        >
                          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.572L16.732 3.732z" /></svg>
                        </button>
                        <button 
                          onClick={() => handleDelete(project.id)}
                          className="text-slate-400 hover:text-red-600 dark:hover:text-red-400 transition-colors"
                          title="Delete Project"
                        >
                          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" /></svg>
                        </button>
                      </div>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <div className="bg-slate-50 dark:bg-slate-800/50 px-6 py-3 border-t border-slate-100 dark:border-slate-800 text-xs text-slate-400 dark:text-slate-500 flex justify-between">
           <span>Showing {filteredProjects.length} projects</span>
           <span>Last Updated: Live</span>
        </div>
      </div>

      {/* Modal Layers */}
      <ProjectModal 
        isOpen={isModalOpen} 
        onClose={() => setIsModalOpen(false)} 
        onSave={handleSaveProject}
        initialData={editingProject}
      />
      <AiSuggestionsModal 
        isOpen={isAiModalOpen}
        onClose={() => setIsAiModalOpen(false)}
        onAccept={handleAiAccept}
        currentProjects={state.projects}
      />
    </div>
  );
};
