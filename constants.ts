
import { Risk, Parcel, Document, Gate, Meeting, Invoice, JobLog, RiskLevel, UserRole, ChecklistItem, ChecklistStatus, District, Project, ProjectType, ProjectStatus, Supplier, Cohort } from './types';

export const APP_NAME = "Amadiba Smart City Dashboard";

// Real Risks identified in Risk Analysis PDF (Page 10-13)
export const MOCK_RISKS: Risk[] = [
  { id: 'R001', title: 'Lack of Social License', description: 'Organized opposition (Amadiba Crisis Committee) views project as "destructive development".', owner: 'Project Director', likelihood: 5, impact: 5, score: 25, mitigation: 'Launch ATCH immediately as benefits bridge.', status: 'Open', level: RiskLevel.CRITICAL },
  { id: 'R002', title: 'Governance Vacuum', description: 'No formal Working Group or single point of accountability defined.', owner: 'Project Director', likelihood: 5, impact: 4, score: 20, mitigation: 'Establish SPV & appoint Director (Phase 0).', status: 'Open', level: RiskLevel.CRITICAL },
  { id: 'R003', title: 'Environmental Non-Approval', description: 'Location in Pondoland Centre of Endemism makes EIA approval highly uncertain.', owner: 'Environmental Lead', likelihood: 4, impact: 5, score: 20, mitigation: 'Prioritize reclaimed mining lands for siting.', status: 'Open', level: RiskLevel.HIGH },
  { id: 'R004', title: 'Financial Viability (Bullet Train)', description: 'R36B cost estimate for rail corridor deviates from benchmarks (R540B).', owner: 'Finance Lead', likelihood: 4, impact: 4, score: 16, mitigation: 'Seek external DFI/Foreign financing.', status: 'Open', level: RiskLevel.HIGH },
  { id: 'R005', title: 'Funding Gap', description: 'R108-162B total requirement with no secured DFI commitments.', owner: 'Finance Lead', likelihood: 3, impact: 5, score: 15, mitigation: 'Investor roadshow pending Phase 0 completion.', status: 'Open', level: RiskLevel.HIGH },
];

// Districts from Pre-Feasibility Report (Page 4-5)
export const MOCK_DISTRICTS: District[] = [
  { id: 'D001', name: 'Harbor District', budget: 27.0, description: 'Deepwater Port 5.0, Logistics', riskLevel: RiskLevel.CRITICAL, jobsConstruction: 40000, jobsPermanent: 15000 },
  { id: 'D002', name: 'Central District', budget: 32.4, description: 'CBD, Transport Hub', riskLevel: RiskLevel.HIGH, jobsConstruction: 50000, jobsPermanent: 30000 },
  { id: 'D003', name: 'Imvelo District', budget: 21.6, description: 'Residential, Mixed Use', riskLevel: RiskLevel.MEDIUM, jobsConstruction: 50000, jobsPermanent: 10000 },
  { id: 'D004', name: 'Farmstead', budget: 14.4, description: 'Agro-processing Hub', riskLevel: RiskLevel.LOW, jobsConstruction: 10000, jobsPermanent: 5000 },
  { id: 'D005', name: 'Powervault', budget: 9.0, description: 'Renewable Energy Park', riskLevel: RiskLevel.MEDIUM, jobsConstruction: 5000, jobsPermanent: 2000 },
  { id: 'D006', name: 'Bullet Train Corridor', budget: 36.0, description: 'High-speed Rail Link', riskLevel: RiskLevel.HIGH, jobsConstruction: 15000, jobsPermanent: 8000 },
];

// Mock Parcels with GeoCoordinates (Lat/Lng) for Leaflet Map
// Centered around Amadiba / Mzamba Area (approx -31.08, 30.18)
export const MOCK_PARCELS: Parcel[] = [
  { 
    id: 'P001', 
    name: 'Harbor Zone (Ecological Sensitivity)', 
    status: 'Planned', 
    owner: 'State / Trust', 
    coordinates: '', 
    geoCoordinates: [
      [-31.108, 30.170], [-31.108, 30.190], [-31.130, 30.190], [-31.130, 30.170]
    ],
    fpicStatus: 'Withdrawn', 
    area: '13 km²' 
  },
  { 
    id: 'P002', 
    name: 'Imvelo Residential (Reclaimed Land)', 
    status: 'Negotiation', 
    owner: 'Amadiba Trust', 
    coordinates: '', 
    geoCoordinates: [
      [-31.070, 30.140], [-31.070, 30.170], [-31.095, 30.170], [-31.095, 30.140]
    ],
    fpicStatus: 'In Progress', 
    area: '60 km²' 
  },
  { 
    id: 'P003', 
    name: 'Farmstead (Agro Hub)', 
    status: 'Acquired', 
    owner: 'Co-ops', 
    coordinates: '', 
    geoCoordinates: [
      [-31.050, 30.080], [-31.050, 30.130], [-31.090, 30.130], [-31.090, 30.080]
    ],
    fpicStatus: 'Consented', 
    area: '120 km²' 
  },
];

