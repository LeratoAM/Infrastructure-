
import React, { useEffect, useRef, useState } from 'react';
import { useGlobalContext } from '../context/GlobalContext';
import { Parcel, District, RiskLevel } from '../types';

declare global {
  interface Window {
    L: any;
  }
}

// --- Components ---

interface DistrictModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSave: (district: District) => void;
  initialData: District | null;
}

const DistrictModal: React.FC<DistrictModalProps> = ({ isOpen, onClose, onSave, initialData }) => {
  const [formData, setFormData] = useState<Partial<District>>({
    name: '',
    description: '',
    budget: 0,
    riskLevel: RiskLevel.LOW,
    jobsConstruction: 0,
    jobsPermanent: 0
  });

  useEffect(() => {
    if (initialData) {
      setFormData(initialData);
    } else {
      setFormData({
        name: '',
        description: '',
        budget: 0,
        riskLevel: RiskLevel.LOW,
        jobsConstruction: 0,
        jobsPermanent: 0
      });
    }
  }, [initialData, isOpen]);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.description) return;
    
    onSave({
      id: initialData?.id || `D-${Date.now()}`,
      ...formData as District
    });
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 backdrop-blur-sm p-4 animate-in fade-in duration-200">
      <div className="bg-white dark:bg-slate-900 rounded-xl shadow-2xl w-full max-w-lg overflow-hidden border border-slate-200 dark:border-slate-800">
        <div className="px-6 py-4 border-b border-slate-100 dark:border-slate-800 flex justify-between items-center bg-slate-50 dark:bg-slate-800/50">
          <h3 className="font-bold text-slate-800 dark:text-white">{initialData ? 'Edit Project' : 'New Planned Development'}</h3>
          <button onClick={onClose} className="text-slate-400 hover:text-slate-600 dark:hover:text-slate-200">
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" /></svg>
          </button>
        </div>
        
        <form onSubmit={handleSubmit} className="p-6 space-y-4">
          <div>
            <label className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1">Project Name</label>
            <input 
              type="text" 
              required
              className="w-full text-sm border-slate-300 dark:border-slate-700 dark:bg-slate-800 dark:text-white rounded-md shadow-sm focus:border-indigo-500 py-2 px-3 border"
              placeholder="e.g. Innovation Hub District"
              value={formData.name}
              onChange={e => setFormData({...formData, name: e.target.value})}
            />
          </div>
          <div>
            <label className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1">Description</label>
            <textarea 
              required
              rows={3}
              className="w-full text-sm border-slate-300 dark:border-slate-700 dark:bg-slate-800 dark:text-white rounded-md shadow-sm focus:border-indigo-500 py-2 px-3 border"
              value={formData.description}
              onChange={e => setFormData({...formData, description: e.target.value})}
            />
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1">Budget (ZAR Billion)</label>
              <input 
                type="number" step="0.1" min="0"
                className="w-full text-sm border-slate-300 dark:border-slate-700 dark:bg-slate-800 dark:text-white rounded-md shadow-sm focus:border-indigo-500 py-2 px-3 border"
                value={formData.budget}
                onChange={e => setFormData({...formData, budget: parseFloat(e.target.value)})}
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1">Risk Level</label>
              <select 
                className="w-full text-sm border-slate-300 dark:border-slate-700 dark:bg-slate-800 dark:text-white rounded-md shadow-sm focus:border-indigo-500 py-2 px-3 border"
                value={formData.riskLevel}
                onChange={e => setFormData({...formData, riskLevel: e.target.value as RiskLevel})}
              >
                {Object.values(RiskLevel).map(level => (
                  <option key={level} value={level}>{level}</option>
                ))}
              </select>
            </div>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1">Construction Jobs</label>
              <input 
                type="number" min="0"
                className="w-full text-sm border-slate-300 dark:border-slate-700 dark:bg-slate-800 dark:text-white rounded-md shadow-sm focus:border-indigo-500 py-2 px-3 border"
                value={formData.jobsConstruction}
                onChange={e => setFormData({...formData, jobsConstruction: parseInt(e.target.value)})}
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1">Permanent Jobs</label>
              <input 
                type="number" min="0"
                className="w-full text-sm border-slate-300 dark:border-slate-700 dark:bg-slate-800 dark:text-white rounded-md shadow-sm focus:border-indigo-500 py-2 px-3 border"
                value={formData.jobsPermanent}
                onChange={e => setFormData({...formData, jobsPermanent: parseInt(e.target.value)})}
              />
            </div>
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

interface MasterPlanRegisterProps {
  districts: District[];
  onEdit: (district: District) => void;
  parcels: Parcel[];
}

