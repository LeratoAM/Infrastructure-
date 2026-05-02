
import React, { createContext, useContext, useReducer, ReactNode, PropsWithChildren } from 'react';
import { Project, Risk, ChecklistItem, Invoice, District, Parcel, ChecklistStatus, RiskLevel, Document, Meeting, Supplier, Cohort, JobLog, Gate, UserRole } from '../types';
import { MOCK_PROJECTS, MOCK_RISKS, MOCK_CHECKLIST, MOCK_INVOICES, MOCK_DISTRICTS, MOCK_PARCELS, MOCK_DOCS, MOCK_MEETINGS, MOCK_SUPPLIERS, MOCK_COHORTS, MOCK_JOB_LOGS, MOCK_GATES } from '../constants';

// Define State Interface
interface AppState {
  currentUserRole: UserRole; // Added Role
  projects: Project[];
  risks: Risk[];
  checklist: ChecklistItem[];
  invoices: Invoice[];
  districts: District[];
  parcels: Parcel[];
  documents: Document[];
  meetings: Meeting[];
  suppliers: Supplier[];
  cohorts: Cohort[];
  jobLogs: JobLog[];
  gates: Gate[];
  // Impact Stats
  localSpend: number;
}

// Initial State
const initialState: AppState = {
  currentUserRole: UserRole.PROJECT_DIRECTOR, // Default to Admin
  projects: MOCK_PROJECTS,
  risks: MOCK_RISKS,
  checklist: MOCK_CHECKLIST,
  invoices: MOCK_INVOICES,
  districts: MOCK_DISTRICTS,
  parcels: MOCK_PARCELS,
  documents: MOCK_DOCS,
  meetings: MOCK_MEETINGS,
  suppliers: MOCK_SUPPLIERS,
  cohorts: MOCK_COHORTS,
  jobLogs: MOCK_JOB_LOGS,
  gates: MOCK_GATES,
  localSpend: 4500000,
};

// Actions
type Action =
  | { type: 'SET_ROLE'; payload: UserRole }
  | { type: 'ADD_PROJECT'; payload: Project }
  | { type: 'UPDATE_PROJECT'; payload: Project }
  | { type: 'DELETE_PROJECT'; payload: string }
  | { type: 'ADD_RISK'; payload: Risk }
  | { type: 'UPDATE_RISK'; payload: Risk }
  | { type: 'DELETE_RISK'; payload: string }
  | { type: 'ADD_TASK'; payload: ChecklistItem }
  | { type: 'UPDATE_TASK'; payload: ChecklistItem }
  | { type: 'DELETE_TASK'; payload: number }
  | { type: 'ADD_INVOICE'; payload: Invoice }
  | { type: 'UPDATE_INVOICE'; payload: Invoice }
  | { type: 'DELETE_INVOICE'; payload: string }
  | { type: 'PAY_INVOICE'; payload: string }
  | { type: 'ADD_DOCUMENT'; payload: Document }
  | { type: 'UPDATE_DOCUMENT'; payload: Document }
  | { type: 'DELETE_DOCUMENT'; payload: string }
  | { type: 'ADD_MEETING'; payload: Meeting }
  | { type: 'UPDATE_MEETING'; payload: Meeting }
  | { type: 'DELETE_MEETING'; payload: string }
  | { type: 'ADD_SUPPLIER'; payload: Supplier }
  | { type: 'UPDATE_SUPPLIER'; payload: Supplier }
  | { type: 'DELETE_SUPPLIER'; payload: string }
  | { type: 'ADD_COHORT'; payload: Cohort }
  | { type: 'UPDATE_COHORT'; payload: Cohort }
  | { type: 'DELETE_COHORT'; payload: string }
  | { type: 'ADD_JOB_LOG'; payload: JobLog }
  | { type: 'UPDATE_JOB_LOG'; payload: JobLog }
  | { type: 'DELETE_JOB_LOG'; payload: string }
  | { type: 'ADD_GATE'; payload: Gate }
  | { type: 'UPDATE_GATE'; payload: Gate }
  | { type: 'DELETE_GATE'; payload: string };

