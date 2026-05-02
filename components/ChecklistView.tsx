import React, { useState, useEffect } from 'react';
import { useGlobalContext } from '../context/GlobalContext';
import { ChecklistItem, ChecklistStatus } from '../types';

// --- Modal Component ---

interface ChecklistModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSave: (item: ChecklistItem) => void;
  initialData: ChecklistItem | null;
}

const ChecklistModal: React.FC<ChecklistModalProps> = ({ isOpen, onClose, onSave, initialData }) => {
  const [formData, setFormData] = useState<Partial<ChecklistItem>>({
    task: '',
    responsible: '',
    dueDate: '',
    status: ChecklistStatus.NOT_STARTED,
    notes: ''
  });

  useEffect(() => {
    if (initialData) {
      setFormData(initialData);
    } else {
      setFormData({
        task: '',
        responsible: '',
        dueDate: new Date().toISOString().split('T')[0],
        status: ChecklistStatus.NOT_STARTED,
        notes: ''
      });
    }
  }, [initialData, isOpen]);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.task || !formData.responsible) return;

    onSave({
      id: initialData?.id || Date.now(),
      ...formData as ChecklistItem
    });
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 backdrop-blur-sm p-4 animate-in fade-in duration-200">
      <div className="bg-white dark:bg-slate-900 rounded-xl shadow-2xl w-full max-w-lg overflow-hidden border border-slate-200 dark:border-slate-800">
        <div className="px-6 py-4 border-b border-slate-100 dark:border-slate-800 flex justify-between items-center bg-slate-50 dark:bg-slate-800/50">
          <h3 className="font-bold text-slate-800 dark:text-white">{initialData ? 'Edit Task' : 'Add New Task'}</h3>
          <button onClick={onClose} className="text-slate-400 hover:text-slate-600 dark:hover:text-slate-200">
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" /></svg>
          </button>
        </div>
        
        <form onSubmit={handleSubmit} className="p-6 space-y-4">
          <div>
            <label className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1">Task Description</label>
            <textarea 
              required
              rows={3}
              className="w-full text-sm border-slate-300 dark:border-slate-700 dark:bg-slate-800 dark:text-white rounded-md shadow-sm focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 py-2 px-3 border"
              placeholder="What needs to be done?"
              value={formData.task}
              onChange={e => setFormData({...formData, task: e.target.value})}
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1">Responsible Party</label>
              <input 
                type="text" 
                required
                className="w-full text-sm border-slate-300 dark:border-slate-700 dark:bg-slate-800 dark:text-white rounded-md shadow-sm focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 py-2 px-3 border"
                placeholder="e.g. Legal Lead"
                value={formData.responsible}
                onChange={e => setFormData({...formData, responsible: e.target.value})}
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1">Due Date</label>
              <input 
                type="date" 
                required
                className="w-full text-sm border-slate-300 dark:border-slate-700 dark:bg-slate-800 dark:text-white rounded-md shadow-sm focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 py-2 px-3 border"
                value={formData.dueDate}
                onChange={e => setFormData({...formData, dueDate: e.target.value})}
              />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
             <div>
              <label className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1">Status</label>
              <select 
                className="w-full text-sm border-slate-300 dark:border-slate-700 dark:bg-slate-800 dark:text-white rounded-md shadow-sm focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 py-2 px-3 border"
                value={formData.status}
                onChange={e => setFormData({...formData, status: e.target.value as ChecklistStatus})}
              >
                {Object.values(ChecklistStatus).map(status => (
                  <option key={status} value={status}>{status}</option>
                ))}
              </select>
            </div>
          </div>

          <div>
            <label className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1">Notes / Blockers</label>
            <textarea 
              rows={2}
              className="w-full text-sm border-slate-300 dark:border-slate-700 dark:bg-slate-800 dark:text-white rounded-md shadow-sm focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 py-2 px-3 border"
              placeholder="Additional context..."
              value={formData.notes}
              onChange={e => setFormData({...formData, notes: e.target.value})}
            />
          </div>

          <div className="pt-4 flex justify-end gap-3">
            <button type="button" onClick={onClose} className="px-4 py-2 text-sm font-medium text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800 border border-slate-300 dark:border-slate-700 rounded-lg">Cancel</button>
            <button type="submit" className="px-4 py-2 text-sm font-medium text-white bg-indigo-600 hover:bg-indigo-700 rounded-lg shadow-sm">Save Task</button>
          </div>
        </form>
      </div>
    </div>
  );
};

