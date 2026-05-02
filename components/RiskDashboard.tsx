
import React, { useState, useEffect } from 'react';
import { useGlobalContext } from '../context/GlobalContext';
import { RiskLevel, Risk } from '../types';
import { ScatterChart, Scatter, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell, ZAxis } from 'recharts';
import { generateRiskSuggestions } from '../services/geminiService';

// --- Risk Modal Component ---

interface RiskModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSave: (risk: Risk) => void;
  initialData: Risk | null;
}

const RiskModal: React.FC<RiskModalProps> = ({ isOpen, onClose, onSave, initialData }) => {
  const [formData, setFormData] = useState<Partial<Risk>>({
    title: '',
    description: '',
    owner: '',
    likelihood: 3,
    impact: 3,
    mitigation: '',
    status: 'Open',
    level: RiskLevel.MEDIUM
  });

  useEffect(() => {
    if (initialData) {
      setFormData(initialData);
    } else {
      setFormData({
        title: '',
        description: '',
        owner: '',
        likelihood: 3,
        impact: 3,
        mitigation: '',
        status: 'Open',
        level: RiskLevel.MEDIUM
      });
    }
  }, [initialData, isOpen]);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.title) return;

    // Calculate score and level
    const likelihood = formData.likelihood || 1;
    const impact = formData.impact || 1;
    const score = likelihood * impact;
    
    let level = RiskLevel.LOW;
    if (score >= 20) level = RiskLevel.CRITICAL;
    else if (score >= 15) level = RiskLevel.HIGH;
    else if (score >= 8) level = RiskLevel.MEDIUM;

    onSave({
      id: initialData?.id || `R-${Date.now()}`,
      ...formData as Risk,
      score,
      level
    });
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 backdrop-blur-sm p-4 animate-in fade-in duration-200">
      <div className="bg-white dark:bg-slate-900 rounded-xl shadow-2xl w-full max-w-lg overflow-hidden border border-slate-200 dark:border-slate-800">
        <div className="px-6 py-4 border-b border-slate-100 dark:border-slate-800 flex justify-between items-center bg-slate-50 dark:bg-slate-800/50">
          <h3 className="font-bold text-slate-800 dark:text-white">{initialData ? 'Edit Risk' : 'Log New Risk'}</h3>
          <button onClick={onClose} className="text-slate-400 hover:text-slate-600 dark:hover:text-slate-200">
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" /></svg>
          </button>
        </div>
        
        <form onSubmit={handleSubmit} className="p-6 space-y-4">
          <div>
            <label className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1">Risk Title</label>
            <input 
              type="text" 
              required
              className="w-full text-sm border-slate-300 dark:border-slate-700 dark:bg-slate-800 dark:text-white rounded-md shadow-sm focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 py-2 px-3 border"
              placeholder="e.g. Community unrest..."
              value={formData.title}
              onChange={e => setFormData({...formData, title: e.target.value})}
            />
          </div>

          <div>
            <label className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1">Description</label>
            <textarea 
              rows={2}
              className="w-full text-sm border-slate-300 dark:border-slate-700 dark:bg-slate-800 dark:text-white rounded-md shadow-sm focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 py-2 px-3 border"
              value={formData.description}
              onChange={e => setFormData({...formData, description: e.target.value})}
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
             <div>
               <label className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1">Likelihood (1-5)</label>
               <input 
                  type="number" min="1" max="5"
                  className="w-full text-sm border-slate-300 dark:border-slate-700 dark:bg-slate-800 dark:text-white rounded-md shadow-sm focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 py-2 px-3 border"
                  value={formData.likelihood}
                  onChange={e => setFormData({...formData, likelihood: parseInt(e.target.value)})}
               />
             </div>
             <div>
               <label className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1">Impact (1-5)</label>
               <input 
                  type="number" min="1" max="5"
                  className="w-full text-sm border-slate-300 dark:border-slate-700 dark:bg-slate-800 dark:text-white rounded-md shadow-sm focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 py-2 px-3 border"
                  value={formData.impact}
                  onChange={e => setFormData({...formData, impact: parseInt(e.target.value)})}
               />
             </div>
          </div>

          <div>
            <label className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1">Owner</label>
            <input 
              type="text" 
              className="w-full text-sm border-slate-300 dark:border-slate-700 dark:bg-slate-800 dark:text-white rounded-md shadow-sm focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 py-2 px-3 border"
              value={formData.owner}
              onChange={e => setFormData({...formData, owner: e.target.value})}
            />
          </div>

          <div>
            <label className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1">Mitigation Strategy</label>
            <textarea 
              rows={2}
              className="w-full text-sm border-slate-300 dark:border-slate-700 dark:bg-slate-800 dark:text-white rounded-md shadow-sm focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 py-2 px-3 border"
              placeholder="Action plan to reduce risk..."
              value={formData.mitigation}
              onChange={e => setFormData({...formData, mitigation: e.target.value})}
            />
          </div>

          <div className="pt-4 flex justify-end gap-3">
            <button type="button" onClick={onClose} className="px-4 py-2 text-sm font-medium text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800 border border-slate-300 dark:border-slate-700 rounded-lg">Cancel</button>
            <button type="submit" className="px-4 py-2 text-sm font-medium text-white bg-indigo-600 hover:bg-indigo-700 rounded-lg shadow-sm">Save Risk</button>
          </div>
        </form>
      </div>
    </div>
  );
};

