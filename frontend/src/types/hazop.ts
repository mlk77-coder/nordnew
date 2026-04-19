// HAZOP/HAZID Module Type Definitions

/**
 * Study type - either HAZOP or HAZID
 */
export type StudyType = "hazop" | "hazid";

/**
 * Process type for the study
 */
export type ProcessType = "oil-gas" | "chemical" | "mining" | "power" | "pharma" | "construction";

/**
 * Study status
 */
export type StudyStatus = "draft" | "in-progress" | "approved" | "closed";

/**
 * Risk level based on risk score
 */
export type RiskLevel = "Low" | "Medium" | "High" | "Critical";

/**
 * Action status
 */
export type ActionStatus = "open" | "in-progress" | "closed" | "cancelled";

/**
 * HAZID hazard category
 */
export type HazardCategory = "Process" | "Structural" | "Human" | "Environment" | "External";

/**
 * HAZID hazard priority
 */
export type HazardPriority = "Immediate" | "Short-term" | "Long-term";

/**
 * IEC 61882 HAZOP guidewords
 */
export type Guideword = "No" | "More" | "Less" | "As Well As" | "Reverse" | "Other Than";

/**
 * HAZOP finding - represents a single deviation analysis result
 */
export interface HazopFinding {
  findingRef: string;  // "N-01-F-01", "N-01-F-02", etc.
  parameter: string;
  guideword: Guideword;
  deviation: string;
  causes: string[];
  consequences: string[];
  safeguards: string[];
  recommendations: string[];
  likelihood: number;  // 1-5
  severity: number;  // 1-5
  riskScore: number;  // likelihood × severity
  riskLevel: RiskLevel;
  accepted: boolean;
}

/**
 * HAZOP node - represents a section of the process to be analyzed
 */
export interface HazopNode {
  nodeNumber: string;  // "N-01", "N-02", etc.
  description: string;
  designIntent: string;
  parameters: string[];  // ["Flow", "Pressure", "Temperature", etc.]
  findings: HazopFinding[];
}

/**
 * HAZID hazard - represents a facility-level hazard
 */
export interface HazidHazard {
  hazardRef: string;  // "HZD-01", "HZD-02", etc.
  category: HazardCategory;
  description: string;
  cause: string;
  consequence: string;
  affectedParties: string[];
  safeguards: string[];
  recommendations: string[];
  likelihood: number;  // 1-5
  severity: number;  // 1-5
  riskScore: number;  // likelihood × severity
  riskLevel: RiskLevel;
  priority: HazardPriority;
  accepted: boolean;
}

/**
 * HAZOP/HAZID study data structure
 */
export interface HazopStudyData {
  studyType: StudyType;
  title: string;
  processType: ProcessType;
  facilityName: string;
  processDescription: string;
  materials: string;
  operatingPressure?: string;  // HAZOP only
  operatingTemperature?: string;  // HAZOP only
  studyPhase?: string;  // HAZOP only (design/operation/modification/revalidation)
  projectPhase?: string;  // HAZID only (concept/design/construction/operation/decommission)
  studyLeader: string;
  studyDate: Date;
  nodes?: HazopNode[];  // HAZOP only
  hazards?: HazidHazard[];  // HAZID only
  status: StudyStatus;
  totalFindings: number;
  openActions: number;
  closedActions: number;
}

/**
 * Complete HAZOP/HAZID study with database fields
 */
export interface HazopStudy {
  id: number;
  data: HazopStudyData;
  ProjectId: number;
  createdById: number;
  createdAt: Date;
  updatedAt: Date;
}

/**
 * HAZOP action data structure
 */
export interface HazopActionData {
  findingRef: string;  // "N-01-F-02" or "HZD-03"
  description: string;
  nodeNumber?: string;  // HAZOP only
  parameter?: string;  // HAZOP only
  guideword?: string;  // HAZOP only
  category?: string;  // HAZID only
  riskScore: number;
  riskLevel: RiskLevel;
  evidence?: string;
  closureNotes?: string;
}

/**
 * Complete HAZOP action with database fields
 */
export interface HazopAction {
  id: number;
  data: HazopActionData;
  status: ActionStatus;
  dueDate: Date;
  closedAt?: Date;
  HazopStudyId: number;
  ownerId: number;
  closedById?: number;
  createdAt: Date;
  updatedAt: Date;
}

/**
 * Chat message for AI assistant
 */
export interface ChatMessage {
  role: "user" | "assistant";
  content: string;
  timestamp: Date;
}

/**
 * Study context for AI chat
 */
export interface StudyContext {
  studyType: StudyType;
  processType: ProcessType;
  facilityName: string;
  processDescription: string;
}

/**
 * Analysis progress tracking
 */
export interface AnalysisProgress {
  current: number;
  total: number;
  currentNode: string;
}

/**
 * Wizard state for SmartHAZOP component
 */
export interface WizardState {
  currentStep: number;
  studyType: StudyType | null;
  formData: Partial<HazopStudyData>;
  generatedNodes: HazopNode[];
  generatedHazards: HazidHazard[];
  analysisProgress: AnalysisProgress;
  chatOpen: boolean;
  chatHistory: ChatMessage[];
}

/**
 * Study list filters
 */
export interface StudyFilters {
  studyType: "all" | StudyType;
  status: "all" | StudyStatus;
  processType: string;
}

/**
 * Dashboard statistics
 */
export interface DashboardStats {
  totalStudies: number;
  overdueActions: number;
  studiesByType: {
    hazop: number;
    hazid: number;
  };
  riskDistribution: {
    low: number;
    medium: number;
    high: number;
    critical: number;
  };
}