// --- Main Component ---

export const ChecklistView: React.FC = () => {
  const { state, dispatch } = useGlobalContext();
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState<ChecklistStatus | 'All'>('All');
  
  // Modal State
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingItem, setEditingItem] = useState<ChecklistItem | null>(null);

  const filteredItems = state.checklist.filter(item => {
    const matchesSearch = item.task.toLowerCase().includes(searchTerm.toLowerCase()) || 
                          item.responsible.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = statusFilter === 'All' || item.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  const calculateProgress = () => {
    const total = state.checklist.length;
    if (total === 0) return 0;
    const completed = state.checklist.filter(i => i.status === ChecklistStatus.COMPLETE).length;
    return Math.round((completed / total) * 100);
  };

  // CRUD Handlers
  const handleAddNew = () => {
    setEditingItem(null);
    setIsModalOpen(true);
  };

  const handleEdit = (item: ChecklistItem) => {
    setEditingItem(item);
    setIsModalOpen(true);
  };

  const handleDelete = (id: number) => {
    if (window.confirm('Are you sure you want to delete this task?')) {
      dispatch({ type: 'DELETE_TASK', payload: id });
    }
  };

  const handleSaveItem = (item: ChecklistItem) => {
    if (editingItem) {
      dispatch({ type: 'UPDATE_TASK', payload: item });
    } else {
      dispatch({ type: 'ADD_TASK', payload: item });
    }
    setIsModalOpen(false);
  };

  const handleStatusChange = (id: number, newStatus: ChecklistStatus) => {
    const item = state.checklist.find(i => i.id === id);
    if(item) {
        dispatch({ type: 'UPDATE_TASK', payload: { ...item, status: newStatus } });
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row justify-between items-end md:items-center gap-4">
        <div>
          <h2 className="text-2xl font-bold text-slate-800 dark:text-white">Working Group Checklist</h2>
          <p className="text-slate-500 dark:text-slate-400 text-sm mt-1">Responsible parties and tracking</p>
        </div>
        <div className="flex items-center gap-4">
            <div className="flex items-center gap-4 bg-white dark:bg-slate-900 px-4 py-2 rounded-lg border border-slate-200 dark:border-slate-800 shadow-sm">
                <div className="text-sm font-medium text-slate-600 dark:text-slate-300">Overall Progress</div>
                <div className="w-32 h-2 bg-slate-100 dark:bg-slate-800 rounded-full overflow-hidden">
                    <div className="h-full bg-green-500 transition-all duration-500" style={{ width: `${calculateProgress()}%` }}></div>
                </div>
                <div className="text-sm font-bold text-slate-800 dark:text-white">{calculateProgress()}%</div>
            </div>
            <button 
              onClick={handleAddNew}
              className="bg-indigo-600 hover:bg-indigo-700 text-white px-4 py-2 rounded-lg text-sm font-medium shadow-sm transition-colors flex items-center gap-2"
            >
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" /></svg>
              Add Task
            </button>
        </div>
      </div>

      <div className="bg-white dark:bg-slate-900 rounded-xl shadow-sm border border-slate-200 dark:border-slate-800 flex flex-col h-[calc(100vh-200px)] transition-colors">
        <div className="p-4 border-b border-slate-100 dark:border-slate-800 flex flex-col sm:flex-row gap-4 justify-between bg-slate-50 dark:bg-slate-800/50 rounded-t-xl sticky top-0 z-10">
          <input
            type="text"
            placeholder="Search tasks or owners..."
            className="text-sm border border-slate-200 dark:border-slate-700 rounded-md px-3 py-2 bg-white dark:bg-slate-800 dark:text-white focus:outline-none focus:ring-2 focus:ring-indigo-500 w-full sm:w-80"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
          <div className="flex gap-2">
            {(['All', ...Object.values(ChecklistStatus)] as const).map((status) => (
              <button
                key={status}
                onClick={() => setStatusFilter(status)}
                className={`px-3 py-1.5 text-xs font-medium rounded-full transition-colors border ${
                  statusFilter === status
                    ? 'bg-indigo-600 text-white border-indigo-600'
                    : 'bg-white dark:bg-slate-800 text-slate-600 dark:text-slate-300 border-slate-200 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-700'
                }`}
              >
                {status}
              </button>
            ))}
          </div>
        </div>

        <div className="flex-1 overflow-auto">
          <table className="w-full text-sm text-left">
            <thead className="text-xs text-slate-500 dark:text-slate-400 uppercase bg-slate-50 dark:bg-slate-800 border-b border-slate-100 dark:border-slate-700 sticky top-0 z-10">
              <tr>
                <th className="px-6 py-3 w-16">No.</th>
                <th className="px-6 py-3">Task</th>
                <th className="px-6 py-3 w-48">Responsible</th>
                <th className="px-6 py-3 w-32">Due Date</th>
                <th className="px-6 py-3 w-32">Status</th>
                <th className="px-6 py-3 w-48">Notes</th>
                <th className="px-6 py-3 w-24 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
              {filteredItems.map((item) => (
                <tr key={item.id} className="hover:bg-slate-50 dark:hover:bg-slate-800/50 group transition-colors">
                  <td className="px-6 py-4 font-medium text-slate-400 dark:text-slate-500 text-xs">{item.id}</td>
                  <td className="px-6 py-4">
                    <div className="text-slate-800 dark:text-slate-200 font-medium leading-relaxed">{item.task}</div>
                  </td>
                  <td className="px-6 py-4">
                    <div className="text-slate-600 dark:text-slate-300 bg-slate-100 dark:bg-slate-800 inline-block px-2 py-1 rounded text-xs border border-slate-200 dark:border-slate-700 truncate max-w-[150px]" title={item.responsible}>
                      {item.responsible}
                    </div>
                  </td>
                  <td className="px-6 py-4 text-slate-500 dark:text-slate-400 font-mono text-xs whitespace-nowrap">
                    {item.dueDate}
                  </td>
                  <td className="px-6 py-4">
                    <select 
                      value={item.status}
                      onChange={(e) => handleStatusChange(item.id, e.target.value as ChecklistStatus)}
                      className={`block w-full text-xs font-medium rounded-md border-0 py-1.5 pl-2 pr-8 ring-1 ring-inset focus:ring-2 focus:ring-indigo-600 sm:text-xs sm:leading-6 ${
                         item.status === ChecklistStatus.COMPLETE ? 'text-green-700 dark:text-green-400 bg-green-50 dark:bg-green-900/20 ring-green-600/20' :
                         item.status === ChecklistStatus.IN_PROGRESS ? 'text-blue-700 dark:text-blue-400 bg-blue-50 dark:bg-blue-900/20 ring-blue-600/20' :
                         'text-slate-600 dark:text-slate-400 bg-slate-50 dark:bg-slate-800 ring-slate-500/10 dark:ring-slate-600'
                      }`}
                    >
                      {Object.values(ChecklistStatus).map(s => (
                        <option key={s} value={s}>{s}</option>
                      ))}
                    </select>
                  </td>
                  <td className="px-6 py-4 text-slate-500 dark:text-slate-400 italic text-xs truncate max-w-[150px]" title={item.notes}>
                    {item.notes || '-'}
                  </td>
                  <td className="px-6 py-4 text-right whitespace-nowrap">
                    <button 
                      onClick={() => handleEdit(item)} 
                      className="text-indigo-600 dark:text-indigo-400 hover:text-indigo-900 dark:hover:text-indigo-200 mx-1 p-1 hover:bg-indigo-50 dark:hover:bg-indigo-900/20 rounded"
                      title="Edit"
                    >
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.572L16.732 3.732z" /></svg>
                    </button>
                    <button 
                      onClick={() => handleDelete(item.id)} 
                      className="text-red-600 dark:text-red-400 hover:text-red-900 dark:hover:text-red-200 mx-1 p-1 hover:bg-red-50 dark:hover:bg-red-900/20 rounded"
                      title="Delete"
                    >
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" /></svg>
                    </button>
                  </td>
                </tr>
              ))}
              {filteredItems.length === 0 && (
                <tr>
                  <td colSpan={7} className="px-6 py-12 text-center text-slate-400 dark:text-slate-500">
                    No tasks found matching your filters.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
        <div className="p-3 border-t border-slate-100 dark:border-slate-800 bg-slate-50 dark:bg-slate-800/50 text-xs text-slate-400 text-right rounded-b-xl flex justify-between items-center px-6">
          <span>Editable List</span>
          <span>Showing {filteredItems.length} of {state.checklist.length} tasks</span>
        </div>
      </div>
      
      {/* Modal Layer */}
      <ChecklistModal 
        isOpen={isModalOpen} 
        onClose={() => setIsModalOpen(false)} 
        onSave={handleSaveItem}
        initialData={editingItem}
      />
    </div>
  );
};