interface AiRiskModalProps {
  isOpen: boolean;
  onClose: () => void;
  onAccept: (risk: Partial<Risk>) => void;
  currentRisks: Risk[];
}

const AiRiskModal: React.FC<AiRiskModalProps> = ({ isOpen, onClose, onAccept, currentRisks }) => {
  const [suggestions, setSuggestions] = useState<Partial<Risk>[]>([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (isOpen) {
      loadSuggestions();
    }
  }, [isOpen]);

  const loadSuggestions = async () => {
    setLoading(true);
    const context = currentRisks.map(r => `${r.title} (Level: ${r.level})`).join(', ');
    const results = await generateRiskSuggestions(context);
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
             <h3 className="font-bold text-indigo-900 dark:text-indigo-100">AI Risk Radar</h3>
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
               <p>Scanning strategic context for blind spots...</p>
             </div>
           ) : (
             <div className="space-y-4">
                <p className="text-sm text-slate-500 dark:text-slate-400 mb-2">The AI has identified potential risks not currently in your register:</p>
                {suggestions.map((s, idx) => (
                  <div key={idx} className="border border-indigo-100 dark:border-indigo-900/50 rounded-lg p-4 bg-indigo-50/50 dark:bg-indigo-900/10 hover:border-indigo-200 transition-all">
                     <div className="flex justify-between items-start mb-2">
                        <div>
                           <h4 className="font-bold text-indigo-900 dark:text-indigo-200 text-sm">{s.title}</h4>
                           <div className="flex gap-2 mt-1">
                              <span className="text-[10px] bg-white dark:bg-slate-800 px-2 py-0.5 rounded border border-indigo-100 dark:border-indigo-800 text-indigo-600 dark:text-indigo-400">L:{s.likelihood} I:{s.impact}</span>
                           </div>
                        </div>
                        <button 
                          onClick={() => onAccept(s)}
                          className="text-xs bg-indigo-600 hover:bg-indigo-700 text-white px-3 py-1.5 rounded shadow-sm transition-colors"
                        >
                          Log Risk
                        </button>
                     </div>
                     <p className="text-xs text-slate-600 dark:text-slate-400 mb-2">{s.description}</p>
                     <div className="text-xs bg-white dark:bg-slate-900 p-2 rounded border border-indigo-100 dark:border-indigo-900 text-slate-600 dark:text-slate-400 italic">
                        Mitigation: {s.mitigation}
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

// --- Main View ---

export const RiskDashboard: React.FC = () => {
  const { state, dispatch } = useGlobalContext();
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isAiModalOpen, setIsAiModalOpen] = useState(false);
  const [editingRisk, setEditingRisk] = useState<Risk | null>(null);

  const handleAdd = () => {
    setEditingRisk(null);
    setIsModalOpen(true);
  };

  const handleEdit = (risk: Risk) => {
    setEditingRisk(risk);
    setIsModalOpen(true);
  };

  const handleDelete = (id: string) => {
    if(window.confirm('Delete this risk?')) {
      dispatch({ type: 'DELETE_RISK', payload: id });
    }
  };

  const handleSave = (risk: Risk) => {
    if (editingRisk) {
      dispatch({ type: 'UPDATE_RISK', payload: risk });
    } else {
      dispatch({ type: 'ADD_RISK', payload: risk });
    }
    setIsModalOpen(false);
  };

  const handleAiAccept = (riskPart: Partial<Risk>) => {
    const likelihood = riskPart.likelihood || 3;
    const impact = riskPart.impact || 3;
    const score = likelihood * impact;
    
    let level = RiskLevel.LOW;
    if (score >= 20) level = RiskLevel.CRITICAL;
    else if (score >= 15) level = RiskLevel.HIGH;
    else if (score >= 8) level = RiskLevel.MEDIUM;

    const newRisk: Risk = {
      id: `R-AI-${Date.now()}`,
      title: riskPart.title || 'AI Identified Risk',
      description: riskPart.description || '',
      owner: riskPart.owner || 'Risk Manager',
      likelihood,
      impact,
      score,
      level,
      mitigation: riskPart.mitigation || '',
      status: 'Open'
    };
    dispatch({ type: 'ADD_RISK', payload: newRisk });
    setIsAiModalOpen(false);
  };

  // Prepare chart data
  const chartData = state.risks.map(r => ({
    x: r.impact,
    y: r.likelihood,
    z: r.score, // size
    name: r.title,
    level: r.level
  }));

  const getColor = (level: RiskLevel) => {
    switch (level) {
      case RiskLevel.CRITICAL: return '#ef4444'; // red-500
      case RiskLevel.HIGH: return '#f97316'; // orange-500
      case RiskLevel.MEDIUM: return '#eab308'; // yellow-500
      default: return '#22c55e'; // green-500
    }
  };

  return (
    <div className="space-y-6 animate-in fade-in duration-500">
      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-2xl font-bold text-slate-800 dark:text-white">Risk Register</h2>
          <p className="text-slate-500 dark:text-slate-400 text-sm mt-1">Live assessment of strategic and operational threats</p>
        </div>
        <div className="flex gap-2">
          <button 
            onClick={() => setIsAiModalOpen(true)}
            className="bg-indigo-50 border border-indigo-200 text-indigo-700 dark:bg-indigo-900/30 dark:border-indigo-800 dark:text-indigo-400 px-4 py-2 rounded-lg text-sm font-medium shadow-sm transition-colors flex items-center gap-2 hover:bg-indigo-100 dark:hover:bg-indigo-900/50"
          >
            <span>✨</span> AI Risk Scan
          </button>
          <button 
            onClick={handleAdd}
            className="bg-red-600 hover:bg-red-700 text-white px-4 py-2 rounded-lg text-sm font-medium shadow-sm transition-colors flex items-center gap-2"
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" /></svg>
            Log New Risk
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Matrix Chart */}
        <div className="bg-white dark:bg-slate-900 p-6 rounded-xl border border-slate-200 dark:border-slate-800 shadow-sm transition-colors">
          <h3 className="font-bold text-slate-800 dark:text-slate-100 mb-4">Risk Matrix (Impact vs Likelihood)</h3>
          <div className="h-80 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <ScatterChart margin={{ top: 20, right: 20, bottom: 20, left: 20 }}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis type="number" dataKey="x" name="Impact" unit="" domain={[0, 6]} tickCount={6} label={{ value: 'Impact', position: 'bottom', offset: 0, fontSize: 12 }} />
                <YAxis type="number" dataKey="y" name="Likelihood" unit="" domain={[0, 6]} tickCount={6} label={{ value: 'Likelihood', angle: -90, position: 'insideLeft', fontSize: 12 }} />
                <ZAxis type="number" dataKey="z" range={[100, 500]} name="Score" />
                <Tooltip cursor={{ strokeDasharray: '3 3' }} contentStyle={{ backgroundColor: '#1e293b', border: 'none', borderRadius: '8px', color: 'white', fontSize: '12px' }} />
                <Scatter name="Risks" data={chartData} fill="#8884d8">
                  {chartData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={getColor(entry.level)} />
                  ))}
                </Scatter>
              </ScatterChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Top Risks List */}
        <div className="bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-800 shadow-sm overflow-hidden flex flex-col transition-colors">
           <div className="p-4 border-b border-slate-100 dark:border-slate-800 bg-red-50 dark:bg-red-900/10">
              <h3 className="font-bold text-red-800 dark:text-red-400">Critical & High Priority Items</h3>
           </div>
           <div className="overflow-y-auto flex-1 p-0">
             <table className="w-full text-sm text-left">
               <thead className="text-xs text-slate-500 dark:text-slate-400 uppercase bg-slate-50 dark:bg-slate-800">
                 <tr>
                   <th className="px-4 py-3">Risk Title</th>
                   <th className="px-4 py-3">Score</th>
                   <th className="px-4 py-3">Owner</th>
                   <th className="px-4 py-3">Actions</th>
                 </tr>
               </thead>
               <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                 {state.risks.filter(r => r.score >= 15).map(risk => (
                   <tr key={risk.id} className="hover:bg-slate-50 dark:hover:bg-slate-800/50">
                     <td className="px-4 py-3">
                       <div className="font-bold text-slate-800 dark:text-slate-200">{risk.title}</div>
                       <div className="text-xs text-slate-500 dark:text-slate-400 truncate max-w-[200px]">{risk.mitigation}</div>
                     </td>
                     <td className="px-4 py-3">
                       <span className={`font-bold ${risk.level === RiskLevel.CRITICAL ? 'text-red-600' : 'text-orange-500'}`}>
                         {risk.score}
                       </span>
                     </td>
                     <td className="px-4 py-3 text-slate-600 dark:text-slate-400 text-xs">{risk.owner}</td>
                     <td className="px-4 py-3">
                       <button onClick={() => handleEdit(risk)} className="text-indigo-600 hover:text-indigo-800 text-xs font-medium">Edit</button>
                     </td>
                   </tr>
                 ))}
               </tbody>
             </table>
           </div>
        </div>
      </div>

      {/* Full Table */}
      <div className="bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-800 shadow-sm overflow-hidden transition-colors">
        <div className="px-6 py-4 border-b border-slate-100 dark:border-slate-800">
          <h3 className="font-bold text-slate-800 dark:text-slate-100">All Risks</h3>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-sm text-left">
            <thead className="text-xs text-slate-500 dark:text-slate-400 uppercase bg-slate-50 dark:bg-slate-800">
              <tr>
                <th className="px-6 py-3">ID</th>
                <th className="px-6 py-3">Title & Description</th>
                <th className="px-6 py-3">Owner</th>
                <th className="px-6 py-3">L / I / Score</th>
                <th className="px-6 py-3">Level</th>
                <th className="px-6 py-3">Mitigation</th>
                <th className="px-6 py-3 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
              {state.risks.map(risk => (
                <tr key={risk.id} className="hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-colors">
                  <td className="px-6 py-4 font-mono text-xs text-slate-400">{risk.id}</td>
                  <td className="px-6 py-4">
                    <div className="font-medium text-slate-900 dark:text-slate-100">{risk.title}</div>
                    <div className="text-xs text-slate-500 dark:text-slate-400 max-w-xs truncate">{risk.description}</div>
                  </td>
                  <td className="px-6 py-4 text-slate-600 dark:text-slate-300">{risk.owner}</td>
                  <td className="px-6 py-4 font-mono text-xs text-slate-600 dark:text-slate-400">
                    {risk.likelihood} / {risk.impact} / <span className="font-bold">{risk.score}</span>
                  </td>
                  <td className="px-6 py-4">
                    <span className={`px-2 py-1 rounded text-xs font-bold border ${
                      risk.level === RiskLevel.CRITICAL ? 'bg-red-100 text-red-700 border-red-200 dark:bg-red-900/30 dark:text-red-400 dark:border-red-800' :
                      risk.level === RiskLevel.HIGH ? 'bg-orange-100 text-orange-700 border-orange-200 dark:bg-orange-900/30 dark:text-orange-400 dark:border-orange-800' :
                      risk.level === RiskLevel.MEDIUM ? 'bg-yellow-100 text-yellow-700 border-yellow-200 dark:bg-yellow-900/30 dark:text-yellow-400 dark:border-yellow-800' :
                      'bg-green-100 text-green-700 border-green-200 dark:bg-green-900/30 dark:text-green-400 dark:border-green-800'
                    }`}>
                      {risk.level}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-xs text-slate-500 dark:text-slate-400 italic max-w-xs truncate">{risk.mitigation}</td>
                  <td className="px-6 py-4 text-right">
                    <button onClick={() => handleEdit(risk)} className="text-indigo-600 hover:text-indigo-900 dark:text-indigo-400 dark:hover:text-indigo-200 mr-3">Edit</button>
                    <button onClick={() => handleDelete(risk.id)} className="text-red-600 hover:text-red-900 dark:text-red-400 dark:hover:text-red-200">Delete</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <RiskModal 
        isOpen={isModalOpen} 
        onClose={() => setIsModalOpen(false)} 
        onSave={handleSave} 
        initialData={editingRisk} 
      />
      <AiRiskModal 
        isOpen={isAiModalOpen} 
        onClose={() => setIsAiModalOpen(false)} 
        onAccept={handleAiAccept}
        currentRisks={state.risks}
      />
    </div>
  );
};