// Mock Documents
export const MOCK_DOCS: Document[] = [
  { id: 'D001', title: 'Pre-Feasibility Report', type: 'Report', version: 'Final', date: '2026-01-15', status: 'Signed' },
  { id: 'D002', title: 'Post-Site Risk Assessment', type: 'Report', version: 'v1.0', date: '2026-02-10', status: 'Signed' },
  { id: 'D003', title: 'ATCH Design Brief', type: 'Contract', version: 'v0.9', date: '2026-03-01', status: 'Draft' },
  { id: 'D004', title: 'Mndiyata Court Judgement', type: 'Report', version: 'Ref', date: '2025-11-05', status: 'Signed' },
];

// Project Phases from Pre-Feasibility Page 18
export const MOCK_GATES: Gate[] = [
  { 
    id: 'G000', 
    phase: 'Phase 0 (Immed)', 
    name: 'Governance Setup & MOA', 
    status: 'Active', 
    completion: 20, 
    startDate: '2026-01-01',
    endDate: '2026-03-30',
    description: 'Establishment of the SPV, signing of MOAs with Traditional Council, and initial seed funding.',
    deliverables: ['SPV Registration', 'Signed MOA', 'Seed Fund Release']
  },
  { 
    id: 'G001', 
    phase: 'Phase 1', 
    name: 'EIA Scoping & ATCH Start', 
    status: 'Blocked', 
    completion: 0, 
    startDate: '2026-04-01',
    endDate: '2027-03-30',
    description: 'Detailed environmental impact assessments and construction of the Training Hub (ATCH) as a quick win.',
    deliverables: ['EIA Scoping Report', 'ATCH Groundbreaking', 'Household Survey']
  },
  { 
    id: 'G002', 
    phase: 'Phase 2', 
    name: 'ATCH Operational', 
    status: 'Pending', 
    completion: 0, 
    startDate: '2027-04-01',
    endDate: '2027-12-31',
    description: 'Full operation of the Training Hub, ensuring local workforce is skilled before major construction.',
    deliverables: ['First Cohort Graduation', 'SMME Database Active', 'Land Leases Finalized']
  },
  { 
    id: 'G003', 
    phase: 'Phase 3', 
    name: 'Main Construction (Port)', 
    status: 'Pending', 
    completion: 0, 
    startDate: '2027-09-01',
    endDate: '2028-12-31',
    description: 'Breaking ground on the Harbor District and primary logistics infrastructure.',
    deliverables: ['Port Construction Permit', 'Main Contractor Mobilization']
  },
];

// Mock Invoices
export const MOCK_INVOICES: Invoice[] = [
  { id: 'INV-2026-001', supplier: 'AMI Consultants', projectId: 'PRJ-T-002', amount: 810000, status: 'Paid', date: '2026-02-28' },
  { id: 'INV-2026-002', supplier: 'EcoConsult Partners (EIA)', projectId: 'PRJ-O-003', amount: 225000, status: 'Pending', date: '2026-04-15' },
];

// Mock Job Logs
export const MOCK_JOB_LOGS: JobLog[] = [
  { id: 'J-001', projectId: 'PRJ-T-001', supplierId: 'SUP-001', role: 'Road Works Labor', count: 850, type: 'Construction', date: '2026-03-01', status: 'Verified' },
  { id: 'J-002', projectId: 'PRJ-O-001', supplierId: 'SUP-003', role: 'Site Security', count: 45, type: 'Permanent', date: '2026-01-15', status: 'Verified' },
  { id: 'J-003', projectId: 'PRJ-T-002', role: 'Admin Support', count: 15, type: 'Construction', date: '2026-02-10', status: 'Verified' },
  { id: 'J-004', projectId: 'PRJ-O-003', supplierId: 'SUP-004', role: 'Ecologists', count: 8, type: 'Permanent', date: '2026-04-01', status: 'Reported' },
  { id: 'J-005', supplierId: 'SUP-001', role: 'Bricklayers', count: 327, type: 'Construction', date: '2026-05-12', status: 'Verified' }
];

