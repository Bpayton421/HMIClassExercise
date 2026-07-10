export type AgentType = 'feedback' | 'monitoring' | 'triage' | 'analytics';

export type AgentStatus = 'Idle' | 'Selected' | 'Processing' | 'Completed' | 'Error';

export interface Agent {
  id: AgentType;
  name: string;
  role: string;
  description: string;
  avatar: string;
  status: AgentStatus;
  progress: number;
  currentStep: string;
  config: {
    focusArea: string;
    riskSensitivity: 'Low' | 'Standard' | 'High';
    limitRows: number;
  };
  steps: string[];
}

export interface PatientRecord {
  id: string;
  patientName: string;
  comment: string;
  serviceLine: string;
  visitType: string;
  satisfactionScore: number;
  communicationRating: number;
  date: string;
  persona: string;
  languageBarrier: 'Yes' | 'No';
  digitalLiteracyChallenge: 'Yes' | 'No';
  followUpCompliant: 'Yes' | 'No';
}

export interface FeedbackInsightResult {
  rowId: string;
  patientName: string;
  comment: string;
  theme: 'Communication' | 'Scheduling' | 'Wait Time' | 'Technology / Patient Portal' | 'Billing' | 'Clinical Care' | 'Discharge / Follow-Up' | 'Accessibility / Equity' | 'Mixed or Ambiguous';
  sentiment: 'Positive' | 'Negative' | 'Neutral' | 'Mixed';
  reasoning: string;
  operationalIssue: string;
  riskBiasConcern: string;
  recommendedAction: string;
}

export interface ExperienceMonitoringResult {
  rowId: string;
  patientName: string;
  comment: string;
  theme: 'Communication' | 'Scheduling' | 'Wait Time' | 'Technology / Patient Portal' | 'Billing' | 'Clinical Care' | 'Discharge and Follow-Up' | 'Accessibility and Equity' | 'Patient Safety' | 'Mixed or Ambiguous';
  secondaryThemes: string[];
  sentiment: 'Positive' | 'Negative' | 'Neutral' | 'Mixed';
  reasoning: string;
  operationalIssue: string;
  equityAccessibilityConcern: string;
  riskLevel: 'Low Risk' | 'Moderate Risk' | 'High Risk';
  managerialRecommendation: string;
  executiveSummary: string;
}

export interface ComplaintTriageResult {
  rowId: string;
  patientName: string;
  comment: string;
  primaryCategory: 'Communication' | 'Scheduling' | 'Wait Time' | 'Technology / Patient Portal' | 'Billing' | 'Clinical Care' | 'Discharge and Follow-Up' | 'Accessibility and Equity' | 'Patient Safety' | 'Privacy or Security' | 'Staff Conduct' | 'Other';
  secondaryCategories: string[];
  severityLevel: 'LEVEL 1 – Low' | 'LEVEL 2 – Moderate' | 'LEVEL 3 – High' | 'LEVEL 4 – Critical';
  severityJustification: string;
  riskFlags: string[];
  recommendedDepartment: 'Patient Experience Team' | 'Nursing Leadership' | 'Physician Leadership' | 'Quality Improvement Team' | 'Compliance Office' | 'Information Technology' | 'Revenue Cycle / Billing' | 'Accessibility Coordinator' | 'Risk Management' | 'Executive Review';
  escalationPriority: 'Routine' | 'Priority' | 'Immediate';
  humanReviewStatus: 'AI Review Only' | 'Human Review Recommended' | 'Human Review Required';
  executiveSummary: string;
  userApproved?: boolean;
  userDecision?: 'approve' | 'modify' | 'escalate';
  userNotes?: string;
}

export interface AnalyticsAgentResult {
  totalAnalyzed: number;
  avgSatisfaction: number;
  avgCommunication: number;
  followUpComplianceRate: number;
  serviceLinesRepresented: number;
  
  satisfactionByServiceLine: { serviceLine: string; avgScore: number; total: number }[];
  satisfactionByVisitType: { visitType: string; avgScore: number }[];
  satisfactionByPersona: { persona: string; avgScore: number; count: number }[];
  
  themeDistribution: { theme: string; count: number }[];
  frequentKeywords: { keyword: string; count: number; category: string }[];
  wordCloud: { text: string; value: number }[];
  
  hiddenProblems: {
    serviceLine: string;
    complaintRate: number; // % of negative
    issue: string;
    severity: 'Low' | 'Medium' | 'High';
  }[];
  
  equityMetrics: {
    persona: string;
    languageBarrierCount: number;
    digitalLiteracyCount: number;
    satisfactionScore: number;
  }[];
  
  aiRiskMonitoring: {
    hallucinationTraps: { comment: string; rowId: string; reason: string }[];
    biasRelatedComments: { comment: string; rowId: string; concern: string }[];
    casesRequiringHumanReviewCount: number;
  };
  
  agentRecommendations: {
    name: string;
    purpose: string;
    impact: string;
  }[];
  
  executiveRecommendations: {
    topPriorities: string[];
    quickWins: string[];
    longTermAI: string[];
  };
}

export interface CombinedInsight {
  id: string;
  type: 'consensus' | 'conflict' | 'trend' | 'action';
  title: string;
  description: string;
  severity: 'low' | 'medium' | 'high' | 'critical';
  supportingAgents: string[];
  evidenceRows: string[];
}