const MasterPlanRegister: React.FC<MasterPlanRegisterProps> = ({ districts, onEdit, parcels }) => {
  return (
    <div className="p-6 bg-slate-50 dark:bg-slate-900 border-t border-slate-200 dark:border-slate-800">
        <h3 className="font-bold text-slate-800 dark:text-slate-100 mb-6 flex items-center gap-2 text-lg">
            <svg className="w-5 h-5 text-indigo-600 dark:text-indigo-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 17v-2m3 2v-4m3 4v-6m2 10H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" /></svg>
            Detailed Development Register
        </h3>
        
        {/* District Table */}
        <div className="bg-white dark:bg-slate-900 rounded-lg border border-slate-200 dark:border-slate-800 shadow-sm overflow-hidden mb-8">
            <div className="px-6 py-4 border-b border-slate-100 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-800/50 flex justify-between items-center">
                <div>
                    <h4 className="text-sm font-bold text-slate-800 dark:text-slate-100">District Capital & Impact Schedule</h4>
                </div>
            </div>
            <div className="overflow-x-auto">
                <table className="w-full text-sm text-left">
                    <thead className="text-xs text-slate-500 dark:text-slate-400 uppercase bg-slate-50 dark:bg-slate-800">
                        <tr>
                            <th className="px-6 py-3">District Name</th>
                            <th className="px-6 py-3">Budget</th>
                            <th className="px-6 py-3">Jobs (Const/Perm)</th>
                            <th className="px-6 py-3">Risk</th>
                            <th className="px-6 py-3 text-right">Actions</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                        {districts.map(d => (
                            <tr key={d.id} className="hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-colors group">
                                <td className="px-6 py-4 font-bold text-slate-800 dark:text-slate-100">{d.name}</td>
                                <td className="px-6 py-4 font-mono text-indigo-700 dark:text-indigo-400 font-medium">R{d.budget}B</td>
                                <td className="px-6 py-4">
                                    <div className="flex items-center gap-2">
                                        <span className="text-slate-900 dark:text-slate-200 font-medium">{d.jobsConstruction.toLocaleString()}</span>
                                        <span className="text-slate-300 dark:text-slate-600">|</span>
                                        <span className="text-emerald-600 dark:text-emerald-400 font-medium">{d.jobsPermanent.toLocaleString()}</span>
                                    </div>
                                </td>
                                <td className="px-6 py-4">
                                    <span className={`px-2.5 py-1 rounded-full text-xs font-medium border ${
                                        d.riskLevel === 'Critical' ? 'bg-red-50 text-red-700 border-red-200 dark:bg-red-900/30 dark:text-red-400 dark:border-red-900' :
                                        d.riskLevel === 'High' ? 'bg-orange-50 text-orange-700 border-orange-200 dark:bg-orange-900/30 dark:text-orange-400 dark:border-orange-900' :
                                        d.riskLevel === 'Medium' ? 'bg-yellow-50 text-yellow-700 border-yellow-200 dark:bg-yellow-900/30 dark:text-yellow-400 dark:border-yellow-900' :
                                        'bg-green-50 text-green-700 border-green-200 dark:bg-green-900/30 dark:text-green-400 dark:border-green-900'
                                    }`}>{d.riskLevel}</span>
                                </td>
                                <td className="px-6 py-4 text-right">
                                    <button 
                                      onClick={() => onEdit(d)}
                                      className="text-slate-400 hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors opacity-0 group-hover:opacity-100"
                                    >
                                      Edit
                                    </button>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>

        {/* Parcel Table */}
        <div className="bg-white dark:bg-slate-900 rounded-lg border border-slate-200 dark:border-slate-800 shadow-sm overflow-hidden">
             <div className="px-6 py-4 border-b border-slate-100 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-800/50">
                <h4 className="text-sm font-bold text-slate-800 dark:text-slate-100">Land Parcel Status</h4>
            </div>
            <div className="overflow-x-auto">
                <table className="w-full text-sm text-left">
                    <thead className="text-xs text-slate-500 dark:text-slate-400 uppercase bg-slate-50 dark:bg-slate-800">
                        <tr>
                            <th className="px-6 py-3">Name</th>
                            <th className="px-6 py-3">Owner</th>
                            <th className="px-6 py-3">Status</th>
                            <th className="px-6 py-3">FPIC</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                        {parcels.map(p => (
                            <tr key={p.id} className="hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-colors">
                                <td className="px-6 py-4 font-medium text-slate-900 dark:text-slate-100">{p.name}</td>
                                <td className="px-6 py-4 text-slate-600 dark:text-slate-400">{p.owner}</td>
                                <td className="px-6 py-4">
                                     <span className={`px-2.5 py-1 rounded text-xs font-medium ${
                                        p.status === 'Acquired' ? 'bg-emerald-100 text-emerald-800 dark:bg-emerald-900/30 dark:text-emerald-400' :
                                        p.status === 'Negotiation' ? 'bg-amber-100 text-amber-800 dark:bg-amber-900/30 dark:text-amber-400' :
                                        'bg-slate-100 text-slate-600 dark:bg-slate-800 dark:text-slate-400'
                                     }`}>{p.status}</span>
                                </td>
                                <td className="px-6 py-4">
                                    <div className="flex items-center gap-2">
                                        <div className={`w-2 h-2 rounded-full ${
                                            p.fpicStatus === 'Consented' ? 'bg-green-500' :
                                            p.fpicStatus === 'Withdrawn' ? 'bg-red-500' : 
                                            p.fpicStatus === 'In Progress' ? 'bg-amber-400' : 'bg-slate-300'
                                        }`}></div>
                                        <span className="text-slate-600 dark:text-slate-400">{p.fpicStatus}</span>
                                    </div>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    </div>
  )
}

// --- Main InteractiveMap Component ---

export const InteractiveMap: React.FC = () => {
  const { state } = useGlobalContext();
  const mapContainerRef = useRef<HTMLDivElement>(null);
  const mapInstanceRef = useRef<any>(null);
  const layerGroupRef = useRef<any>(null);
  const [selectedParcel, setSelectedParcel] = useState<Parcel | null>(null);
  const [localDistricts, setLocalDistricts] = useState<District[]>(state.districts);
  
  // Modal State
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingDistrict, setEditingDistrict] = useState<District | null>(null);

  const handleAddNew = () => {
    setEditingDistrict(null);
    setIsModalOpen(true);
  };

  const handleEdit = (district: District) => {
    setEditingDistrict(district);
    setIsModalOpen(true);
  };

  const handleSaveDistrict = (district: District) => {
    if (editingDistrict) {
      setLocalDistricts(prev => prev.map(d => d.id === district.id ? district : d));
    } else {
      setLocalDistricts(prev => [...prev, district]);
    }
    setIsModalOpen(false);
  };

  // 1. Initialize Map
  useEffect(() => {
    // Basic check for Leaflet presence
    if (!window.L) return;

    // Prevent double initialization
    if (mapContainerRef.current && !mapInstanceRef.current) {
      const L = window.L;
      
      const map = L.map(mapContainerRef.current, {
        zoomControl: false,
        attributionControl: false
      }).setView([-31.08, 30.15], 12);
      
      mapInstanceRef.current = map;

      L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
        maxZoom: 19,
        attribution: '© OpenStreetMap contributors'
      }).addTo(map);

      L.control.zoom({ position: 'bottomright' }).addTo(map);

      // Layer Group for Polygons
      const layerGroup = L.layerGroup().addTo(map);
      layerGroupRef.current = layerGroup;

      // Use ResizeObserver to ensure map fits container perfectly
      const resizeObserver = new ResizeObserver(() => {
        if (map) map.invalidateSize();
      });
      resizeObserver.observe(mapContainerRef.current);

      // Cleanup
      return () => {
        resizeObserver.disconnect();
        map.remove();
        mapInstanceRef.current = null;
      };
    }
  }, []);

  // 2. Handle Parcel Updates (Polygons)
  useEffect(() => {
    if (mapInstanceRef.current && layerGroupRef.current && window.L) {
      const L = window.L;
      const layerGroup = layerGroupRef.current;

      layerGroup.clearLayers();

      state.parcels.forEach((parcel: Parcel) => {
        if (parcel.geoCoordinates) {
          let color = '#94a3b8';
          if (parcel.status === 'Acquired') color = '#10b981';
          if (parcel.status === 'Negotiation') color = '#f59e0b';
          if (parcel.status === 'Surveying') color = '#3b82f6';
          if (parcel.status === 'Planned') color = '#64748b';

          const polygon = L.polygon(parcel.geoCoordinates, {
            color: color,
            fillColor: color,
            fillOpacity: 0.5,
            weight: 2
          });

          polygon.on('click', () => {
             setSelectedParcel(parcel);
          });
          
          polygon.bindTooltip(parcel.name, {
             permanent: false,
             direction: 'center',
             className: 'bg-white px-2 py-1 rounded shadow text-xs font-bold dark:bg-slate-800 dark:text-white border border-slate-200 dark:border-slate-700'
          });

          polygon.addTo(layerGroup);
        }
      });
    }
  }, [state.parcels]);

  const getRiskBadge = (level: RiskLevel) => {
    switch (level) {
      case RiskLevel.CRITICAL: return 'bg-red-100 text-red-700 border-red-200 dark:bg-red-900/30 dark:text-red-400 dark:border-red-900';
      case RiskLevel.HIGH: return 'bg-orange-100 text-orange-700 border-orange-200 dark:bg-orange-900/30 dark:text-orange-400 dark:border-orange-900';
      default: return 'bg-slate-100 text-slate-600 dark:bg-slate-800 dark:text-slate-400';
    }
  };

  return (
    <div className="flex flex-col bg-white dark:bg-slate-900 rounded-xl shadow-sm border border-slate-200 dark:border-slate-800 overflow-hidden h-full transition-colors">
      <div className="flex-1 overflow-y-auto">
        <div className="p-4 border-b border-slate-100 dark:border-slate-800 flex justify-between items-center bg-slate-50 dark:bg-slate-900 sticky top-0 z-30 shadow-sm backdrop-blur-sm bg-slate-50/90 dark:bg-slate-900/90">
            <div>
            <h3 className="font-semibold text-slate-800 dark:text-slate-100">GIS Master Plan</h3>
            <p className="text-xs text-slate-500 dark:text-slate-400">Live Eastern Cape Data</p>
            </div>
            <div className="flex gap-2">
              <span className="flex items-center text-xs gap-1 dark:text-slate-300"><span className="w-2 h-2 rounded-full bg-emerald-500"></span> Acquired</span>
              <span className="flex items-center text-xs gap-1 dark:text-slate-300"><span className="w-2 h-2 rounded-full bg-amber-500"></span> Neg.</span>
            </div>
        </div>
        
        {/* Map Wrapper with fixed height */}
        <div className="flex flex-col lg:flex-row relative h-[500px] border-b border-slate-200 dark:border-slate-800">
            <div className="flex-1 relative bg-slate-100 dark:bg-slate-900 z-0">
               {/* Container with style override to ensure it has dimension even if absolute fails */}
               <div ref={mapContainerRef} className="absolute inset-0" style={{ minHeight: '100%', width: '100%' }} />

                {selectedParcel && (
                    <div className="absolute bottom-4 left-4 right-4 md:right-auto md:w-80 bg-white/95 dark:bg-slate-800/95 backdrop-blur-md p-4 rounded-lg shadow-2xl border border-slate-200 dark:border-slate-700 z-[1000] animate-in fade-in slide-in-from-bottom-4 duration-300">
                    <div className="flex justify-between items-start mb-2">
                        <h4 className="font-bold text-slate-800 dark:text-white">{selectedParcel.name}</h4>
                        <button onClick={() => setSelectedParcel(null)} className="text-slate-400 hover:text-slate-600 dark:hover:text-slate-200">
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" /></svg>
                        </button>
                    </div>
                    <div className="space-y-2 text-sm">
                        <div className="flex justify-between">
                        <span className="text-slate-500 dark:text-slate-400">Status</span>
                        <span className="text-slate-800 dark:text-slate-200 font-medium">{selectedParcel.status}</span>
                        </div>
                        <div className="flex justify-between">
                        <span className="text-slate-500 dark:text-slate-400">Owner</span>
                        <span className="text-slate-700 dark:text-slate-200 font-medium">{selectedParcel.owner}</span>
                        </div>
                    </div>
                    </div>
                )}
            </div>

            <div className="hidden lg:flex flex-col w-80 bg-white dark:bg-slate-900 border-l border-slate-200 dark:border-slate-800 z-10 shadow-xl">
               <div className="p-4 border-b border-slate-100 dark:border-slate-800 bg-slate-50 dark:bg-slate-900 flex justify-between items-center">
                  <h4 className="font-bold text-slate-800 dark:text-slate-100 text-sm">Active Projects</h4>
                  <button onClick={handleAddNew} className="text-indigo-600 text-xs hover:underline">Add New</button>
               </div>
               <div className="overflow-y-auto flex-1 p-2">
                  {localDistricts.map((district) => (
                    <div key={district.id} onClick={() => handleEdit(district)} className="p-3 mb-2 rounded border border-slate-100 dark:border-slate-800 hover:bg-slate-50 dark:hover:bg-slate-800/50 cursor-pointer transition-colors">
                        <div className="flex justify-between items-center mb-1">
                            <span className="font-bold text-xs text-slate-800 dark:text-slate-200">{district.name}</span>
                            <span className={`w-2 h-2 rounded-full ${district.riskLevel === 'Critical' ? 'bg-red-500' : 'bg-green-500'}`}></span>
                        </div>
                        <p className="text-[10px] text-slate-500 dark:text-slate-400 line-clamp-1">{district.description}</p>
                    </div>
                  ))}
               </div>
            </div>
        </div>

        <MasterPlanRegister districts={localDistricts} onEdit={handleEdit} parcels={state.parcels} />
      </div>

      <DistrictModal 
        isOpen={isModalOpen} 
        onClose={() => setIsModalOpen(false)} 
        onSave={handleSaveDistrict}
        initialData={editingDistrict}
      />
    </div>
  );
};
