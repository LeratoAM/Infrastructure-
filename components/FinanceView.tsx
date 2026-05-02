import React, { useState, useEffect } from 'react';
import { useGlobalContext } from '../context/GlobalContext';
import { Invoice, Project, Supplier } from '../types';
import { ResponsiveContainer, BarChart, Bar, LineChart, Line, XAxis, YAxis, Tooltip, CartesianGrid, Legend, ComposedChart } from 'recharts';

// --- Modal Component ---
interface InvoiceModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSave: (invoice: Invoice) => void;
  initialData: Invoice | null;
  projects: Project[];
  suppliers: Supplier[];
}

const InvoiceModal: React.FC<InvoiceModalProps> = ({ isOpen, onClose, onSave, initialData, projects, suppliers }) => {
  const [formData, setFormData] = useState<Partial<Invoice>>({
    supplier: '',
    projectId: '',
    amount: 0,
    status: 'Pending',
    date: ''
  });

  useEffect(() => {
    if (initialData) {
      setFormData(initialData);
    } else {
      setFormData({
        supplier: '',
        projectId: '',
        amount: 0,
        status: 'Pending',
        date: new Date().toISOString().split('T')[0]
      });
    }
  }, [initialData, isOpen]);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.supplier || !formData.amount) return;
    onSave({
      id: initialData?.id || `INV-${new Date().getFullYear()}-${Math.floor(Math.random() * 1000)}`,
      ...formData as Invoice
    });
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 backdrop-blur-sm p-4 animate-in fade-in duration-200">
      <div className="bg-white dark:bg-slate-900 rounded-xl shadow-2xl w-full max-w-md overflow-hidden border border-slate-200 dark:border-slate-800">
        <div className="px-6 py-4 border-b border-slate-100 dark:border-slate-800 flex justify-between items-center bg-slate-50 dark:bg-slate-800/50">
          <h3 className="font-bold text-slate-800 dark:text-white">{initialData ? 'Edit Invoice' : 'New Invoice'}</h3>
          <button onClick={onClose} className="text-slate-400 hover:text-slate-600 dark:hover:text-slate-200">
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" /></svg>
          </button>
        </div>
        
        <form onSubmit={handleSubmit} className="p-6 space-y-4">
          <div>
            <label className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1">Supplier / Vendor</label>
            <div className="relative">
              <input 
                type="text" 
                list="suppliers-list"
                required
                className="w-full text-sm border-slate-300 dark:border-slate-700 dark:bg-slate-800 dark:text-white rounded-md shadow-sm focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 py-2 px-3 border"
                placeholder="Select or Type..."
                value={formData.supplier}
                onChange={e => setFormData({...formData, supplier: e.target.value})}
              />
              <datalist id="suppliers-list">
                 {suppliers.map(s => <option key={s.id} value={s.name}>{s.tier === 1 ? '⭐ ' : ''}{s.name}</option>)}
              </datalist>
            </div>
            <p className="text-[10px] text-slate-400 mt-1">Linking to a registered supplier tracks Local Spend automatically.</p>
          </div>

          <div>
            <label className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1">Link to Project (Budget Code)</label>
            <select
               className="w-full text-sm border-slate-300 dark:border-slate-700 dark:bg-slate-800 dark:text-white rounded-md shadow-sm focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 py-2 px-3 border"
               value={formData.projectId}
               onChange={e => setFormData({...formData, projectId: e.target.value})}
            >
               <option value="">-- General / Operational --</option>
               {projects.map(p => (
                   <option key={p.id} value={p.id}>{p.id} - {p.name}</option>
               ))}
            </select>
          </div>

          <div>
            <label className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1">Amount (ZAR)</label>
            <input 
              type="number" 
              required
              min="0"
              className="w-full text-sm border-slate-300 dark:border-slate-700 dark:bg-slate-800 dark:text-white rounded-md shadow-sm focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 py-2 px-3 border"
              value={formData.amount}
              onChange={e => setFormData({...formData, amount: parseFloat(e.target.value)})}
            />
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
                   <option value="Pending">Pending</option>
                   <option value="Paid">Paid</option>
                   <option value="Overdue">Overdue</option>
                </select>
             </div>
          </div>

          <div className="pt-4 flex justify-end gap-3">
            <button type="button" onClick={onClose} className="px-4 py-2 text-sm font-medium text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800 border border-slate-300 dark:border-slate-700 rounded-lg">Cancel</button>
            <button type="submit" className="px-4 py-2 text-sm font-medium text-white bg-indigo-600 hover:bg-indigo-700 rounded-lg shadow-sm">Save Invoice</button>
          </div>
        </form>
      </div>
    </div>
  );
};

