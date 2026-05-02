
export enum UserRole {
  EXECUTIVE = 'EXECUTIVE',
  PROJECT_DIRECTOR = 'PROJECT_DIRECTOR',
  STAKEHOLDER = 'STAKEHOLDER',
  FIELD_OFFICER = 'FIELD_OFFICER'
}

// Capabilities
export type PageId = 'dashboard' | 'gantt' | 'projects' | 'impact' | 'map' | 'checklist' | 'risks' | 'docs' | 'fpic' | 'financials';
export type ActionType = 'create' | 'edit' | 'delete' | 'view_sensitive';

export enum RiskLevel {
  LOW = 'Low',
  MEDIUM = 'Medium',
  HIGH = 'High',
  CRITICAL = 'Critical'
}

export interface Risk {
  id: string;
  title: string;
  description: string;
  owner: string;
  likelihood: number; // 1-5
  impact: number; // 1-5
  score: number; // likelihood * impact
  mitigation: string;
  status: 'Open' | 'Mitigated' | 'Closed';
  level: RiskLevel;
}

export interface Parcel {
  id: string;
  name: string;
  status: 'Acquired' | 'Negotiation' | 'Surveying' | 'Planned' | 'Withdrawn';
  owner: string;
  coordinates: string; // SVG polygon points string (Legacy)
  geoCoordinates?: [number, number][]; // Lat, Lng pairs for Leaflet
  fpicStatus: 'Pending' | 'In Progress' | 'Consented' | 'Withdrawn';
  area: string;
}

export interface District {
  id: string;
  name: string;
  budget: number; // Billion ZAR
  description: string;
  riskLevel: RiskLevel;
  jobsConstruction: number;
  jobsPermanent: number;
}

export interface Document {
  id: string;
  title: string;
  type: 'MOA' | 'MAL' | 'ESIA' | 'Contract' | 'Report';
  version: string;
  date: string;
  status: 'Draft' | 'Review' | 'Signed';
}

export interface Gate {
  id: string;
  phase: string;
  name: string;
  status: 'Passed' | 'Pending' | 'Blocked' | 'Active';
  completion: number;
  startDate: string;
  endDate: string;
  description?: string;
  deliverables?: string[]; // Comma separated string in UI, array in logic
  associatedRisks?: string[]; // IDs of risks
}

export interface Meeting {
  id: string;
  title: string;
  date: string;
  location: string;
  attendees: number;
  outcome: string;
  cost: number; // ZAR
  category: 'Venue' | 'Catering' | 'Transport' | 'Facilitation' | 'Materials';
}

export interface Invoice {
  id: string;
  supplier: string;
  projectId?: string; // Link to Project
  documentId?: string; // Link to Proof of Payment/Contract
  amount: number; // ZAR
  status: 'Paid' | 'Pending' | 'Overdue';
  date: string;
}

export interface JobLog {
  id: string;
  projectId?: string;
  supplierId?: string;
  role: string;
  count: number;
  type: 'Construction' | 'Permanent';
  date: string;
  status: 'Reported' | 'Verified';
}

export enum ChecklistStatus {
  NOT_STARTED = 'Not Started',
  IN_PROGRESS = 'In Progress',
  COMPLETE = 'Complete'
}

export interface ChecklistItem {
  id: number;
  task: string;
  responsible: string;
  dueDate: string;
  status: ChecklistStatus;
  notes: string;
}

export enum ProjectType {
  TACTICAL = 'Tactical',       // Short-term, physical enabling works
  OPERATIONAL = 'Operational', // Ongoing management, soft-infrastructure
  STRATEGIC = 'Strategic'      // Long-term planning
}

export enum ProjectStatus {
  PLANNING = 'Planning',
  ACTIVE = 'Active',
  ON_HOLD = 'On Hold',
  COMPLETED = 'Completed',
  DELAYED = 'Delayed'
}

export interface Project {
  id: string;
  name: string;
  type: ProjectType;
  category: 'Infrastructure' | 'Community' | 'Environment' | 'Governance' | 'Technology';
  lead: string;
  budget: number; // In Millions ZAR
  startDate: string;
  endDate: string;
  progress: number; // 0-100
  status: ProjectStatus;
  criticalPath: boolean;
  description: string;
}

export interface Supplier {
  id: string;
  name: string;
  sector: string;
  tier: number;
  owner: 'Local' | 'Regional' | 'National' | 'JV';
  status: 'Vetted' | 'Active' | 'Incubation';
  spend: number;
}

export interface Cohort {
  id: string;
  name: string;
  partner: string;
  students: number;
  progress: number; // 0-100
  endDate: string;
}
