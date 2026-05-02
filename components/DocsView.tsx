import React, { useState, useEffect } from 'react';
import { useGlobalContext } from '../context/GlobalContext';
import { Document } from '../types';

interface DocumentModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSave: (doc: Document) => void;
  initialData: Document | null;
}

const DocumentModal: React.FC<DocumentModalProps> = ({ isOpen, onClose, onSave, initialData }) => {
  const [formData, setFormData] = useState<Partial<Document>>({
    title: '',
    type: 'Report',
    version: 'v1.0',
    date: '',
    status: 'Draft'
  });

  useEffect(() => {
    if (initialData) {
      setFormData(initialData);
    } else {
      setFormData({
        title: '',
        type: 'Report',
        version: 'v1.0',
        date: new Date().toISOString().split('T')[0],
        status: 'Draft'
      });
    }
  }, [initialData, isOpen]);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.title) return;
    onSave({
      id: initialData?.id || `DOC-${Date.now()}`,
      ...formData as Document
    });
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 backdrop-blur-sm p-4 animate-in fade-in duration-200">
      <div className="bg-white dark:bg-slate-900 rounded-xl shadow-2xl w-full max-w-md overflow-hidden border border-slate-200 dark:border-slate-800">
        <div className="px-6 py-4 border-b border-slate-100 dark:border-slate-800 flex justify-between items-center bg-slate-50 dark:bg-slate-800/50">
          <h3 className="font-bold text-slate-800 dark:text-white">{initialData ? 'Edit Document' : 'Upload Document'}</h3>
          <button onClick={onClose} className="text-slate-400 hover:text-slate-600 dark:hover:text-slate-200">
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" /></svg>
          </button>
        </div>
        
        <form onSubmit={handleSubmit} className="p-6 space-y-4">
          <div>
            <label className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1">Document Title</label>
            <input 
              type="text" 
              required
              className="w-full text-sm border-slate-300 dark:border-slate-700 dark:bg-slate-800 dark:text-white rounded-md shadow-sm focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 py-2 px-3 border"
              placeholder="e.g. Q1 Progress Report"
              value={formData.title}
              onChange={e => setFormData({...formData, title: e.target.value})}
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
             <div>
                <label className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1">Type</label>
                <select 
                   className="w-full text-sm border-slate-300 dark:border-slate-700 dark:bg-slate-800 dark:text-white rounded-md shadow-sm focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 py-2 px-3 border"
                   value={formData.type}
                   onChange={e => setFormData({...formData, type: e.target.value as any})}
                >
                   <option value="Report">Report</option>
                   <option value="Contract">Contract</option>
                   <option value="MOA">MOA</option>
                   <option value="ESIA">ESIA</option>
                   <option value="MAL">MAL</option>
                </select>
             </div>
             <div>
                <label className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1">Version</label>
                <input 
                   type="text" 
                   className="w-full text-sm border-slate-300 dark:border-slate-700 dark:bg-slate-800 dark:text-white rounded-md shadow-sm focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 py-2 px-3 border"
                   value={formData.version}
                   onChange={e => setFormData({...formData, version: e.target.value})}
                />
             </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
             <div>
                <label className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1">Date</label>
                <input 
                   type="date" 
                   required
                   className="w-full text-sm border-slate-300 dark:border-slate-700 dark:bg-slate-800 dark:text-white rounded-md shadow-sm focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 py-2 px-3 border"
                   value={formData.date}
                   onChange={e => setFormData({...formData, date: e.target.value})}
                />
             </div>
             <div>
                <label className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1">Status</label>
                <select 
                   className="w-full text-sm border-slate-300 dark:border-slate-700 dark:bg-slate-800 dark:text-white rounded-md shadow-sm focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 py-2 px-3 border"
                   value={formData.status}
                   onChange={e => setFormData({...formData, status: e.target.value as any})}
                >
                   <option value="Draft">Draft</option>
                   <option value="Review">Review</option>
                   <option value="Signed">Signed</option>
                </select>
             </div>
          </div>
          
          <div className="pt-2">
             <label className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-2">File Upload (Mock)</label>
             <div className="flex justify-center px-6 pt-5 pb-6 border-2 border-slate-300 dark:border-slate-700 border-dashed rounded-md hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors cursor-pointer">
                <div className="space-y-1 text-center">
                   <svg className="mx-auto h-8 w-8 text-slate-400" stroke="currentColor" fill="none" viewBox="0 0 48 48">
                      <path d="M28 8H12a4 4 0 00-4 4v20m32-12v8m0 0v8a4 4 0 01-4 4H12a4 4 0 01-4-4v-4m32-4l-3.172-3.172a4 4 0 00-5.656 0L28 28M8 32l9.172-9.172a4 4 0 015.656 0L28 28m0 0l4 4m4-24h8m-4-4v8m-12 4h.02" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                   </svg>
                   <div className="flex text-xs text-slate-600 dark:text-slate-400">
                      <span className="relative cursor-pointer bg-white dark:bg-transparent rounded-md font-medium text-indigo-600 dark:text-indigo-400 hover:text-indigo-500">Upload a file</span>
                      <p className="pl-1">or drag and drop</p>
                   </div>
                   <p className="text-[10px] text-slate-500">PDF, DOCX up to 10MB</p>
                </div>
             </div>
          </div>

          <div className="pt-4 flex justify-end gap-3">
            <button type="button" onClick={onClose} className="px-4 py-2 text-sm font-medium text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800 border border-slate-300 dark:border-slate-700 rounded-lg">Cancel</button>
            <button type="submit" className="px-4 py-2 text-sm font-medium text-white bg-indigo-600 hover:bg-indigo-700 rounded-lg shadow-sm">Save Document</button>
          </div>
        </form>
      </div>
    </div>
  );
};