// --- Main View ---
export const FinanceView: React.FC = () => {
  const { state, dispatch } = useGlobalContext();
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingInvoice, setEditingInvoice] = useState<Invoice | null>(null);

  const handleAddNew = () => {
    setEditingInvoice(null);
    setIsModalOpen(true);
  };

  const handleEdit = (invoice: Invoice) => {
    setEditingInvoice(invoice);
    setIsModalOpen(true);
  };

  const handleDelete = (id: string) => {
    if(window.confirm('Delete this invoice?')) {
      dispatch({ type: 'DELETE_INVOICE', payload: id });
    }
  };

  const handleSave = (invoice: Invoice) => {
    if (editingInvoice) {
      dispatch({ type: 'UPDATE_INVOICE', payload: invoice });
    } else {
      dispatch({ type: 'ADD_INVOICE', payload: invoice });
    }
    setIsModalOpen(false);
  };

  const handlePay = (id: string) => {
    dispatch({ type: 'PAY_INVOICE', payload: id });
  };

  // --- Calculations for Charts & KPIs ---

  const totalAllocated = state.projects.reduce((sum, p) => sum + p.budget, 0); // In Millions
  const totalInvoiced = state.invoices.reduce((sum, i) => sum + i.amount, 0) / 1000000; // Convert to Millions for comparison
  const totalPaid = state.invoices.filter(i => i.status === 'Paid').reduce((sum, i) => sum + i.amount, 0) / 1000000;

  // 1. Project Performance Data (Budget vs Actuals)
  const projectFinancials = state.projects.map(p => {
    const spentRaw = state.invoices.filter(i => i.projectId === p.id).reduce((sum, i) => sum + i.amount, 0);
    const spentM = spentRaw / 1000000;
    const percentConsumed = p.budget > 0 ? (spentM / p.budget) * 100 : 0;
    
    return {
      name: p.name,
      id: p.id,
      budget: p.budget,
      spent: spentM,
      percentConsumed,
      physicalProgress: p.progress,
      status: p.status
    };
  });

  // 2. Cash Flow Forecast Data (Monthly)
  // Simple projection: Historical actuals + Future straight line budget burn
  const cashflowData = [
      { month: 'Jan', plan: 1.2, actual: 0.8 },
      { month: 'Feb', plan: 1.5, actual: 1.1 },
      { month: 'Mar', plan: 1.8, actual: 1.4 },
      { month: 'Apr', plan: 2.2, actual: 0.2 }, // Current month (partial)
      { month: 'May', plan: 2.5, actual: 0 },
      { month: 'Jun', plan: 2.8, actual: 0 },
  ];

  return (
    <div className="space-y-6 animate-in fade-in duration-500">
      
      {/* Header */}
      <div className="flex justify-between items-center">
        <div>
           <h2 className="text-2xl font-bold text-slate-800 dark:text-white">Finance & Procurement Dashboard</h2>
           <p className="text-slate-500 dark:text-slate-400 text-sm mt-1">Interdependent tracking of Projects, Invoices, and Cash Flow</p>
        </div>
        <button 
           onClick={handleAddNew}
           className="bg-indigo-600 hover:bg-indigo-700 text-white px-4 py-2 rounded-lg text-sm font-medium shadow-sm transition-colors flex items-center gap-2"
        >
           <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" /></svg>
           Process Invoice
        </button>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <div className="bg-white dark:bg-slate-900 p-6 rounded-xl border border-slate-200 dark:border-slate-800 shadow-sm">
            <h3 className="text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider">Total Project Budget</h3>
            <div className="text-3xl font-bold text-slate-900 dark:text-white mt-1">R{totalAllocated.toFixed(1)}M</div>
            <div className="text-xs text-slate-400 mt-2">Allocated to Active Projects</div>
        </div>
        <div className="bg-white dark:bg-slate-900 p-6 rounded-xl border border-slate-200 dark:border-slate-800 shadow-sm">
            <h3 className="text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider">Actual Spend (YTD)</h3>
            <div className="text-3xl font-bold text-indigo-600 dark:text-indigo-400 mt-1">R{totalInvoiced.toFixed(2)}M</div>
            <div className="text-xs text-slate-400 mt-2">{(totalInvoiced/totalAllocated * 100).toFixed(1)}% of Budget Consumed</div>
        </div>
        <div className="bg-white dark:bg-slate-900 p-6 rounded-xl border border-slate-200 dark:border-slate-800 shadow-sm">
            <h3 className="text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider">Cash on Hand</h3>
            <div className="text-3xl font-bold text-emerald-600 dark:text-emerald-400 mt-1">R12.4M</div>
            <div className="text-xs text-slate-400 mt-2">Current SPV Liquidity</div>
        </div>
        <div className="bg-white dark:bg-slate-900 p-6 rounded-xl border border-slate-200 dark:border-slate-800 shadow-sm">
            <h3 className="text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider">Value at Risk</h3>
            <div className="text-3xl font-bold text-red-500 dark:text-red-400 mt-1">R4.5M</div>
            <div className="text-xs text-slate-400 mt-2">Based on Critical Risks</div>
        </div>
      </div>

      {/* Charts Section */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          
          {/* Project Financial Health Table */}
          <div className="bg-white dark:bg-slate-900 p-6 rounded-xl border border-slate-200 dark:border-slate-800 shadow-sm flex flex-col h-[400px]">
             <h3 className="font-bold text-slate-800 dark:text-slate-100 mb-4">Project Burn Rate (Budget vs Actuals)</h3>
             <div className="flex-1 overflow-y-auto pr-2">
                 <div className="space-y-4">
                     {projectFinancials.map(p => (
                         <div key={p.id} className="bg-slate-50 dark:bg-slate-800/50 p-3 rounded-lg border border-slate-100 dark:border-slate-700">
                             <div className="flex justify-between items-center mb-2">
                                 <span className="font-bold text-sm text-slate-700 dark:text-slate-200">{p.name}</span>
                                 <span className="text-xs font-mono text-slate-500">R{p.spent.toFixed(2)}M / R{p.budget.toFixed(1)}M</span>
                             </div>
                             
                             {/* Dual Progress Bar */}
                             <div className="relative h-4 bg-slate-200 dark:bg-slate-700 rounded-full overflow-hidden">
                                 {/* Physical Progress (Blue) */}
                                 <div 
                                    className="absolute top-0 left-0 h-full bg-blue-500/30 z-10" 
                                    style={{ width: `${p.physicalProgress}%` }}
                                    title={`Physical Progress: ${p.physicalProgress}%`}
                                 ></div>
                                 {/* Financial Progress (Green or Red if over) */}
                                 <div 
                                    className={`absolute top-0 left-0 h-1 mt-1.5 rounded-full z-20 ${p.percentConsumed > p.physicalProgress ? 'bg-red-500' : 'bg-green-500'}`}
                                    style={{ width: `${Math.min(p.percentConsumed, 100)}%` }}
                                    title={`Budget Consumed: ${p.percentConsumed.toFixed(1)}%`}
                                 ></div>
                             </div>
                             <div className="flex justify-between mt-1 text-[10px] text-slate-400">
                                 <span>Physical: {p.physicalProgress}%</span>
                                 <span className={p.percentConsumed > p.physicalProgress ? 'text-red-500 font-bold' : 'text-green-600'}>
                                     Financial: {p.percentConsumed.toFixed(1)}%
                                 </span>
                             </div>
                         </div>
                     ))}
                 </div>
             </div>
          </div>

          {/* Cash Flow Forecast */}
          <div className="bg-white dark:bg-slate-900 p-6 rounded-xl border border-slate-200 dark:border-slate-800 shadow-sm flex flex-col h-[400px]">
             <h3 className="font-bold text-slate-800 dark:text-slate-100 mb-2">Cash Flow Forecast (Invoices vs Plan)</h3>
             <p className="text-xs text-slate-500 mb-4">Actuals (Bars) vs Projected Spend S-Curve (Line)</p>
             <div className="flex-1 w-full min-h-0">
                <ResponsiveContainer width="100%" height="100%">
                   <ComposedChart data={cashflowData} margin={{ top: 10, right: 10, bottom: 0, left: 0 }}>
                      <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e2e8f0" />
                      <XAxis dataKey="month" fontSize={12} tick={{fill: '#94a3b8'}} />
                      <YAxis fontSize={12} tick={{fill: '#94a3b8'}} unit="M" />
                      <Tooltip 
                        contentStyle={{ backgroundColor: '#1e293b', border: 'none', borderRadius: '8px', color: 'white', fontSize: '12px' }}
                        formatter={(val: number) => `R${val}M`}
                      />
                      <Legend verticalAlign="top" height={36} iconType="circle" wrapperStyle={{ fontSize: '12px' }} />
                      <Bar dataKey="actual" name="Actual Invoiced" fill="#6366f1" barSize={30} radius={[4, 4, 0, 0]} />
                      <Line type="monotone" dataKey="plan" name="Budget Plan" stroke="#10b981" strokeWidth={2} dot={{r: 4}} />
                   </ComposedChart>
                </ResponsiveContainer>
             </div>
          </div>
      </div>

      {/* Detailed Invoice Register */}
      <div className="bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-800 shadow-sm overflow-hidden transition-colors">
           <div className="px-6 py-4 border-b border-slate-100 dark:border-slate-800 bg-slate-50 dark:bg-slate-800/50 flex justify-between items-center">
              <h3 className="font-bold text-slate-800 dark:text-slate-100">Invoice Ledger</h3>
              <div className="text-xs text-slate-500">
                  <span className="bg-green-100 text-green-700 px-2 py-1 rounded mr-2">Paid: R{totalPaid.toFixed(2)}M</span>
                  <span className="bg-amber-100 text-amber-700 px-2 py-1 rounded">Pending: R{(totalInvoiced - totalPaid).toFixed(2)}M</span>
              </div>
           </div>
           <div className="overflow-x-auto">
             <table className="w-full text-sm text-left">
                <thead className="text-xs text-slate-500 dark:text-slate-400 uppercase bg-slate-50 dark:bg-slate-800 border-b border-slate-100 dark:border-slate-700">
                   <tr>
                      <th className="px-6 py-3">Invoice ID</th>
                      <th className="px-6 py-3">Supplier</th>
                      <th className="px-6 py-3">Linked Project</th>
                      <th className="px-6 py-3">Date</th>
                      <th className="px-6 py-3">Status</th>
                      <th className="px-6 py-3 text-right">Amount</th>
                      <th className="px-6 py-3 text-right">Actions</th>
                   </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                   {state.invoices.map(inv => {
                      const project = state.projects.find(p => p.id === inv.projectId);
                      return (
                          <tr key={inv.id} className="hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors group">
                              <td className="px-6 py-4 font-mono text-xs text-slate-500">{inv.id}</td>
                              <td className="px-6 py-4 font-medium text-slate-900 dark:text-slate-200">{inv.supplier}</td>
                              <td className="px-6 py-4">
                                  {project ? (
                                      <span className="inline-flex items-center px-2 py-0.5 rounded text-xs font-medium bg-indigo-50 text-indigo-700 dark:bg-indigo-900/30 dark:text-indigo-400">
                                          {project.name.substring(0, 20)}...
                                      </span>
                                  ) : (
                                      <span className="text-slate-400 text-xs italic">General / Ops</span>
                                  )}
                              </td>
                              <td className="px-6 py-4 text-slate-600 dark:text-slate-400 text-xs">{inv.date}</td>
                              <td className="px-6 py-4">
                                  <span className={`px-2 py-0.5 rounded text-xs border ${
                                      inv.status === 'Paid' ? 'bg-green-50 text-green-700 border-green-200 dark:bg-green-900/30 dark:text-green-400 dark:border-green-800' : 
                                      inv.status === 'Overdue' ? 'bg-red-50 text-red-700 border-red-200 dark:bg-red-900/30 dark:text-red-400 dark:border-red-800' : 
                                      'bg-amber-50 text-amber-700 border-amber-200 dark:bg-amber-900/30 dark:text-amber-400 dark:border-amber-800'
                                  }`}>
                                      {inv.status}
                                  </span>
                              </td>
                              <td className="px-6 py-4 text-right font-mono text-slate-700 dark:text-slate-300">
                                  R{inv.amount.toLocaleString()}
                              </td>
                              <td className="px-6 py-4 text-right">
                                  <div className="flex justify-end gap-2">
                                      {inv.status !== 'Paid' && (
                                          <button onClick={() => handlePay(inv.id)} className="text-green-600 hover:underline text-xs">Pay</button>
                                      )}
                                      <button onClick={() => handleEdit(inv)} className="text-indigo-600 hover:underline text-xs">Edit</button>
                                      <button onClick={() => handleDelete(inv.id)} className="text-red-600 hover:underline text-xs">Del</button>
                                  </div>
                              </td>
                          </tr>
                      );
                   })}
                </tbody>
             </table>
           </div>
      </div>

      <InvoiceModal 
         isOpen={isModalOpen}
         onClose={() => setIsModalOpen(false)}
         onSave={handleSave}
         initialData={editingInvoice}
         projects={state.projects}
         suppliers={state.suppliers}
      />
    </div>
  );
};
