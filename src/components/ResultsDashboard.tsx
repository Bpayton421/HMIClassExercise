import React, { useState } from 'react';
import { 
  Agent, 
  FeedbackInsightResult, 
  ExperienceMonitoringResult, 
  ComplaintTriageResult 
} from '../types';
import { 
  Search, 
  SlidersHorizontal, 
  Download, 
  ChevronDown, 
  ChevronUp, 
  User, 
  Clock, 
  FileText, 
  ShieldAlert, 
  UserCheck, 
  AlertOctagon,
  Languages,
  Accessibility,
  HeartHandshake,
  CheckCircle
} from 'lucide-react';

interface ResultsDashboardProps {
  agents: Agent[];
  feedbackResults: FeedbackInsightResult[];
  monitoringResults: ExperienceMonitoringResult[];
  triageResults: ComplaintTriageResult[];
  serviceLines: string[];
  onApproveTriage: (rowId: string, decision: 'approve' | 'modify' | 'escalate', notes: string) => void;
}

export default function ResultsDashboard({
  agents,
  feedbackResults,
  monitoringResults,
  triageResults,
  serviceLines,
  onApproveTriage,
}: ResultsDashboardProps) {

  const [activeTab, setActiveTab] = useState<'feedback' | 'monitoring' | 'triage'>('feedback');
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedServiceLine, setSelectedServiceLine] = useState('All');
  const [selectedSentiment, setSelectedSentiment] = useState('All');
  
  // State for expanded rows
  const [expandedRows, setExpandedRows] = useState<Record<string, boolean>>({});
  
  // Custom states for interactive Human Triage overrides
  const [triageNotes, setTriageNotes] = useState<Record<string, string>>({});

  const toggleRow = (rowId: string) => {
    setExpandedRows(prev => ({ ...prev, [rowId]: !prev[rowId] }));
  };

  // Filter helpers
  const matchesSearchAndFilters = (comment: string, serviceLine: string, sentiment: string) => {
    const matchesSearch = comment.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesService = selectedServiceLine === 'All' || serviceLine === selectedServiceLine;
    const matchesSentiment = selectedSentiment === 'All' || sentiment === selectedSentiment;
    return matchesSearch && matchesService && matchesSentiment;
  };

  // Filtered lists
  const filteredFeedback = feedbackResults.filter(r => {
    const originalRow = feedbackResults.find(fr => fr.rowId === r.rowId);
    return matchesSearchAndFilters(r.comment, '', r.sentiment);
  });

  const filteredMonitoring = monitoringResults.filter(r => 
    matchesSearchAndFilters(r.comment, '', r.sentiment)
  );

  const filteredTriage = triageResults.filter(r => {
    const matchingMonitoring = monitoringResults.find(mr => mr.rowId === r.rowId);
    const sentiment = matchingMonitoring ? matchingMonitoring.sentiment : 'Neutral';
    return matchesSearchAndFilters(r.comment, '', sentiment);
  });

  // Export CSV Helper
  const handleExport = (type: string) => {
    let headers: string[] = [];
    let rows: string[][] = [];
    let filename = '';

    if (type === 'feedback') {
      headers = ['Row ID', 'Patient Name', 'Theme', 'Sentiment', 'Operational Issue', 'Risk or Bias Concern', 'Recommended Action'];
      rows = feedbackResults.map(r => [r.rowId, r.patientName, r.theme, r.sentiment, r.operationalIssue, r.riskBiasConcern, r.recommendedAction]);
      filename = 'alexandria_feedback_insight_outputs.csv';
    } else if (type === 'monitoring') {
      headers = ['Row ID', 'Patient Name', 'Theme', 'Sentiment', 'Risk Level', 'Operational Issue', 'Equity Concern', 'Recommendation', 'Executive Summary'];
      rows = monitoringResults.map(r => [r.rowId, r.patientName, r.theme, r.sentiment, r.riskLevel, r.operationalIssue, r.equityAccessibilityConcern, r.managerialRecommendation, r.executiveSummary]);
      filename = 'alexandria_experience_monitoring_outputs.csv';
    } else {
      headers = ['Row ID', 'Patient Name', 'Category', 'Severity Level', 'Recommended Routing', 'Escalation Priority', 'Human Review Requirement', 'Executive Summary'];
      rows = triageResults.map(r => [r.rowId, r.patientName, r.primaryCategory, r.severityLevel, r.recommendedDepartment, r.escalationPriority, r.humanReviewStatus, r.executiveSummary]);
      filename = 'alexandria_complaint_triage_outputs.csv';
    }

    const csvContent = [
      headers.join(','),
      ...rows.map(row => row.map(cell => `"${String(cell).replace(/"/g, '""')}"`).join(','))
    ].join('\n');

    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.setAttribute('href', url);
    link.setAttribute('download', filename);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const activeAgent = agents.find(a => a.id === activeTab);
  const isAgentAvailable = activeAgent && (activeAgent.status === 'Completed' || feedbackResults.length > 0);

  return (
    <div className="space-y-8 animate-fadeIn max-w-7xl mx-auto">
      {/* Editorial Header */}
      <div className="border-b border-outline-variant/15 pb-6 flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h1 className="font-serif text-4xl text-on-surface font-bold tracking-tight mb-2">
            AI Agent Results Ledger
          </h1>
          <p className="text-on-surface-variant font-sans text-lg max-w-2xl leading-relaxed">
            Review detailed clinical outcomes and practical managerial actions generated by each isolated agent. Switch views using the tabular controller.
          </p>
        </div>
        
        {isAgentAvailable && (
          <button
            onClick={() => handleExport(activeTab)}
            className="bg-primary hover:bg-primary-container text-white text-xs font-label uppercase tracking-widest font-bold px-5 py-3 rounded shadow-sm transition-all active:scale-95 cursor-pointer flex items-center gap-2"
          >
            <Download className="w-4 h-4" />
            Export Agent CSV
          </button>
        )}
      </div>

      {/* Tab Switcher & Filters */}
      <div className="space-y-4">
        {/* Tab switcher */}
        <div className="flex border-b border-outline-variant/15">
          <button
            onClick={() => setActiveTab('feedback')}
            className={`px-6 py-3 font-label text-xs uppercase tracking-widest font-bold border-b-2 transition-all ${
              activeTab === 'feedback'
                ? 'text-primary border-primary bg-primary/5'
                : 'text-on-surface-variant border-transparent hover:text-primary'
            }`}
          >
            1. Patient Feedback Insight
          </button>
          <button
            onClick={() => setActiveTab('monitoring')}
            className={`px-6 py-3 font-label text-xs uppercase tracking-widest font-bold border-b-2 transition-all ${
              activeTab === 'monitoring'
                ? 'text-primary border-primary bg-primary/5'
                : 'text-on-surface-variant border-transparent hover:text-primary'
            }`}
          >
            2. Experience Monitoring
          </button>
          <button
            onClick={() => setActiveTab('triage')}
            className={`px-6 py-3 font-label text-xs uppercase tracking-widest font-bold border-b-2 transition-all ${
              activeTab === 'triage'
                ? 'text-primary border-primary bg-primary/5'
                : 'text-on-surface-variant border-transparent hover:text-primary'
            }`}
          >
            3. Complaint Triage Desk
          </button>
        </div>

        {/* Global Filter Bar */}
        <div className="bg-white p-4 rounded-lg border border-outline-variant/10 flex flex-col md:flex-row gap-4 items-center">
          <div className="relative flex-grow w-full md:w-auto">
            <Search className="w-4 h-4 text-on-surface-variant absolute left-3 top-3" />
            <input
              type="text"
              placeholder="Search patient narratives or keywords..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full bg-surface-container-low border border-outline-variant/40 rounded pl-9 pr-4 py-2 text-xs text-on-surface focus:outline-none focus:border-primary font-sans"
            />
          </div>
          
          <div className="flex gap-3 w-full md:w-auto shrink-0">
            <select
              value={selectedSentiment}
              onChange={(e) => setSelectedSentiment(e.target.value)}
              className="bg-white border border-outline-variant/60 rounded p-2 text-xs text-on-surface focus:outline-none focus:border-primary font-sans"
            >
              <option value="All">All Sentiments</option>
              <option value="Positive">Positive</option>
              <option value="Negative">Negative</option>
              <option value="Mixed">Mixed</option>
            </select>
          </div>
        </div>
      </div>

      {/* Main Results Board */}
      {!isAgentAvailable ? (
        <div className="bg-surface-container-low rounded-xl border border-outline-variant/10 p-12 text-center max-w-md mx-auto space-y-4">
          <FileText className="w-12 h-12 text-on-surface-variant/40 mx-auto" />
          <h3 className="font-serif text-lg font-bold text-on-surface">No Results Compiled</h3>
          <p className="text-xs text-on-surface-variant leading-relaxed">
            This agent has not completed its task yet. Please go to the <b>Virtual Office</b> or <b>Task Configuration</b> tab and launch the analysis pipeline.
          </p>
        </div>
      ) : (
        <div className="space-y-6">
          
          {/* Active Agent Meta Specs */}
          <div className="bg-surface-container-lowest p-4 rounded-lg border border-outline-variant/10 flex justify-between items-center text-xs">
            <div className="flex gap-2 items-center text-on-surface-variant font-sans">
              <Clock className="w-4 h-4 text-primary" />
              <span>Analysis Finalized: <b>Just Now</b></span>
              <span>•</span>
              <span className="font-semibold text-primary">{activeAgent?.name} Engine v2.1</span>
            </div>
            
            <div className="text-[10px] font-mono text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded font-bold uppercase tracking-wider">
              Verification Approved
            </div>
          </div>

          {/* TAB 1: Patient Feedback Insight Agent */}
          {activeTab === 'feedback' && (
            <div className="bg-white rounded-xl border border-outline-variant/15 overflow-hidden shadow-sm">
              <div className="overflow-x-auto custom-scrollbar">
                <table className="w-full text-left border-collapse text-xs">
                  <thead>
                    <tr className="bg-surface-container-low border-b border-outline-variant/15 text-on-surface-variant font-semibold uppercase tracking-wider">
                      <th className="px-6 py-4 font-label">Patient Record</th>
                      <th className="px-6 py-4 font-label">Narrative Topic (Theme)</th>
                      <th className="px-6 py-4 font-label">Sentiment</th>
                      <th className="px-6 py-4 font-label">Detected Process Bottleneck</th>
                      <th className="px-6 py-4 font-label">Compliance / Equity Warning</th>
                      <th className="px-6 py-4 font-label">Actionable Next Step</th>
                      <th className="px-4 py-4 font-label">Reasoning</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-outline-variant/10">
                    {filteredFeedback.map((r) => {
                      const isExpanded = !!expandedRows[r.rowId];
                      return (
                        <React.Fragment key={r.rowId}>
                          <tr className="hover:bg-surface-container-lowest transition-colors">
                            <td className="px-6 py-4">
                              <div className="font-serif font-bold text-on-surface">{r.patientName}</div>
                              <div className="text-[10px] font-mono font-bold text-primary mt-0.5">{r.rowId}</div>
                            </td>
                            
                            <td className="px-6 py-4 font-sans font-medium text-on-surface">
                              <span className="bg-surface-container px-2.5 py-1 rounded text-on-surface-variant border border-outline-variant/10">
                                {r.theme}
                              </span>
                            </td>

                            <td className="px-6 py-4">
                              <span className={`px-2 py-0.5 rounded-full text-[10px] font-mono font-bold uppercase ${
                                r.sentiment === 'Positive' 
                                  ? 'bg-emerald-50 text-emerald-700 border border-emerald-200' 
                                  : r.sentiment === 'Negative'
                                    ? 'bg-rose-50 text-rose-700 border border-rose-200'
                                    : 'bg-amber-50 text-amber-700 border border-amber-200'
                              }`}>
                                {r.sentiment}
                              </span>
                            </td>

                            <td className="px-6 py-4 font-sans text-on-surface-variant leading-relaxed max-w-xs">
                              {r.operationalIssue}
                            </td>

                            <td className="px-6 py-4 max-w-xs">
                              {r.riskBiasConcern !== 'No significant risk or bias concerns identified.' ? (
                                <div className="flex gap-1.5 items-start text-rose-700 bg-rose-50/50 p-2 rounded border border-rose-100 font-sans leading-relaxed text-[11px]">
                                  <ShieldAlert className="w-4 h-4 shrink-0 text-rose-600" />
                                  <span>{r.riskBiasConcern}</span>
                                </div>
                              ) : (
                                <span className="text-on-surface-variant/40 font-sans italic">None Flagged</span>
                              )}
                            </td>

                            <td className="px-6 py-4 font-sans font-medium text-primary max-w-xs leading-relaxed">
                              {r.recommendedAction}
                            </td>

                            <td className="px-4 py-4 text-center">
                              <button 
                                onClick={() => toggleRow(r.rowId)}
                                className="p-1 hover:bg-surface-container rounded text-on-surface-variant"
                              >
                                {isExpanded ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
                              </button>
                            </td>
                          </tr>

                          {isExpanded && (
                            <tr className="bg-surface-container-lowest">
                              <td colSpan={7} className="px-8 py-4 border-t border-b border-outline-variant/10">
                                <div className="space-y-3 font-sans text-xs">
                                  <div className="bg-surface-container-low p-3 rounded border border-outline-variant/10 text-on-surface leading-relaxed italic">
                                    &ldquo;{r.comment}&rdquo;
                                  </div>
                                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-2">
                                    <div className="space-y-1">
                                      <span className="text-[10px] font-mono font-bold text-on-surface-variant uppercase tracking-wider">
                                        Clinical NLP Logic &amp; Reasoning
                                      </span>
                                      <p className="text-on-surface-variant leading-relaxed text-[11px]">
                                        {r.reasoning}
                                      </p>
                                    </div>
                                    <div className="space-y-1">
                                      <span className="text-[10px] font-mono font-bold text-on-surface-variant uppercase tracking-wider">
                                        Suggested Quality Improvement Action
                                      </span>
                                      <p className="text-on-surface-variant leading-relaxed text-[11px]">
                                        Enact immediate operational review mapping to <b>{r.theme}</b> checklists. Monitor outpatient transit safety within 30-day reporting windows.
                                      </p>
                                    </div>
                                  </div>
                                </div>
                              </td>
                            </tr>
                          )}
                        </React.Fragment>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* TAB 2: Patient Experience Monitoring Agent */}
          {activeTab === 'monitoring' && (
            <div className="space-y-6">
              {filteredMonitoring.map((r) => (
                <div 
                  key={r.rowId}
                  className="bg-white rounded-xl border border-outline-variant/15 p-6 shadow-sm space-y-4 hover:border-primary/20 transition-all"
                >
                  {/* Header Row */}
                  <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-3 border-b border-outline-variant/10 pb-4">
                    <div className="flex gap-3 items-center">
                      <div className="w-10 h-10 bg-primary/5 rounded-full flex items-center justify-center text-primary font-serif font-bold text-sm">
                        {r.patientName.split(' ')[0][0]}
                      </div>
                      <div>
                        <h3 className="font-serif text-base font-bold text-on-surface">{r.patientName}</h3>
                        <div className="flex gap-2 items-center text-[10px] font-mono text-on-surface-variant mt-0.5">
                          <span>Row ID: <b className="text-primary">{r.rowId}</b></span>
                          <span>•</span>
                          <span>Theme: <b className="text-on-surface">{r.theme}</b></span>
                        </div>
                      </div>
                    </div>

                    <div className="flex gap-2 shrink-0">
                      <span className={`px-2.5 py-0.5 rounded text-[10px] font-mono font-bold uppercase tracking-wider ${
                        r.riskLevel === 'High Risk'
                          ? 'bg-rose-50 text-rose-700 border border-rose-200'
                          : r.riskLevel === 'Moderate Risk'
                            ? 'bg-amber-50 text-amber-700 border border-amber-200'
                            : 'bg-emerald-50 text-emerald-700 border border-emerald-200'
                      }`}>
                        {r.riskLevel}
                      </span>
                      <span className={`px-2.5 py-0.5 rounded text-[10px] font-mono font-bold uppercase tracking-wider ${
                        r.sentiment === 'Positive' 
                          ? 'bg-emerald-50 text-emerald-700 border border-emerald-200' 
                          : r.sentiment === 'Negative'
                            ? 'bg-rose-50 text-rose-700 border border-rose-200'
                            : 'bg-amber-50 text-amber-700 border border-amber-200'
                      }`}>
                        {r.sentiment}
                      </span>
                    </div>
                  </div>

                  {/* Comment Bubble */}
                  <div className="text-xs font-sans italic text-on-surface bg-surface-container-low p-4 rounded border border-outline-variant/5 leading-relaxed">
                    &ldquo;{r.comment}&rdquo;
                  </div>

                  {/* Outputs mapping to agent structure */}
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-2 font-sans text-xs text-on-surface-variant">
                    <div className="space-y-1.5">
                      <span className="text-[10px] font-mono font-bold text-on-surface uppercase tracking-wider block">
                        Linguistic / Structural Reasoning
                      </span>
                      <p className="leading-relaxed text-[11px]">{r.reasoning}</p>
                      {r.secondaryThemes && r.secondaryThemes.length > 0 && (
                        <div className="pt-2">
                          <span className="text-[9px] font-mono font-bold text-on-surface-variant uppercase tracking-wider block">
                            Secondary Trends
                          </span>
                          <div className="flex gap-1.5 mt-1">
                            {r.secondaryThemes.map(t => (
                              <span key={t} className="bg-surface-container px-2 py-0.5 rounded text-[9px] font-medium text-on-surface">
                                {t}
                              </span>
                            ))}
                          </div>
                        </div>
                      )}
                    </div>

                    <div className="space-y-1.5">
                      <span className="text-[10px] font-mono font-bold text-on-surface uppercase tracking-wider block">
                        Operational Failure Analysis
                      </span>
                      <p className="leading-relaxed text-[11px] font-medium text-on-surface">{r.operationalIssue}</p>
                      
                      <div className="pt-2">
                        <span className="text-[9px] font-mono font-bold text-on-surface-variant uppercase tracking-wider block flex items-center gap-1">
                          <Accessibility className="w-3.5 h-3.5 text-tertiary" />
                          Equity &amp; Accessibility Audit
                        </span>
                        <p className={`leading-relaxed text-[11px] mt-1 ${r.equityAccessibilityConcern !== 'None identified.' ? 'text-rose-700 font-medium' : ''}`}>
                          {r.equityAccessibilityConcern}
                        </p>
                      </div>
                    </div>

                    <div className="space-y-1.5 bg-primary/5 p-4 rounded border border-primary/10">
                      <span className="text-[10px] font-mono font-bold text-primary uppercase tracking-wider block">
                        Managerial Prescription
                      </span>
                      <p className="leading-relaxed text-[11px] font-semibold text-primary">{r.managerialRecommendation}</p>
                      
                      <div className="pt-3 border-t border-primary/10 mt-3">
                        <span className="text-[9px] font-mono font-bold text-primary uppercase tracking-wider block">
                          Executive Synthesis
                        </span>
                        <p className="leading-relaxed text-[10px] text-on-surface-variant mt-1">
                          {r.executiveSummary}
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* TAB 3: Complaint Triage Desk */}
          {activeTab === 'triage' && (
            <div className="space-y-6">
              
              {/* Informative triage banner */}
              <div className="bg-amber-50/50 p-4 rounded-lg border border-amber-100 flex gap-3 items-start text-xs font-sans text-amber-900 leading-relaxed">
                <ShieldAlert className="w-5 h-5 text-amber-600 shrink-0 mt-0.5" />
                <div>
                  <h4 className="font-bold">Human-in-the-Loop Triage Checkpoints</h4>
                  <p className="text-amber-800 mt-1">
                    To satisfy compliance and safety constraints, high-risk flags automatically mandate a clinical manager review. Clinicians can enter supervisory notes, override priorities, or escalate files below.
                  </p>
                </div>
              </div>

              <div className="space-y-6">
                {filteredTriage.map((r) => {
                  const isHighRisk = r.severityLevel === 'LEVEL 4 – Critical' || r.severityLevel === 'LEVEL 3 – High';
                  return (
                    <div 
                      key={r.rowId}
                      className={`bg-white rounded-xl border p-6 shadow-sm space-y-6 transition-all ${
                        isHighRisk 
                          ? 'border-rose-200 hover:border-rose-400' 
                          : 'border-outline-variant/15 hover:border-primary/20'
                      }`}
                    >
                      {/* Grid header specs */}
                      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 border-b border-outline-variant/10 pb-4">
                        <div className="flex gap-3 items-center">
                          <div className={`w-10 h-10 rounded-lg flex items-center justify-center text-white font-bold font-mono text-sm ${
                            r.severityLevel === 'LEVEL 4 – Critical'
                              ? 'bg-rose-700'
                              : r.severityLevel === 'LEVEL 3 – High'
                                ? 'bg-rose-500'
                                : r.severityLevel === 'LEVEL 2 – Moderate'
                                  ? 'bg-amber-500'
                                  : 'bg-emerald-500'
                          }`}>
                            L{r.severityLevel.match(/\d/)?.[0] || '1'}
                          </div>
                          
                          <div>
                            <h3 className="font-serif text-base font-bold text-on-surface">
                              Patient Complaint Triage: {r.patientName}
                            </h3>
                            <div className="flex gap-2 items-center text-[10px] font-mono text-on-surface-variant mt-0.5">
                              <span>Row ID: <b className="text-primary">{r.rowId}</b></span>
                              <span>•</span>
                              <span>Primary Category: <b className="text-on-surface">{r.primaryCategory}</b></span>
                            </div>
                          </div>
                        </div>

                        {/* Badges */}
                        <div className="flex gap-2 shrink-0">
                          <span className={`px-2.5 py-0.5 rounded text-[10px] font-mono font-bold uppercase tracking-wider ${
                            r.escalationPriority === 'Immediate'
                              ? 'bg-rose-100 text-rose-800'
                              : r.escalationPriority === 'Priority'
                                ? 'bg-amber-100 text-amber-800'
                                : 'bg-emerald-100 text-emerald-800'
                          }`}>
                            {r.escalationPriority} Escalation
                          </span>

                          <span className={`px-2.5 py-0.5 rounded text-[10px] font-mono font-bold uppercase tracking-wider ${
                            r.humanReviewStatus === 'Human Review Required'
                              ? 'bg-rose-600 text-white font-bold'
                              : r.humanReviewStatus === 'Human Review Recommended'
                                ? 'bg-amber-50 text-amber-700 border border-amber-200'
                                : 'bg-gray-100 text-gray-700'
                          }`}>
                            {r.humanReviewStatus}
                          </span>
                        </div>
                      </div>

                      {/* Complaint comment block */}
                      <div className="text-xs font-sans italic text-on-surface bg-surface-container-low p-4 rounded border border-outline-variant/5 leading-relaxed">
                        &ldquo;{r.comment}&rdquo;
                      </div>

                      {/* Grid analysis details */}
                      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 font-sans text-xs text-on-surface-variant">
                        
                        {/* Column 1: Justification & Categories */}
                        <div className="space-y-2">
                          <span className="text-[10px] font-mono font-bold text-on-surface uppercase tracking-wider block">
                            Severity Level &amp; Justification
                          </span>
                          <p className="font-semibold text-on-surface">{r.severityLevel}</p>
                          <p className="leading-relaxed text-[11px]">{r.severityJustification}</p>
                          
                          {r.secondaryCategories && r.secondaryCategories.length > 0 && (
                            <div className="pt-2">
                              <span className="text-[9px] font-mono font-bold text-on-surface-variant uppercase tracking-wider block">
                                Secondary Tag Categories
                              </span>
                              <div className="flex gap-1.5 mt-1">
                                {r.secondaryCategories.map(c => (
                                  <span key={c} className="bg-surface-container px-2 py-0.5 rounded text-[9px] font-medium text-on-surface">
                                    {c}
                                  </span>
                                ))}
                              </div>
                            </div>
                          )}
                        </div>

                        {/* Column 2: Risk Flags & Routing */}
                        <div className="space-y-2">
                          <span className="text-[10px] font-mono font-bold text-on-surface uppercase tracking-wider block">
                            Identified Risk Flags
                          </span>
                          <div className="flex flex-wrap gap-1.5">
                            {r.riskFlags.map(flag => (
                              <span 
                                key={flag} 
                                className={`px-2 py-0.5 rounded text-[10px] font-mono font-bold ${
                                  flag.includes('Safety') || flag.includes('Clinical')
                                    ? 'bg-rose-50 text-rose-700 border border-rose-200'
                                    : flag.includes('Compliance') || flag.includes('Privacy')
                                      ? 'bg-purple-50 text-purple-700 border border-purple-200'
                                      : 'bg-amber-50 text-amber-700 border border-amber-200'
                                }`}
                              >
                                {flag}
                              </span>
                            ))}
                          </div>

                          <div className="pt-2 space-y-1">
                            <span className="text-[9px] font-mono font-bold text-on-surface-variant uppercase tracking-wider block">
                              Automated Referral Routing
                            </span>
                            <p className="font-semibold text-primary">{r.recommendedDepartment}</p>
                          </div>
                        </div>

                        {/* Column 3: Interactive human oversight form */}
                        <div className="bg-surface-container-low p-4 rounded-lg border border-outline-variant/10 space-y-3">
                          <span className="text-[10px] font-mono font-bold text-on-surface uppercase tracking-wider block flex items-center gap-1">
                            <UserCheck className="w-4 h-4 text-primary" />
                            Supervisor Approval Desk
                          </span>

                          {r.userApproved ? (
                            <div className="bg-emerald-50 border border-emerald-200 p-3 rounded text-emerald-900 space-y-1 animate-fadeIn">
                              <div className="font-bold flex items-center gap-1 text-[11px]">
                                <CheckCircle className="w-3.5 h-3.5 text-emerald-600" />
                                Action Approved &amp; Routed
                              </div>
                              {r.userNotes && (
                                <p className="text-[10px] italic text-emerald-800">
                                  Notes: &ldquo;{r.userNotes}&rdquo;
                                </p>
                              )}
                              <p className="text-[9px] text-emerald-700 font-mono">
                                Decision: {r.userDecision?.toUpperCase()}
                              </p>
                            </div>
                          ) : (
                            <div className="space-y-3">
                              <textarea
                                placeholder="Add custom notes, override departments, or specify action plans..."
                                value={triageNotes[r.rowId] || ''}
                                onChange={(e) => setTriageNotes(prev => ({ ...prev, [r.rowId]: e.target.value }))}
                                className="w-full bg-white border border-outline-variant/60 rounded p-2 text-[10px] text-on-surface focus:outline-none focus:border-primary font-sans h-12"
                              />
                              
                              <div className="flex gap-2">
                                <button
                                  onClick={() => onApproveTriage(r.rowId, 'approve', triageNotes[r.rowId] || '')}
                                  className="flex-1 py-1.5 bg-primary hover:bg-primary-container text-white text-[10px] font-mono font-bold rounded transition-all cursor-pointer"
                                >
                                  Approve
                                </button>
                                <button
                                  onClick={() => onApproveTriage(r.rowId, 'escalate', triageNotes[r.rowId] || '')}
                                  className="flex-1 py-1.5 border border-rose-300 text-rose-700 hover:bg-rose-50 text-[10px] font-mono font-bold rounded transition-all cursor-pointer"
                                >
                                  Escalate Compliance
                                </button>
                              </div>
                            </div>
                          )}
                        </div>

                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          )}

        </div>
      )}
    </div>
  );
}