// Mock Meetings
export const MOCK_MEETINGS: Meeting[] = [
  { id: 'MTG-001', title: 'Crisis Committee Mediation', date: '2026-05-20 10:00 AM', location: 'Community Hall', attendees: 45, outcome: 'Contentious - grievances noted', cost: 12000, category: 'Facilitation' },
  { id: 'MTG-002', title: 'SPV Structuring Workshop', date: '2026-05-22 02:00 PM', location: 'HQ Boardroom', attendees: 8, outcome: 'Draft equity model proposed', cost: 4500, category: 'Catering' },
  { id: 'MTG-003', title: 'ATCH Curriculum Review', date: '2026-05-25 08:00 AM', location: 'Site Office A', attendees: 12, outcome: 'Skills audit alignment confirmed', cost: 0, category: 'Venue' },
  { id: 'MTG-004', title: 'Village Indaba - Coastal', date: '2026-06-01 09:00 AM', location: 'Coastal Tent', attendees: 120, outcome: 'Feedback gathered on zoning', cost: 35000, category: 'Transport' },
];

// Checklist from Governance PDF
export const MOCK_CHECKLIST: ChecklistItem[] = [
  { id: 1, task: 'Issue formal appointment letter and Terms of Reference to the Project Director and Working Group members.', responsible: 'SPV / Project Director', dueDate: '2026-01-10', status: ChecklistStatus.NOT_STARTED, notes: 'Critical Governance Gap' },
  { id: 2, task: 'Collect signed Conflict of Interest declarations from all Working Group members.', responsible: 'Project Director / Legal Advisor', dueDate: '2026-01-15', status: ChecklistStatus.NOT_STARTED, notes: '' },
  { id: 3, task: 'Establish a co-located project office and virtual workspace.', responsible: 'Project Director / Operations Lead', dueDate: '2026-01-20', status: ChecklistStatus.IN_PROGRESS, notes: 'Virtual setup only' },
  { id: 4, task: 'Publish the working calendar with cadence.', responsible: 'Project Director', dueDate: '2026-01-25', status: ChecklistStatus.NOT_STARTED, notes: '' },
  { id: 5, task: 'Conduct introductory meetings with Inkosi (Chief) and Traditional Council.', responsible: 'Social Facilitation Lead', dueDate: '2026-02-01', status: ChecklistStatus.COMPLETE, notes: 'Initial intro done' },
  { id: 6, task: 'Create an initial risk register and assign owners for top priority risks.', responsible: 'Risk Lead', dueDate: '2026-02-05', status: ChecklistStatus.COMPLETE, notes: 'Risk Assessment Report V1' },
  { id: 7, task: 'Publish stakeholder contact registry with roles.', responsible: 'Social Facilitation Lead', dueDate: '2026-02-10', status: ChecklistStatus.IN_PROGRESS, notes: '' },
  { id: 8, task: 'Draft Heads of Terms between SPV and Traditional Council.', responsible: 'Legal Lead', dueDate: '2026-02-28', status: ChecklistStatus.NOT_STARTED, notes: 'High priority for Phase 0' },
  { id: 9, task: 'Design Community Benefit Trust deed.', responsible: 'Finance Lead', dueDate: '2026-03-15', status: ChecklistStatus.NOT_STARTED, notes: '' },
  { id: 10, task: 'Complete socio-economic baseline and household mapping.', responsible: 'Socio-Economic Team', dueDate: '2026-03-30', status: ChecklistStatus.IN_PROGRESS, notes: '' },
  { id: 11, task: 'Conduct cadastral land audit and map customary land users.', responsible: 'Legal Lead', dueDate: '2026-04-10', status: ChecklistStatus.NOT_STARTED, notes: '' },
  { id: 12, task: 'Perform quick utility scan.', responsible: 'Infrastructure Lead', dueDate: '2026-04-15', status: ChecklistStatus.NOT_STARTED, notes: '' },
  { id: 13, task: 'Commission environmental pre-screening.', responsible: 'Environmental Lead', dueDate: '2026-04-20', status: ChecklistStatus.COMPLETE, notes: 'Pre-feasibility done' },
  { id: 14, task: 'Recruit local liaison officers and commence village indabas.', responsible: 'Social Facilitation Lead', dueDate: '2026-05-01', status: ChecklistStatus.IN_PROGRESS, notes: '' },
  { id: 15, task: 'Implement at least one quick-win pilot (ATCH Hub Start).', responsible: 'Technical Lead', dueDate: '2026-05-15', status: ChecklistStatus.NOT_STARTED, notes: 'ATCH Funding needed' },
];