export const DocsView: React.FC = () => {
    const { state, dispatch } = useGlobalContext();
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [editingDoc, setEditingDoc] = useState<Document | null>(null);

    const handleAddNew = () => {
        setEditingDoc(null);
        setIsModalOpen(true);
    };

    const handleEdit = (doc: Document) => {
        setEditingDoc(doc);
        setIsModalOpen(true);
    };

    const handleDelete = (id: string) => {
        if(window.confirm('Are you sure you want to delete this document?')) {
            dispatch({ type: 'DELETE_DOCUMENT', payload: id });
        }
    };

    const handleSave = (doc: Document) => {
        if (editingDoc) {
            dispatch({ type: 'UPDATE_DOCUMENT', payload: doc });
        } else {
            dispatch({ type: 'ADD_DOCUMENT', payload: doc });
        }
        setIsModalOpen(false);
    };

    return (
     <div className="space-y-6 animate-in fade-in duration-500">
        <div className="flex justify-between items-center">
           <div>
              <h2 className="text-2xl font-bold text-slate-800 dark:text-white">Project Documentation</h2>
              <p className="text-slate-500 dark:text-slate-400 text-sm mt-1">Central repository for all legal and technical files</p>
           </div>
           <button 
             onClick={handleAddNew}
             className="bg-indigo-600 text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-indigo-700 transition-colors flex items-center gap-2"
           >
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-8l-4-4m0 0L8 8m4-4v12" /></svg>
              Upload New
           </button>
        </div>

        <div className="bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-800 shadow-sm overflow-hidden transition-colors">
           <div className="overflow-x-auto">
             <table className="w-full text-sm text-left">
                <thead className="text-xs text-slate-500 dark:text-slate-400 uppercase bg-slate-50 dark:bg-slate-800 border-b border-slate-100 dark:border-slate-700">
                   <tr>
                      <th className="px-6 py-4">Document Name</th>
                      <th className="px-6 py-4">Type</th>
                      <th className="px-6 py-4">Version</th>
                      <th className="px-6 py-4">Date</th>
                      <th className="px-6 py-4">Status</th>
                      <th className="px-6 py-4 text-right">Actions</th>
                   </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                   {state.documents.map(doc => (
                      <tr key={doc.id} className="hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors group">
                         <td className="px-6 py-4 font-medium text-slate-900 dark:text-slate-100">
                             {doc.title}
                             <div className="text-[10px] text-slate-400 font-normal">{doc.id}</div>
                         </td>
                         <td className="px-6 py-4 text-slate-600 dark:text-slate-400">{doc.type}</td>
                         <td className="px-6 py-4 font-mono text-xs text-slate-500 dark:text-slate-500">{doc.version}</td>
                         <td className="px-6 py-4 text-slate-500 dark:text-slate-400">{doc.date}</td>
                         <td className="px-6 py-4">
                            <span className={`px-2 py-1 rounded-full text-xs font-medium border ${
                               doc.status === 'Signed' ? 'bg-green-50 text-green-700 border-green-200 dark:bg-green-900/30 dark:text-green-400 dark:border-green-800' : 
                               doc.status === 'Draft' ? 'bg-slate-50 text-slate-600 border-slate-200 dark:bg-slate-800 dark:text-slate-400 dark:border-slate-600' : 'bg-amber-50 text-amber-700 border-amber-200 dark:bg-amber-900/30 dark:text-amber-400 dark:border-amber-800'
                            }`}>{doc.status}</span>
                         </td>
                         <td className="px-6 py-4 text-right">
                            <div className="flex justify-end gap-3 opacity-100 sm:opacity-0 group-hover:opacity-100 transition-opacity">
                                <button onClick={() => handleEdit(doc)} className="text-slate-400 hover:text-indigo-600 dark:hover:text-indigo-400" title="Edit">
                                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.572L16.732 3.732z" /></svg>
                                </button>
                                <button className="text-slate-400 hover:text-indigo-600 dark:hover:text-indigo-400" title="Download">
                                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" /></svg>
                                </button>
                                <button onClick={() => handleDelete(doc.id)} className="text-slate-400 hover:text-red-600 dark:hover:text-red-400" title="Delete">
                                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" /></svg>
                                </button>
                            </div>
                         </td>
                      </tr>
                   ))}
                </tbody>
             </table>
           </div>
        </div>

        <DocumentModal 
            isOpen={isModalOpen}
            onClose={() => setIsModalOpen(false)}
            onSave={handleSave}
            initialData={editingDoc}
        />
     </div>
  );
};