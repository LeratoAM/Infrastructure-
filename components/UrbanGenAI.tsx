
import React, { useState } from 'react';
import { generateUrbanGenReport } from '../services/geminiService';
import { MOCK_RISKS, MOCK_PARCELS, MOCK_DISTRICTS } from '../constants';
import { useGlobalContext } from '../context/GlobalContext';
import ReactMarkdown from 'react-markdown';

export const UrbanGenAI: React.FC = () => {
  const { state } = useGlobalContext();
  const [generatedContent, setGeneratedContent] = useState('');
  const [isGenerating, setIsGenerating] = useState(false);
  const [selectedType, setSelectedType] = useState<'Executive' | 'Investor' | 'Community'>('Executive');

  const handleGenerate = async () => {
    setIsGenerating(true);
    setGeneratedContent('');

    // Construct context from dynamic state data
    const context = `
      Current Project Status:
      - Phases & Gates: ${state.gates.map(g => `${g.phase}: ${g.name} (${g.status}, Due: ${g.endDate})`).join('; ')}
      - Risks: ${state.risks.filter(r => r.level === 'High' || r.level === 'Critical').length} High/Critical Risks.
      - Key Risk: ${state.risks[0]?.title} (${state.risks[0]?.mitigation}).
      - Key Tension: The project sits in the Pondoland biodiversity hotspot. Opposition frames it as "destructive development".
      - Mitigation: The Amadiba Training & Community Hub (ATCH) is the primary vehicle to gain social license (70% local employment).
      - Financials: R144B total CapEx. Port (R27B) and Bullet Train (R36B) are high-cost drivers.
      - Gate Progress: ${state.gates.filter(g => g.status === 'Passed').length}/${state.gates.length} Gates Passed.
      - Parcel Status: ${MOCK_PARCELS.map(p => `${p.name}: ${p.status}`).join(', ')}.
    `;

    const promptMap = {
      Executive: `Generate a 1-page Executive Summary for the CEO. Highlight the critical "Social License" risk and the need to expedite the ATCH Hub to mitigate community opposition. Mention the R108-162bn funding requirement. \n\nContext Data: ${context}`,
      Investor: `Generate an Investor Briefing snippet. Address the "Governance Vacuum" risk by explaining the new SPV structure. Validate the economic potential of the Harbor District (R27B investment) while acknowledging environmental hurdles. \n\nContext Data: ${context}`,
      Community: `Generate a Community Update text. Directly address concerns about "destructive development". Focus on the 170,000 construction jobs and the ATCH training programs (Year 1: 500 trainees). \n\nContext Data: ${context}`
    };

    const prompt = promptMap[selectedType];

    await generateUrbanGenReport(prompt, (chunk) => {
      setGeneratedContent(prev => prev + chunk);
    });

    setIsGenerating(false);
  };

  return (
    <div className="bg-white dark:bg-slate-900 p-6 rounded-xl shadow-sm border border-slate-200 dark:border-slate-800 h-full flex flex-col transition-colors">
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-purple-600 to-blue-500 flex items-center justify-center text-white font-bold text-xs shadow-md">
            AI
          </div>
          <div>
            <h2 className="text-lg font-bold text-slate-800 dark:text-slate-100">UrbanGen AI Assistant</h2>
            <p className="text-xs text-slate-500 dark:text-slate-400">Automated Report Generation</p>
          </div>
        </div>
        <div className="flex gap-2">
          {['Executive', 'Investor', 'Community'].map((type) => (
            <button
              key={type}
              onClick={() => setSelectedType(type as any)}
              className={`px-3 py-1 text-xs rounded-full border transition-colors ${
                selectedType === type
                  ? 'bg-indigo-50 border-indigo-200 text-indigo-700 font-medium dark:bg-indigo-900/30 dark:border-indigo-800 dark:text-indigo-400'
                  : 'border-slate-200 text-slate-600 hover:bg-slate-50 dark:border-slate-700 dark:text-slate-400 dark:hover:bg-slate-800'
              }`}
            >
              {type}
            </button>
          ))}
        </div>
      </div>

      <div className="bg-slate-50 dark:bg-slate-800 rounded-lg border border-slate-200 dark:border-slate-700 flex-1 p-4 overflow-y-auto min-h-[300px] mb-4 font-normal text-sm text-slate-700 dark:text-slate-300 leading-relaxed transition-colors">
        {generatedContent ? (
           <div className="prose prose-sm max-w-none prose-headings:text-slate-800 dark:prose-headings:text-slate-100 prose-p:text-slate-600 dark:prose-p:text-slate-300 dark:prose-strong:text-slate-200">
             <ReactMarkdown>{generatedContent}</ReactMarkdown>
           </div>
        ) : (
          <div className="h-full flex flex-col items-center justify-center text-slate-400 dark:text-slate-500">
            <svg className="w-12 h-12 mb-2 opacity-50" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z" />
            </svg>
            <p>Select a report type and click generate.</p>
          </div>
        )}
      </div>

      <div className="flex justify-end gap-3">
        <button
          onClick={() => setGeneratedContent('')}
          className="px-4 py-2 text-sm text-slate-600 dark:text-slate-400 hover:text-slate-800 dark:hover:text-slate-200 transition-colors"
          disabled={isGenerating || !generatedContent}
        >
          Clear
        </button>
        <button
          onClick={handleGenerate}
          disabled={isGenerating}
          className={`px-6 py-2 rounded-lg text-sm font-medium text-white shadow-sm transition-all flex items-center gap-2 ${
            isGenerating
              ? 'bg-slate-400 cursor-not-allowed dark:bg-slate-600'
              : 'bg-indigo-600 hover:bg-indigo-700 hover:shadow-md dark:bg-indigo-600 dark:hover:bg-indigo-500'
          }`}
        >
          {isGenerating ? (
            <>
              <svg className="animate-spin -ml-1 mr-2 h-4 w-4 text-white" fill="none" viewBox="0 0 24 24">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
              </svg>
              Processing...
            </>
          ) : (
            'Generate Report'
          )}
        </button>
      </div>
    </div>
  );
};