export const MOCK_PROJECTS: Project[] = [
  // Tactical (Enabling Works)
  {
    id: 'PRJ-T-001',
    name: 'N2 Access Road Upgrade',
    type: ProjectType.TACTICAL,
    category: 'Infrastructure',
    lead: 'Infrastructure Lead',
    budget: 45.0,
    startDate: '2026-03-01',
    endDate: '2026-08-30',
    progress: 15,
    status: ProjectStatus.ACTIVE,
    criticalPath: true,
    description: 'Upgrading the 12km gravel access road to site to accommodate construction vehicles and heavy machinery.'
  },
  {
    id: 'PRJ-T-002',
    name: 'Temporary Site Office & WiFi',
    type: ProjectType.TACTICAL,
    category: 'Technology',
    lead: 'Ops Lead',
    budget: 2.7,
    startDate: '2026-01-20',
    endDate: '2026-03-30',
    progress: 80,
    status: ProjectStatus.ACTIVE,
    criticalPath: false,
    description: 'Installation of containerized office units and satellite internet for the Working Group and surveyors.'
  },
  {
    id: 'PRJ-T-003',
    name: 'Community Hall Renovation (Quick Win)',
    type: ProjectType.TACTICAL,
    category: 'Community',
    lead: 'Social Lead',
    budget: 0.9,
    startDate: '2026-05-01',
    endDate: '2026-06-15',
    progress: 0,
    status: ProjectStatus.PLANNING,
    criticalPath: false,
    description: 'Refurbishment of the Mzamba community hall to host ongoing consultations and demonstrate immediate benefit.'
  },
  
  // Operational (Ongoing / Soft)
  {
    id: 'PRJ-O-001',
    name: 'Security Perimeter Monitoring',
    type: ProjectType.OPERATIONAL,
    category: 'Governance',
    lead: 'Security Contractor',
    budget: 14.4,
    startDate: '2026-01-01',
    endDate: '2027-01-01',
    progress: 40,
    status: ProjectStatus.ACTIVE,
    criticalPath: true,
    description: '24/7 patrol of the designated Harbor Zone to prevent illegal settlement and poaching during the planning phase.'
  },
  {
    id: 'PRJ-O-002',
    name: 'Local Supplier Database Build',
    type: ProjectType.OPERATIONAL,
    category: 'Community',
    lead: 'Procurement',
    budget: 0.36,
    startDate: '2026-02-01',
    endDate: '2026-06-30',
    progress: 65,
    status: ProjectStatus.ACTIVE,
    criticalPath: false,
    description: 'Verification and registration of local Amadiba-owned businesses for upcoming tender opportunities.'
  },
  {
    id: 'PRJ-O-003',
    name: 'EIA Specialist Studies',
    type: ProjectType.OPERATIONAL,
    category: 'Environment',
    lead: 'EcoConsult',
    budget: 21.6,
    startDate: '2026-04-01',
    endDate: '2027-04-01',
    progress: 10,
    status: ProjectStatus.DELAYED,
    criticalPath: true,
    description: 'Comprehensive year-long biodiversity, wetland, and heritage studies required for environmental authorization.'
  }
];

export const MOCK_SUPPLIERS: Supplier[] = [
  { id: 'SUP-001', name: 'Amadiba Civil Works', sector: 'Construction', tier: 1, owner: 'Local', status: 'Vetted', spend: 1200000 },
  { id: 'SUP-002', name: 'Wild Coast Catering', sector: 'Services', tier: 2, owner: 'Local', status: 'Active', spend: 45000 },
  { id: 'SUP-003', name: 'Mzamba Security', sector: 'Security', tier: 1, owner: 'JV', status: 'Active', spend: 850000 },
  { id: 'SUP-004', name: 'Pondo Green Tech', sector: 'Environment', tier: 3, owner: 'Local', status: 'Incubation', spend: 0 },
  { id: 'SUP-005', name: 'Eastern Cape Logistics', sector: 'Transport', tier: 2, owner: 'Regional', status: 'Vetted', spend: 320000 },
];

export const MOCK_COHORTS: Cohort[] = [
  { id: 'C-101', name: 'Basic Welding L2', partner: 'TVET College', students: 25, progress: 80, endDate: '2026-06-30' },
  { id: 'C-102', name: 'Occupational Health', partner: 'NOSA', students: 15, progress: 40, endDate: '2026-08-15' },
  { id: 'C-103', name: 'SMME Financial Mgmt', partner: 'SEDA', students: 40, progress: 10, endDate: '2026-09-01' },
];
