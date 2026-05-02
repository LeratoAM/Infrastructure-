
import React, { useState } from 'react';
import { useGlobalContext } from '../context/GlobalContext';
import { UserRole } from '../types';

interface LandingPageProps {
  onLogin: (role: UserRole) => void;
}

export const LandingPage: React.FC<LandingPageProps> = ({ onLogin }) => {
  const { state, dispatch } = useGlobalContext();
  const [activeModal, setActiveModal] = useState<'supplier' | 'investor' | 'idea' | 'training' | 'tenders' | null>(null);
  
  // Stats for transparency
  const totalJobs = state.jobLogs.reduce((acc, l) => acc + l.count, 0) + 450; // Mock base
  const localSpend = (state.localSpend / 1000000).toFixed(1);
  const activeProjects = state.projects.filter(p => p.status === 'Active').length;

  // Form States
  const [supplierForm, setSupplierForm] = useState({ name: '', sector: '', owner: 'Local' });
  const [ideaForm, setIdeaForm] = useState({ title: '', desc: '', category: 'Community' });
  const [trainingForm, setTrainingForm] = useState({ name: '', phone: '', course: 'Basic Welding' });

  const handleSupplierSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    dispatch({
      type: 'ADD_SUPPLIER',
      payload: {
        id: `SUP-EXT-${Date.now()}`,
        name: supplierForm.name,
        sector: supplierForm.sector,
        tier: 3,
        owner: supplierForm.owner as any,
        status: 'Incubation', // Needs vetting
        spend: 0
      }
    });
    alert("Application Received! You are now in our Incubation Database pending review.");
    setActiveModal(null);
  };

  const handleIdeaSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    dispatch({
        type: 'ADD_PROJECT',
        payload: {
            id: `PRJ-EXT-${Date.now()}`,
            name: ideaForm.title,
            type: 'Tactical',
            category: ideaForm.category as any,
            lead: 'Community Proposal',
            budget: 0,
            startDate: new Date().toISOString().split('T')[0],
            endDate: '',
            progress: 0,
            status: 'Planning',
            criticalPath: false,
            description: ideaForm.desc
        }
    });
    alert("Idea Submitted! It has been added to the Project Planning pipeline.");
    setActiveModal(null);
  };

  const handleTrainingSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // In a real app, this would add a student record. For now, we simulate success.
    alert(`Application Received for ${trainingForm.name}! You have been added to the waiting list for ${trainingForm.course}. You will receive an SMS with interview details.`);
    setActiveModal(null);
  };

  const handleInvestorInquiry = () => {
      dispatch({
          type: 'ADD_MEETING',
          payload: {
              id: `LEAD-${Date.now()}`,
              title: 'Investor Inquiry - Land Parcel Data',
              date: new Date().toISOString(),
              location: 'Virtual',
              attendees: 1,
              outcome: 'Pending Outreach',
              cost: 0,
              category: 'Facilitation'
          }
      });
      alert("Request Sent. Our Investment Promotion team will contact you shortly.");
      setActiveModal(null);
  };

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 font-sans text-slate-900 dark:text-slate-100 transition-colors scroll-smooth">
      {/* Navigation */}
      <nav className="fixed w-full z-50 bg-white/90 dark:bg-slate-900/90 backdrop-blur-md border-b border-slate-200 dark:border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-16 items-center">
            <div className="flex items-center gap-2 cursor-pointer" onClick={() => window.scrollTo(0,0)}>
               <div className="w-8 h-8 rounded bg-indigo-600 flex items-center justify-center text-white font-bold">A</div>
               <span className="font-bold text-xl tracking-tight">Amadiba<span className="text-indigo-600">Nexus</span></span>
            </div>
            <div className="hidden md:flex gap-8 text-sm font-medium text-slate-600 dark:text-slate-300">
               <a href="#vision" className="hover:text-indigo-600 transition-colors">Vision</a>
               <a href="#invest" className="hover:text-indigo-600 transition-colors">Invest</a>
               <a href="#supply" className="hover:text-indigo-600 transition-colors">Supply Chain</a>
               <a href="#community" className="hover:text-indigo-600 transition-colors">Community</a>
            </div>
            <div>
               <button 
                 onClick={() => onLogin(UserRole.PROJECT_DIRECTOR)}
                 className="text-sm font-medium bg-slate-900 dark:bg-white text-white dark:text-slate-900 px-4 py-2 rounded-lg hover:opacity-90 transition-opacity shadow-sm"
               >
                 Staff Login
               </button>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <div className="relative pt-32 pb-20 lg:pt-48 lg:pb-32 overflow-hidden">
         <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
            <span className="inline-block py-1 px-3 rounded-full bg-indigo-50 dark:bg-indigo-900/30 text-indigo-600 dark:text-indigo-300 text-xs font-bold uppercase tracking-wider mb-6 border border-indigo-100 dark:border-indigo-800">
               Phase 0: Foundation
            </span>
            <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight mb-6 bg-clip-text text-transparent bg-gradient-to-r from-slate-900 to-slate-600 dark:from-white dark:to-slate-400">
               Co-Creating the <br/> Smart City of Tomorrow
            </h1>
            <p className="mt-4 max-w-2xl mx-auto text-xl text-slate-500 dark:text-slate-400">
               A transparent, community-led development platform connecting global capital with local ingenuity in the Eastern Cape.
            </p>
            
            {/* Live Stats Ticker */}
            <div className="mt-10 inline-flex flex-wrap justify-center gap-4 bg-white dark:bg-slate-900 p-2 rounded-2xl shadow-xl border border-slate-100 dark:border-slate-800">
               <div className="px-6 py-3 border-r border-slate-100 dark:border-slate-800 last:border-0">
                  <div className="text-xs text-slate-500 uppercase tracking-wider font-semibold">Local Spend</div>
                  <div className="text-2xl font-bold text-emerald-600">R{localSpend}M</div>
               </div>
               <div className="px-6 py-3 border-r border-slate-100 dark:border-slate-800 last:border-0">
                  <div className="text-xs text-slate-500 uppercase tracking-wider font-semibold">Jobs Created</div>
                  <div className="text-2xl font-bold text-indigo-600">{totalJobs}</div>
               </div>
               <div className="px-6 py-3">
                  <div className="text-xs text-slate-500 uppercase tracking-wider font-semibold">Active Projects</div>
                  <div className="text-2xl font-bold text-blue-600">{activeProjects}</div>
               </div>
            </div>
         </div>
         
         {/* Abstract Background Shapes */}
         <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full z-0 opacity-30 pointer-events-none">
            <div className="absolute top-20 left-10 w-72 h-72 bg-indigo-300 rounded-full mix-blend-multiply filter blur-3xl animate-blob"></div>
            <div className="absolute top-20 right-10 w-72 h-72 bg-purple-300 rounded-full mix-blend-multiply filter blur-3xl animate-blob animation-delay-2000"></div>
            <div className="absolute -bottom-8 left-1/2 w-72 h-72 bg-pink-300 rounded-full mix-blend-multiply filter blur-3xl animate-blob animation-delay-4000"></div>
         </div>
      </div>

      {/* --- VISION SECTION --- */}
      <section id="vision" className="py-24 bg-white dark:bg-slate-900 border-y border-slate-100 dark:border-slate-800">
         <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col lg:flex-row gap-16 items-center">
               <div className="flex-1">
                  <h2 className="text-3xl md:text-4xl font-bold text-slate-900 dark:text-white mb-6">
                     The "Smart Rural" Philosophy
                  </h2>
                  <p className="text-lg text-slate-600 dark:text-slate-300 mb-6 leading-relaxed">
                     Amadiba Smart City challenges the conventional urban sprawl model. We are building a high-tech, ecologically sensitive node that respects the Pondoland Centre of Endemism while unlocking global trade routes.
                  </p>
                  <ul className="space-y-4">
                     {[
                        { title: 'Ecological Balance', desc: 'Net-zero construction using reclaimed mining land.' },
                        { title: 'Social Ownership', desc: 'Community Trust holds 51% equity in key assets.' },
                        { title: 'Digital First', desc: '5G mesh networks enabling remote work and agri-tech.' }
                     ].map((item, i) => (
                        <li key={i} className="flex gap-4">
                           <div className="w-12 h-12 rounded-full bg-indigo-50 dark:bg-indigo-900/30 flex items-center justify-center text-indigo-600 flex-shrink-0">
                              <span className="font-bold">{i+1}</span>
                           </div>
                           <div>
                              <h4 className="font-bold text-slate-900 dark:text-white">{item.title}</h4>
                              <p className="text-sm text-slate-500 dark:text-slate-400">{item.desc}</p>
                           </div>
                        </li>
                     ))}
                  </ul>
               </div>
               <div className="flex-1 w-full">
                  <div className="grid grid-cols-2 gap-4">
                     <div className="space-y-4 mt-8">
                        <div className="h-40 bg-slate-100 dark:bg-slate-800 rounded-2xl flex items-center justify-center border border-slate-200 dark:border-slate-700">
                           <span className="text-4xl">🌱</span>
                        </div>
                        <div className="h-56 bg-slate-200 dark:bg-slate-700 rounded-2xl flex items-center justify-center border border-slate-300 dark:border-slate-600">
                           <span className="text-4xl">🏙️</span>
                        </div>
                     </div>
                     <div className="space-y-4">
                        <div className="h-56 bg-slate-200 dark:bg-slate-700 rounded-2xl flex items-center justify-center border border-slate-300 dark:border-slate-600">
                           <span className="text-4xl">📡</span>
                        </div>
                        <div className="h-40 bg-slate-100 dark:bg-slate-800 rounded-2xl flex items-center justify-center border border-slate-200 dark:border-slate-700">
                           <span className="text-4xl">🤝</span>
                        </div>
                     </div>
                  </div>
               </div>
            </div>
         </div>
      </section>

      {/* --- INVEST SECTION --- */}
      <section id="invest" className="py-24 bg-slate-900 text-white">
         <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center max-w-3xl mx-auto mb-16">
               <h2 className="text-3xl md:text-4xl font-bold mb-4">Investment Opportunities</h2>
               <p className="text-slate-400">
                  Secure your stake in South Africa's next major logistics and lifestyle hub. We are actively seeking partners for high-impact infrastructure projects.
               </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
               {/* Opportunity 1 */}
               <div className="bg-slate-800 rounded-xl p-8 border border-slate-700 hover:border-blue-500 transition-colors">
                  <div className="text-blue-400 mb-4 text-sm font-bold tracking-widest uppercase">Infrastructure</div>
                  <h3 className="text-2xl font-bold mb-2">Deepwater Port 5.0</h3>
                  <p className="text-slate-400 text-sm mb-6">
                     R27B Logistics Hub connecting the Eastern Cape to global trade routes. Automated container terminal.
                  </p>
                  <div className="flex justify-between items-center text-sm font-mono border-t border-slate-700 pt-4">
                     <span>IRR: 14.5%</span>
                     <span>Term: 25y</span>
                  </div>
               </div>

               {/* Opportunity 2 */}
               <div className="bg-slate-800 rounded-xl p-8 border border-slate-700 hover:border-emerald-500 transition-colors">
                  <div className="text-emerald-400 mb-4 text-sm font-bold tracking-widest uppercase">Energy</div>
                  <h3 className="text-2xl font-bold mb-2">Green Energy Park</h3>
                  <p className="text-slate-400 text-sm mb-6">
                     Solar & Wind farm powering the entire smart city grid with surplus sold to national utility.
                  </p>
                  <div className="flex justify-between items-center text-sm font-mono border-t border-slate-700 pt-4">
                     <span>IRR: 12.8%</span>
                     <span>Term: 15y</span>
                  </div>
               </div>

               {/* Opportunity 3 */}
               <div className="bg-slate-800 rounded-xl p-8 border border-slate-700 hover:border-amber-500 transition-colors">
                  <div className="text-amber-400 mb-4 text-sm font-bold tracking-widest uppercase">Tourism</div>
                  <h3 className="text-2xl font-bold mb-2">Eco-Resort Zone</h3>
                  <p className="text-slate-400 text-sm mb-6">
                     Luxury sustainable hospitality along the Wild Coast. Low impact, high value.
                  </p>
                  <div className="flex justify-between items-center text-sm font-mono border-t border-slate-700 pt-4">
                     <span>IRR: 18.2%</span>
                     <span>Term: 10y</span>
                  </div>
               </div>
            </div>

            <div className="bg-slate-800/50 rounded-2xl p-8 border border-slate-700 flex flex-col md:flex-row items-center justify-between gap-8">
               <div>
                  <h3 className="text-xl font-bold mb-1">Access the Data Room</h3>
                  <p className="text-slate-400 text-sm">Download Pre-Feasibility Reports, GIS Overlays, and Financial Models.</p>
               </div>
               <div className="flex gap-4">
                  <button onClick={() => setActiveModal('investor')} className="px-6 py-3 bg-blue-600 hover:bg-blue-500 text-white font-bold rounded-lg transition-colors">
                     Request Access
                  </button>
                  <button onClick={() => window.open('#', '_blank')} className="px-6 py-3 border border-slate-600 hover:bg-slate-800 text-white font-bold rounded-lg transition-colors">
                     Download Prospectus
                  </button>
               </div>
            </div>
         </div>
      </section>

      {/* --- SUPPLY CHAIN SECTION --- */}
      <section id="supply" className="py-24 bg-slate-50 dark:bg-slate-950">
         <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col lg:flex-row-reverse gap-16 items-center">
               <div className="flex-1">
                  <h2 className="text-3xl md:text-4xl font-bold text-slate-900 dark:text-white mb-6">
                     Local-First Supply Chain
                  </h2>
                  <p className="text-lg text-slate-600 dark:text-slate-300 mb-6">
                     We are committed to spending 30% of our R144B budget with local SMMEs. We don't just buy services; we incubate businesses.
                  </p>
                  
                  <div className="space-y-6">
                     <div className="bg-white dark:bg-slate-900 p-6 rounded-xl border border-slate-200 dark:border-slate-800 shadow-sm">
                        <h4 className="font-bold text-slate-800 dark:text-white mb-2">Tier 1: Strategic Partners</h4>
                        <p className="text-sm text-slate-500 dark:text-slate-400">Large-scale construction and engineering firms. Requirement: Must form JVs with local entities.</p>
                     </div>
                     <div className="bg-white dark:bg-slate-900 p-6 rounded-xl border border-slate-200 dark:border-slate-800 shadow-sm">
                        <h4 className="font-bold text-slate-800 dark:text-white mb-2">Tier 2: Regional Suppliers</h4>
                        <p className="text-sm text-slate-500 dark:text-slate-400">Eastern Cape based logistics, materials, and services. Preference given to B-BBEE Level 1.</p>
                     </div>
                     <div className="bg-white dark:bg-slate-900 p-6 rounded-xl border border-slate-200 dark:border-slate-800 shadow-sm">
                        <h4 className="font-bold text-slate-800 dark:text-white mb-2">Tier 3: Community Micro-Enterprises</h4>
                        <p className="text-sm text-slate-500 dark:text-slate-400">Hyper-local services (catering, security, cleaning). Simplified procurement process.</p>
                     </div>
                  </div>

                  <div className="mt-8">
                     <button onClick={() => setActiveModal('supplier')} className="px-8 py-4 bg-emerald-600 hover:bg-emerald-700 text-white font-bold rounded-xl shadow-lg transition-colors flex items-center gap-2">
                        <span>📝</span> Register as a Vendor
                     </button>
                  </div>
               </div>
               
               <div className="flex-1 relative">
                  <div className="absolute -inset-4 bg-gradient-to-r from-emerald-500 to-teal-500 rounded-full opacity-20 blur-3xl"></div>
                  <div className="relative bg-white dark:bg-slate-900 rounded-2xl shadow-2xl p-8 border border-slate-100 dark:border-slate-800">
                     <h3 className="text-lg font-bold mb-4 border-b border-slate-100 dark:border-slate-800 pb-4">Open Tenders</h3>
                     <ul className="space-y-4">
                        {[
                           { name: 'Site Security Services', budget: 'R14.4M', closing: '20 May' },
                           { name: 'Access Road Paving', budget: 'R45.0M', closing: '15 June' },
                           { name: 'Catering - Worker Camp', budget: 'R2.5M', closing: '30 June' },
                           { name: 'EIA Specialist Studies', budget: 'R5.0M', closing: 'Closed' }
                        ].map((tender, i) => (
                           <li key={i} className="flex justify-between items-center text-sm">
                              <div>
                                 <p className="font-medium text-slate-800 dark:text-slate-200">{tender.name}</p>
                                 <p className="text-xs text-slate-500">Closing: {tender.closing}</p>
                              </div>
                              <span className="font-mono text-slate-600 dark:text-slate-400 bg-slate-100 dark:bg-slate-800 px-2 py-1 rounded">
                                 {tender.budget}
                              </span>
                           </li>
                        ))}
                     </ul>
                     <div className="mt-6 pt-4 border-t border-slate-100 dark:border-slate-800 text-center">
                        <button onClick={() => setActiveModal('tenders')} className="text-emerald-600 text-sm font-bold hover:underline">View All Open Tenders</button>
                     </div>
                  </div>
               </div>
            </div>
         </div>
      </section>

      {/* --- COMMUNITY SECTION --- */}
      <section id="community" className="py-24 bg-white dark:bg-slate-900 border-t border-slate-100 dark:border-slate-800">
         <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center max-w-3xl mx-auto mb-16">
               <h2 className="text-3xl md:text-4xl font-bold text-slate-900 dark:text-white mb-4">Empowering the Amadiba Community</h2>
               <p className="text-slate-600 dark:text-slate-300">
                  Development starts with people. Through the Amadiba Training & Community Hub (ATCH), we are ensuring that the skills required to build the city are found right here at home.
               </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
               {/* ATCH Card */}
               <div className="bg-indigo-50 dark:bg-indigo-900/10 rounded-2xl p-8 border border-indigo-100 dark:border-indigo-800">
                  <div className="w-12 h-12 bg-indigo-100 dark:bg-indigo-900/30 rounded-xl flex items-center justify-center text-indigo-600 mb-6">
                     <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" /></svg>
                  </div>
                  <h3 className="text-2xl font-bold text-slate-900 dark:text-white mb-2">ATCH Skills Training</h3>
                  <p className="text-slate-600 dark:text-slate-400 mb-6">
                     Join our accredited training cohorts. We offer free courses in Bricklaying, Welding, Health & Safety, and Hospitality Management.
                  </p>
                  <ul className="space-y-2 mb-8 text-sm text-slate-600 dark:text-slate-400">
                     <li className="flex items-center gap-2">✅ Monthly stipends for trainees</li>
                     <li className="flex items-center gap-2">✅ Guaranteed interview for top graduates</li>
                     <li className="flex items-center gap-2">✅ Transport provided to training center</li>
                  </ul>
                  <button onClick={() => setActiveModal('training')} className="w-full py-3 bg-indigo-600 hover:bg-indigo-700 text-white font-bold rounded-lg transition-colors">
                     Apply for Next Cohort
                  </button>
               </div>

               {/* Innovator Card */}
               <div className="bg-amber-50 dark:bg-amber-900/10 rounded-2xl p-8 border border-amber-100 dark:border-amber-800">
                  <div className="w-12 h-12 bg-amber-100 dark:bg-amber-900/30 rounded-xl flex items-center justify-center text-amber-600 mb-6">
                     <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" /></svg>
                  </div>
                  <h3 className="text-2xl font-bold text-slate-900 dark:text-white mb-2">Innovation Challenge</h3>
                  <p className="text-slate-600 dark:text-slate-400 mb-6">
                     We believe the best ideas come from the community. Submit your proposal for a community project, green tech solution, or tourism experience.
                  </p>
                  <ul className="space-y-2 mb-8 text-sm text-slate-600 dark:text-slate-400">
                     <li className="flex items-center gap-2">💡 Seed funding up to R50,000</li>
                     <li className="flex items-center gap-2">💡 Mentorship from industry experts</li>
                     <li className="flex items-center gap-2">💡 Access to Smart City testbed</li>
                  </ul>
                  <button onClick={() => setActiveModal('idea')} className="w-full py-3 bg-amber-500 hover:bg-amber-600 text-white font-bold rounded-lg transition-colors">
                     Submit Your Idea
                  </button>
               </div>
            </div>
         </div>
      </section>

      {/* Map Teaser Section */}
      <div className="bg-slate-900 text-white py-20 border-t border-slate-800">
         <div className="max-w-7xl mx-auto px-4 flex flex-col md:flex-row items-center gap-12">
            <div className="flex-1">
               <h2 className="text-3xl font-bold mb-4">Live GIS Master Plan</h2>
               <p className="text-slate-400 mb-8 leading-relaxed">
                  Transparency is key. Our public portal allows you to view acquired land parcels, planned infrastructure routes, and environmental sensitivity zones in real-time.
               </p>
               <button onClick={() => onLogin(UserRole.STAKEHOLDER)} className="bg-white text-slate-900 px-6 py-3 rounded-lg font-bold hover:bg-slate-100 transition-colors">
                  Explore Interactive Map
               </button>
            </div>
            <div className="flex-1 h-64 bg-slate-800 rounded-2xl border border-slate-700 relative overflow-hidden flex items-center justify-center">
               {/* Abstract Map visual */}
               <div className="absolute inset-0 opacity-20 bg-[url('https://upload.wikimedia.org/wikipedia/commons/e/ec/World_map_blank_without_borders.svg')] bg-cover"></div>
               <div className="relative z-10 text-center">
                  <div className="text-4xl mb-2">🌍</div>
                  <p className="font-mono text-sm text-slate-400">Restricted View</p>
               </div>
            </div>
         </div>
      </div>

      {/* Footer */}
      <footer className="bg-slate-50 dark:bg-slate-950 py-12 border-t border-slate-200 dark:border-slate-800">
         <div className="max-w-7xl mx-auto px-4 text-center">
            <p className="text-slate-500 text-sm">© 2025 Amadiba Smart City SPV. All Rights Reserved.</p>
            <div className="mt-4 flex justify-center gap-4 text-sm text-slate-400">
               <button onClick={() => onLogin(UserRole.STAKEHOLDER)} className="hover:text-slate-600">Stakeholder Login</button>
               <button onClick={() => onLogin(UserRole.FIELD_OFFICER)} className="hover:text-slate-600">Field Staff</button>
            </div>
         </div>
      </footer>

      {/* --- Public Action Modals --- */}
      
      {/* 1. Supplier Registration Modal */}
      {activeModal === 'supplier' && (
         <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/50 backdrop-blur-sm p-4 animate-in fade-in duration-200">
            <div className="bg-white dark:bg-slate-900 rounded-xl w-full max-w-md p-6 border border-slate-200 dark:border-slate-800 shadow-2xl">
               <h3 className="text-xl font-bold mb-4 dark:text-white">Vendor Registration</h3>
               <form onSubmit={handleSupplierSubmit} className="space-y-4">
                  <input required placeholder="Company Name" className="w-full border p-2 rounded dark:bg-slate-800 dark:border-slate-700 dark:text-white" value={supplierForm.name} onChange={e => setSupplierForm({...supplierForm, name: e.target.value})} />
                  <input placeholder="Sector (e.g. Construction)" className="w-full border p-2 rounded dark:bg-slate-800 dark:border-slate-700 dark:text-white" value={supplierForm.sector} onChange={e => setSupplierForm({...supplierForm, sector: e.target.value})} />
                  <select className="w-full border p-2 rounded dark:bg-slate-800 dark:border-slate-700 dark:text-white" value={supplierForm.owner} onChange={e => setSupplierForm({...supplierForm, owner: e.target.value})}>
                     <option value="Local">Local (Amadiba)</option>
                     <option value="Regional">Regional (EC)</option>
                     <option value="National">National</option>
                  </select>
                  <button type="submit" className="w-full bg-emerald-600 text-white py-2 rounded font-bold hover:bg-emerald-700">Submit for Vetting</button>
                  <button type="button" onClick={() => setActiveModal(null)} className="w-full text-slate-500 py-2 hover:text-slate-700">Cancel</button>
               </form>
            </div>
         </div>
      )}

      {/* 2. Investor Data Request */}
      {activeModal === 'investor' && (
         <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/50 backdrop-blur-sm p-4 animate-in fade-in duration-200">
            <div className="bg-white dark:bg-slate-900 rounded-xl w-full max-w-md p-6 border border-slate-200 dark:border-slate-800 shadow-2xl">
               <h3 className="text-xl font-bold mb-2 dark:text-white">Request Data Room Access</h3>
               <p className="text-sm text-slate-500 mb-4">Requires NDA. Our team will contact you.</p>
               <div className="space-y-4">
                  <input placeholder="Investment Firm" className="w-full border p-2 rounded dark:bg-slate-800 dark:border-slate-700 dark:text-white" />
                  <input placeholder="Email Address" className="w-full border p-2 rounded dark:bg-slate-800 dark:border-slate-700 dark:text-white" />
                  <button onClick={handleInvestorInquiry} className="w-full bg-blue-600 text-white py-2 rounded font-bold hover:bg-blue-700">Request Access</button>
                  <button onClick={() => setActiveModal(null)} className="w-full text-slate-500 py-2 hover:text-slate-700">Cancel</button>
               </div>
            </div>
         </div>
      )}

      {/* 3. Idea Submission */}
      {activeModal === 'idea' && (
         <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/50 backdrop-blur-sm p-4 animate-in fade-in duration-200">
            <div className="bg-white dark:bg-slate-900 rounded-xl w-full max-w-md p-6 border border-slate-200 dark:border-slate-800 shadow-2xl">
               <h3 className="text-xl font-bold mb-4 dark:text-white">Submit Project Proposal</h3>
               <form onSubmit={handleIdeaSubmit} className="space-y-4">
                  <input required placeholder="Project Title" className="w-full border p-2 rounded dark:bg-slate-800 dark:border-slate-700 dark:text-white" value={ideaForm.title} onChange={e => setIdeaForm({...ideaForm, title: e.target.value})} />
                  <select className="w-full border p-2 rounded dark:bg-slate-800 dark:border-slate-700 dark:text-white" value={ideaForm.category} onChange={e => setIdeaForm({...ideaForm, category: e.target.value})}>
                     <option value="Community">Community</option>
                     <option value="Infrastructure">Infrastructure</option>
                     <option value="Technology">Technology</option>
                     <option value="Environment">Environment</option>
                  </select>
                  <textarea placeholder="Describe your idea..." rows={3} className="w-full border p-2 rounded dark:bg-slate-800 dark:border-slate-700 dark:text-white" value={ideaForm.desc} onChange={e => setIdeaForm({...ideaForm, desc: e.target.value})} />
                  <button type="submit" className="w-full bg-amber-500 text-white py-2 rounded font-bold hover:bg-amber-600">Submit Idea</button>
                  <button type="button" onClick={() => setActiveModal(null)} className="w-full text-slate-500 py-2 hover:text-slate-700">Cancel</button>
               </form>
            </div>
         </div>
      )}

      {/* 4. Training Application Modal */}
      {activeModal === 'training' && (
         <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/50 backdrop-blur-sm p-4 animate-in fade-in duration-200">
            <div className="bg-white dark:bg-slate-900 rounded-xl w-full max-w-md p-6 border border-slate-200 dark:border-slate-800 shadow-2xl">
               <h3 className="text-xl font-bold mb-4 dark:text-white">Join Skills Training</h3>
               <form onSubmit={handleTrainingSubmit} className="space-y-4">
                  <input required placeholder="Full Name" className="w-full border p-2 rounded dark:bg-slate-800 dark:border-slate-700 dark:text-white" value={trainingForm.name} onChange={e => setTrainingForm({...trainingForm, name: e.target.value})} />
                  <input required placeholder="Phone Number" type="tel" className="w-full border p-2 rounded dark:bg-slate-800 dark:border-slate-700 dark:text-white" value={trainingForm.phone} onChange={e => setTrainingForm({...trainingForm, phone: e.target.value})} />
                  <div>
                     <label className="block text-xs text-slate-500 mb-1">Select Course Preference</label>
                     <select className="w-full border p-2 rounded dark:bg-slate-800 dark:border-slate-700 dark:text-white" value={trainingForm.course} onChange={e => setTrainingForm({...trainingForm, course: e.target.value})}>
                        <option value="Basic Welding">Basic Welding</option>
                        <option value="Bricklaying">Bricklaying</option>
                        <option value="Occupational Health">Occupational Health & Safety</option>
                        <option value="Hospitality Management">Hospitality Management</option>
                     </select>
                  </div>
                  <button type="submit" className="w-full bg-indigo-600 text-white py-2 rounded font-bold hover:bg-indigo-700">Submit Application</button>
                  <button type="button" onClick={() => setActiveModal(null)} className="w-full text-slate-500 py-2 hover:text-slate-700">Cancel</button>
               </form>
            </div>
         </div>
      )}

      {/* 5. Tenders Modal */}
      {activeModal === 'tenders' && (
         <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/50 backdrop-blur-sm p-4 animate-in fade-in duration-200">
            <div className="bg-white dark:bg-slate-900 rounded-xl w-full max-w-2xl p-6 border border-slate-200 dark:border-slate-800 shadow-2xl max-h-[80vh] flex flex-col">
               <div className="flex justify-between items-center mb-6">
                  <h3 className="text-xl font-bold dark:text-white">Current Tenders</h3>
                  <button onClick={() => setActiveModal(null)} className="text-slate-400 hover:text-slate-600 dark:hover:text-slate-200">
                     <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" /></svg>
                  </button>
               </div>
               
               <div className="overflow-y-auto flex-1 space-y-4">
                  {[
                     { id: 'T-001', name: 'Site Security Services', budget: 'R14.4M', closing: '20 May', status: 'Open' },
                     { id: 'T-002', name: 'Access Road Paving (Phase 1)', budget: 'R45.0M', closing: '15 June', status: 'Open' },
                     { id: 'T-003', name: 'Catering - Worker Camp A', budget: 'R2.5M', closing: '30 June', status: 'Open' },
                     { id: 'T-004', name: 'EIA Specialist Studies (Wetland)', budget: 'R5.0M', closing: 'Closed', status: 'Closed' },
                     { id: 'T-005', name: 'Temporary Fencing Supply', budget: 'R1.2M', closing: '10 July', status: 'Open' },
                     { id: 'T-006', name: 'Solar Street Lights Install', budget: 'R8.5M', closing: '25 July', status: 'Open' },
                  ].map((tender) => (
                     <div key={tender.id} className="p-4 border border-slate-100 dark:border-slate-800 rounded-lg hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-colors flex flex-col sm:flex-row justify-between gap-4 items-center">
                        <div className="flex-1">
                           <div className="flex items-center gap-2 mb-1">
                              <span className="font-bold text-slate-800 dark:text-white">{tender.name}</span>
                              <span className={`text-[10px] px-2 py-0.5 rounded-full border ${tender.status === 'Open' ? 'bg-green-100 text-green-700 border-green-200' : 'bg-red-100 text-red-700 border-red-200'}`}>{tender.status}</span>
                           </div>
                           <div className="text-xs text-slate-500 flex gap-4">
                              <span>Ref: {tender.id}</span>
                              <span>Closing: {tender.closing}</span>
                              <span className="font-mono text-slate-700 dark:text-slate-300 font-medium">Est. {tender.budget}</span>
                           </div>
                        </div>
                        {tender.status === 'Open' && (
                           <button 
                              onClick={() => setActiveModal('supplier')}
                              className="px-4 py-2 bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold rounded-lg whitespace-nowrap"
                           >
                              Apply Now
                           </button>
                        )}
                     </div>
                  ))}
               </div>
               
               <div className="mt-6 pt-4 border-t border-slate-100 dark:border-slate-800 text-center text-xs text-slate-500">
                  <p>Registered vendors get priority access to tender documents.</p>
               </div>
            </div>
         </div>
      )}

    </div>
  );
};