// Reducer with Interdependent Logic
const appReducer = (state: AppState, action: Action): AppState => {
  switch (action.type) {
    case 'SET_ROLE':
      return { ...state, currentUserRole: action.payload };

    // --- PROJECTS ---
    case 'ADD_PROJECT':
      // WORKFLOW: Project Initiation -> Governance Checklist
      const mobilizationTask: ChecklistItem = {
        id: Date.now(),
        task: `Mobilization: ${action.payload.name} (SLA & Site Handover)`,
        responsible: action.payload.lead,
        dueDate: action.payload.startDate,
        status: ChecklistStatus.NOT_STARTED,
        notes: 'Auto-generated via Project Initiation Workflow'
      };
      return {
        ...state,
        projects: [action.payload, ...state.projects],
        checklist: [mobilizationTask, ...state.checklist]
      };
    case 'UPDATE_PROJECT':
      return { ...state, projects: state.projects.map(p => p.id === action.payload.id ? action.payload : p) };
    case 'DELETE_PROJECT':
      return { ...state, projects: state.projects.filter(p => p.id !== action.payload) };

    // --- RISKS ---
    case 'ADD_RISK':
      // WORKFLOW: Risk -> Mitigation Action
      let newTasks: ChecklistItem[] = [];
      if (action.payload.level === RiskLevel.HIGH || action.payload.level === RiskLevel.CRITICAL) {
         newTasks.push({
            id: Date.now() + 1,
            task: `Mitigate Risk: ${action.payload.title}`,
            responsible: action.payload.owner,
            dueDate: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
            status: ChecklistStatus.NOT_STARTED,
            notes: `Strategy: ${action.payload.mitigation}`
         });
      }
      return {
        ...state,
        risks: [action.payload, ...state.risks],
        checklist: [...newTasks, ...state.checklist]
      };
    case 'UPDATE_RISK':
        return { ...state, risks: state.risks.map(r => r.id === action.payload.id ? action.payload : r) };
    case 'DELETE_RISK':
        return { ...state, risks: state.risks.filter(r => r.id !== action.payload) };

    // --- CHECKLIST ---
    case 'ADD_TASK':
        return { ...state, checklist: [action.payload, ...state.checklist] };
    case 'UPDATE_TASK':
        return { ...state, checklist: state.checklist.map(t => t.id === action.payload.id ? action.payload : t) };
    case 'DELETE_TASK':
        return { ...state, checklist: state.checklist.filter(t => t.id !== action.payload) };

    // --- FINANCE ---
    case 'ADD_INVOICE':
        return { ...state, invoices: [action.payload, ...state.invoices] };
    case 'UPDATE_INVOICE':
        return { ...state, invoices: state.invoices.map(i => i.id === action.payload.id ? action.payload : i) };
    case 'DELETE_INVOICE':
        return { ...state, invoices: state.invoices.filter(i => i.id !== action.payload) };
    case 'PAY_INVOICE':
       // WORKFLOW: Finance -> Impact Reporting
       const inv = state.invoices.find(i => i.id === action.payload);
       if (!inv) return state;
       const addedSpend = inv.status !== 'Paid' ? inv.amount : 0;
       return {
         ...state,
         invoices: state.invoices.map(i => i.id === action.payload ? { ...i, status: 'Paid' } : i),
         localSpend: state.localSpend + addedSpend
       };

    // --- DOCUMENTS ---
    case 'ADD_DOCUMENT':
        return { ...state, documents: [action.payload, ...state.documents] };
    case 'UPDATE_DOCUMENT':
        return { ...state, documents: state.documents.map(d => d.id === action.payload.id ? action.payload : d) };
    case 'DELETE_DOCUMENT':
        return { ...state, documents: state.documents.filter(d => d.id !== action.payload) };

    // --- MEETINGS (FPIC) ---
    case 'ADD_MEETING':
        return { ...state, meetings: [action.payload, ...state.meetings] };
    case 'UPDATE_MEETING':
        return { ...state, meetings: state.meetings.map(m => m.id === action.payload.id ? action.payload : m) };
    case 'DELETE_MEETING':
        return { ...state, meetings: state.meetings.filter(m => m.id !== action.payload) };

    // --- SUPPLIERS ---
    case 'ADD_SUPPLIER':
        return { ...state, suppliers: [action.payload, ...state.suppliers] };
    case 'UPDATE_SUPPLIER':
        return { ...state, suppliers: state.suppliers.map(s => s.id === action.payload.id ? action.payload : s) };
    case 'DELETE_SUPPLIER':
        return { ...state, suppliers: state.suppliers.filter(s => s.id !== action.payload) };

    // --- COHORTS (TRAINING) ---
    case 'ADD_COHORT':
        return { ...state, cohorts: [action.payload, ...state.cohorts] };
    case 'UPDATE_COHORT':
        return { ...state, cohorts: state.cohorts.map(c => c.id === action.payload.id ? action.payload : c) };
    case 'DELETE_COHORT':
        return { ...state, cohorts: state.cohorts.filter(c => c.id !== action.payload) };

    // --- JOB LOGS ---
    case 'ADD_JOB_LOG':
        return { ...state, jobLogs: [action.payload, ...state.jobLogs] };
    case 'UPDATE_JOB_LOG':
        return { ...state, jobLogs: state.jobLogs.map(j => j.id === action.payload.id ? action.payload : j) };
    case 'DELETE_JOB_LOG':
        return { ...state, jobLogs: state.jobLogs.filter(j => j.id !== action.payload) };

    // --- GATES (PHASES) ---
    case 'ADD_GATE':
        return { ...state, gates: [action.payload, ...state.gates] };
    case 'UPDATE_GATE':
        return { ...state, gates: state.gates.map(g => g.id === action.payload.id ? action.payload : g) };
    case 'DELETE_GATE':
        return { ...state, gates: state.gates.filter(g => g.id !== action.payload) };

    default:
      return state;
  }
};

// Context
const GlobalContext = createContext<{
  state: AppState;
  dispatch: React.Dispatch<Action>;
}>({ state: initialState, dispatch: () => null });

// Provider
export const GlobalProvider = ({ children }: PropsWithChildren<{}>) => {
  const [state, dispatch] = useReducer(appReducer, initialState);

  return (
    <GlobalContext.Provider value={{ state, dispatch }}>
      {children}
    </GlobalContext.Provider>
  );
};

export const useGlobalContext = () => useContext(GlobalContext);
