import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import UploadScreen from './components/UploadScreen';
import AgentConfig from './components/AgentConfig';
import LiveProcessing from './components/LiveProcessing';
import ResultsDashboard from './components/ResultsDashboard';
import ExecutiveDashboard from './components/ExecutiveDashboard';

import { Agent, AgentType, PatientRecord, FeedbackInsightResult, ExperienceMonitoringResult, ComplaintTriageResult, AnalyticsAgentResult, CombinedInsight } from './types';
import { INITIAL_PATIENT_RECORDS } from './data';
import { 
  analyzeFeedbackInsight, 
  analyzeExperienceMonitoring, 
  analyzeComplaintTriage, 
  analyzeHealthcareAnalytics,
  generateCombinedInsights 
} from './analyzer';

import { 
  Briefcase, 
  UploadCloud, 
  Bot, 
  CheckCircle, 
  AlertCircle, 
  Heart, 
  ArrowRight,
  ShieldAlert,
  UserCheck
} from 'lucide-react';

const INITIAL_AGENTS: Agent[] = [
  {
    id: 'feedback',
    name: 'Patient Feedback Insight Agent',
    role: 'Sentiment & Trend Expert',
    description: 'Specializes in identifying recurring themes in patient testimonials and qualitative survey data using advanced NLP.',
    avatar: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBiX5v352C3taku1CCRhZj1TibbGfGNO-mtj9aO3M_6DGQ997N_Pfk9vZKOziHWSBj2-mCJnU0E2Mj_njXaTAgks59zKovcb0hdLre1OfRMfNEmF___Nwy5CoYeLsB68ASGQKCSO348JUjcKRxKzyEs89HD1x3vEJSijLI6b5zk8SrkUguRDbtTajtIRXcoDPKTIub9nHJev5FhHeJw2_bfa7n_4tu74npMUskN5hBv-2P50T97PYY-GWOS4K6IE8l0AdlF41P02XwN',
    status: 'Selected',
    progress: 0,
    currentStep: 'Awaiting deployment',
    config: { focusArea: 'All Issues', riskSensitivity: 'Standard', limitRows: 15 },
    steps: [
      'Scanning input CSV columns',
      'Classifying primary comment themes',
      'Running Sentiment NLP mapping',
      'Assessing operational failures',
      'Formulating quality prescriptions'
    ]
  },
  {
    id: 'monitoring',
    name: 'Experience Monitoring Agent',
    role: 'Quality Assurance Co-pilot',
    description: 'Tracks satisfaction scores, flags linguistic ADA/accessibility gaps, and computes healthcare risk matrices.',
    avatar: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBSgSqNvzOyrWqnwbmc5YvMzyQZ7B4MLBxu6t7iKty-dYfERfdZTohHhy5O5s2BZKCN4XhcG-BKuzkRmDlCbAYGuZXUekIRKzs-Orh-ioldDgNVcud2ijr_3W14F2_yRCMD_IcygwL1etIeU9jgIvOTssHwzDg9aN5sed1lA9TxjYhwSW96ahs2KWoq6AiSl6ChOMv5tLyGNzAEN2Wgvv5PBgwp4Ww3CA0zZJ5umrdh6yrgTZW0TgmxQHgLNVQLkj1BK-n5ev-NQwhz',
    status: 'Selected',
    progress: 0,
    currentStep: 'Awaiting deployment',
    config: { focusArea: 'All Issues', riskSensitivity: 'Standard', limitRows: 15 },
    steps: [
      'Establishing control baselines',
      'Identifying secondary thematic overlaps',
      'Evaluating ADA physical access barriers',
      'Scoring structural regulatory exposure',
      'Synthesizing executive summaries'
    ]
  },
  {
    id: 'triage',
    name: 'Complaint Triage Agent',
    role: 'Risk Mitigation Specialist',
    description: 'Prioritizes patient complaints across 4 severity levels, routes to clinical boards, and triggers safety escalations.',
    avatar: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBaaKyW08lFamER4Bj635zquvOMmqA22m9ZsFBTpt8A0Ka3D046O5Vg17RuoVuREcm7ErzCtpHKRgHCbG1sEl3FyjHiuv_tDGCcPJUpSLjMVKhAhfyDebUtTEI4jvvU4OQyf33veuD-Oq7MmVqOoVhWCsM4-oPrtE2iY4T-nS-1dUKFi9T2YppqpjeOt_e_FJmTiPyNnrXGR28UL7TK0abBGB_d4jOJtm0GZSYIlIvAL97mVW-W0rZzF-oZZzR0RdPvpUtlzpInjHnj',
    status: 'Selected',
    progress: 0,
    currentStep: 'Awaiting deployment',
    config: { focusArea: 'All Issues', riskSensitivity: 'Standard', limitRows: 15 },
    steps: [
      'Mapping complaint category keys',
      'Evaluating narrative severity rating (L1-L4)',
      'Running Patient Safety risk checks',
      'Formulating clinical routing path',
      'Compiling escalation referral dispatch'
    ]
  },
  {
    id: 'analytics',
    name: 'Healthcare Analytics Agent',
    role: 'Executive Intelligence Architect',
    description: 'Consolidates all agent outputs to visualize service line ratings, hidden organizational problems, and AI risk traps.',
    avatar: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAB6Ikx0FcxUDaNfr82Bxh9IE4QhPAMAaFi1UUMCtYzKW97f1Q1HBk7E9suW4ZLAgnc1fbmtmMe0aJL-6zA3rGAYj5_up54wLl6zYRWGKdi499htT6s5bsirna9HhF7m-XelWpGEIroriP0GqdCB1VerPkWgFMqv1MaTjRmlfwcySK5L7w9uuQm_obwg9Hkl6731OO0fAU8olpg-79Boj9sPU5aD9yxggBIWsHWQ9FDRmnWnjLx8hEZQHNsXjqAUKG9f1VDVY6cRd2n',
    status: 'Selected',
    progress: 0,
    currentStep: 'Awaiting deployment',
    config: { focusArea: 'All Issues', riskSensitivity: 'Standard', limitRows: 15 },
    steps: [
      'Consolidating multi-agent datasets',
      'Aggregating average service ratings',
      'Mapping keyword cloud distribution matrix',
      'Isolating hidden service bottlenecks',
      'Finalizing executive co-pilot report'
    ]
  }
];

export default function App() {
  const [activeTab, setActiveTab] = useState<string>('office');
  
  // Data State: Start loaded with synthetic dataset to enable instant play!
  const [records, setRecords] = useState<PatientRecord[]>(INITIAL_PATIENT_RECORDS);
  const [agents, setAgents] = useState<Agent[]>(INITIAL_AGENTS);
  
  // Analytical outputs
  const [feedbackResults, setFeedbackResults] = useState<FeedbackInsightResult[]>([]);
  const [monitoringResults, setMonitoringResults] = useState<ExperienceMonitoringResult[]>([]);
  const [triageResults, setTriageResults] = useState<ComplaintTriageResult[]>([]);
  const [analyticsResult, setAnalyticsResult] = useState<AnalyticsAgentResult | null>(null);
  const [combinedInsights, setCombinedInsights] = useState<CombinedInsight[]>([]);

  // Simulation Logs
  const [activeLogs, setActiveLogs] = useState<Record<AgentType, string[]>>({
    feedback: [],
    monitoring: [],
    triage: [],
    analytics: []
  });

  const datasetLoaded = records.length > 0;
  const isPipelineProcessing = agents.some(a => a.status === 'Processing');
  const selectedAgentsCount = agents.filter(a => a.status === 'Selected' || a.status === 'Processing' || a.status === 'Completed').length;

  // Real-time Parallel Processing Simulation Ticker
  useEffect(() => {
    if (!isPipelineProcessing) return;

    const interval = setInterval(() => {
      setAgents(prevAgents => {
        let allDone = true;
        const updated = prevAgents.map(agent => {
          if (agent.status !== 'Processing') return agent;
          
          allDone = false;
          const nextProgress = agent.progress + Math.floor(Math.random() * 12) + 5;
          const isFinished = nextProgress >= 100;
          
          // Determine active step index
          const stepIndex = Math.min(
            Math.floor((nextProgress / 100) * agent.steps.length),
            agent.steps.length - 1
          );
          const currentStep = agent.steps[stepIndex];

          // Push logging messages row by row
          const mockRowId = `PT-100${1 + Math.floor((nextProgress / 100) * 15)}`;
          let newLog = '';
          if (nextProgress < 25) {
            newLog = `Init stream: Checking data types for row ${mockRowId}...`;
          } else if (nextProgress < 50) {
            newLog = `Linguistic NLP scan: Mapping theme anchors on ${mockRowId}...`;
          } else if (nextProgress < 75) {
            newLog = `Risk matrix lookup: Executing Title VI / ADA checklist for ${mockRowId}...`;
          } else if (nextProgress < 95) {
            newLog = `Prescription dispatch: Compiling routing department refer for ${mockRowId}...`;
          } else {
            newLog = `Analysis completed successfully for row range 1-15. Saved ledger.`;
          }

          setActiveLogs(logs => {
            const agentLogs = [...logs[agent.id]];
            if (agentLogs.length === 0 || agentLogs[agentLogs.length - 1] !== newLog) {
              agentLogs.push(newLog);
            }
            return { ...logs, [agent.id]: agentLogs.slice(-20) }; // keep last 20 lines
          });

          return {
            ...agent,
            progress: isFinished ? 100 : nextProgress,
            currentStep: isFinished ? 'Task completed successfully' : currentStep,
            status: isFinished ? 'Completed' : 'Processing'
          };
        });

        // If all agents are completed, compile results!
        if (allDone) {
          clearInterval(interval);
          finalizeAnalysis();
        }

        return updated;
      });
    }, 1200);

    return () => clearInterval(interval);
  }, [isPipelineProcessing]);

  // finalize and run real rules-based NLP functions over dataset
  const finalizeAnalysis = () => {
    // Check which agents were actually active to compile their results
    const activeIds = agents.filter(a => a.progress === 100).map(a => a.id);
    
    if (activeIds.includes('feedback')) {
      setFeedbackResults(analyzeFeedbackInsight(records));
    }
    if (activeIds.includes('monitoring')) {
      setMonitoringResults(analyzeExperienceMonitoring(records));
    }
    if (activeIds.includes('triage')) {
      setTriageResults(analyzeComplaintTriage(records));
    }
    if (activeIds.includes('analytics')) {
      setAnalyticsResult(analyzeHealthcareAnalytics(records));
    }

    setCombinedInsights(generateCombinedInsights(records));
  };

  // Select or Activate an agent
  const toggleAgentSelected = (id: AgentType) => {
    setAgents(prev => prev.map(a => {
      if (a.id === id) {
        return {
          ...a,
          status: a.status === 'Selected' ? 'Idle' : 'Selected'
        };
      }
      return a;
    }));
  };

  const updateAgentConfig = (id: AgentType, key: string, value: any) => {
    setAgents(prev => prev.map(a => {
      if (a.id === id) {
        return {
          ...a,
          config: {
            ...a.config,
            [key]: value
          }
        };
      }
      return a;
    }));
  };

  // Launch pipeline
  const startAnalysisPipeline = () => {
    // Clear logs first
    setActiveLogs({
      feedback: [],
      monitoring: [],
      triage: [],
      analytics: []
    });

    setAgents(prev => prev.map(a => {
      if (a.status === 'Selected') {
        return {
          ...a,
          status: 'Processing',
          progress: 0,
          currentStep: 'Initializing task container...'
        };
      }
      return a;
    }));
    setActiveTab('live');
  };

  // Cancel/Restart commands
  const cancelAgent = (id: AgentType) => {
    setAgents(prev => prev.map(a => {
      if (a.id === id) {
        return { ...a, status: 'Idle', progress: 0, currentStep: 'Task cancelled by user.' };
      }
      return a;
    }));
    setActiveLogs(logs => ({
      ...logs,
      [id]: [...logs[id], 'Task cancelled by supervisor. Idle state.']
    }));
  };

  const restartAgent = (id: AgentType) => {
    setAgents(prev => prev.map(a => {
      if (a.id === id) {
        return { ...a, status: 'Processing', progress: 0, currentStep: 'Re-initializing core task...' };
      }
      return a;
    }));
    setActiveLogs(logs => ({
      ...logs,
      [id]: []
    }));
  };

  const injectError = (id: AgentType) => {
    setAgents(prev => prev.map(a => {
      if (a.id === id) {
        return { ...a, status: 'Error', currentStep: 'System Failure: API Timeout (Simulated)' };
      }
      return a;
    }));
    setActiveLogs(logs => ({
      ...logs,
      [id]: [...logs[id], 'Error [API Timeout]: Connection to clinical vector database lost. Click RETRY to restart container.']
    }));
  };

  const rerunAll = () => {
    setAgents(prev => prev.map(a => ({
      ...a,
      status: 'Selected',
      progress: 0,
      currentStep: 'Awaiting deployment'
    })));
    setFeedbackResults([]);
    setMonitoringResults([]);
    setTriageResults([]);
    setAnalyticsResult(null);
    setCombinedInsights([]);
    setActiveTab('office');
  };

  const clearSelection = () => {
    setAgents(prev => prev.map(a => ({ ...a, status: 'Idle' })));
  };

  const selectAllAgents = () => {
    setAgents(prev => prev.map(a => ({ ...a, status: 'Selected' })));
  };

  // Handle human triage override approval
  const approveTriageDecision = (rowId: string, decision: 'approve' | 'modify' | 'escalate', notes: string) => {
    setTriageResults(prev => prev.map(tr => {
      if (tr.rowId === rowId) {
        return {
          ...tr,
          userApproved: true,
          userDecision: decision,
          userNotes: notes
        };
      }
      return tr;
    }));
  };

  const completeCombinedAction = (id: string) => {
    setCombinedInsights(prev => prev.map(ci => {
      if (ci.id === id) {
        // can adjust or mark completed
      }
      return ci;
    }));
  };

  const serviceLines: string[] = Array.from(new Set(records.map(r => r.serviceLine))) as string[];

  return (
    <div className="flex flex-col min-h-screen font-sans bg-background text-on-surface">
      
      {/* Top Navigation Frame */}
      <Navbar 
        activeTab={activeTab} 
        setActiveTab={setActiveTab} 
        datasetLoaded={datasetLoaded} 
      />

      {/* Main Container */}
      <main className="flex-grow pt-24 pb-32 px-6 md:px-10 max-w-7xl mx-auto w-full space-y-12">
        
        {/* TAB 1: Virtual Office Landing Page */}
        {activeTab === 'office' && (
          <div className="space-y-12 animate-fadeIn">
            
            {/* Landing Hero Area */}
            <header className="space-y-4">
              <span className="text-[10px] font-mono font-bold text-primary uppercase tracking-widest bg-primary/5 px-3 py-1 rounded border border-primary/10">
                Alexandria Collaborative Workspace
              </span>
              <h1 className="font-serif text-4xl md:text-5xl text-on-surface font-bold tracking-tight leading-tight max-w-4xl">
                Behavioral Healthcare AI Agent Portal
              </h1>
              <p className="text-on-surface-variant font-sans text-lg max-w-2xl leading-relaxed">
                A secure multi-agent workspace for Patient Experience Intelligence. Connect raw clinical narratives directly with specialized agents to generate operational safety insights.
              </p>
            </header>

            {/* Quick Upload Action Bar */}
            <div className="bg-white p-6 rounded-xl border border-outline-variant/15 flex flex-col md:flex-row justify-between items-start md:items-center gap-6 shadow-sm">
              <div className="flex gap-4 items-center">
                <div className="w-12 h-12 bg-primary/5 rounded-full flex items-center justify-center text-primary">
                  <UploadCloud className="w-6 h-6" />
                </div>
                <div>
                  <h4 className="font-serif font-bold text-on-surface text-base">Active Narrative Dataset</h4>
                  <p className="text-xs text-on-surface-variant mt-0.5">
                    {datasetLoaded 
                      ? `Alexandria Standard CSV Loaded (${records.length} de-identified patient files)` 
                      : 'No active clinical data source found. Load a template or CSV file.'
                    }
                  </p>
                </div>
              </div>

              <div className="flex gap-3">
                <button
                  onClick={() => setActiveTab('upload')}
                  className="bg-primary hover:bg-primary-container text-white text-xs font-label uppercase tracking-widest font-bold px-5 py-3 rounded shadow-sm transition-all active:scale-95 cursor-pointer"
                >
                  Configure Intake Files
                </button>
                {datasetLoaded && (
                  <button
                    onClick={() => setActiveTab('config')}
                    className="border border-outline-variant/60 text-on-surface-variant hover:bg-surface-container-high text-xs font-label uppercase tracking-widest font-bold px-5 py-3 rounded transition-all cursor-pointer"
                  >
                    Set Task Sensitivities
                  </button>
                )}
              </div>
            </div>

            {/* Four-Room Virtual-Office Grid */}
            <section className="space-y-6">
              <div className="flex justify-between items-end border-b border-outline-variant/15 pb-4">
                <div>
                  <h2 className="font-serif text-2xl font-bold text-on-surface">The Clinician Suites</h2>
                  <p className="text-xs text-on-surface-variant font-sans mt-0.5">Click any room card below to configure parameters or view analysis logs.</p>
                </div>
                
                <div className="flex gap-3">
                  <button 
                    onClick={selectAllAgents}
                    className="text-xs text-primary font-semibold hover:underline"
                  >
                    Select All Rooms
                  </button>
                  <span className="text-on-surface-variant/30">|</span>
                  <button 
                    onClick={clearSelection}
                    className="text-xs text-on-surface-variant hover:text-on-surface font-semibold"
                  >
                    Deselect All
                  </button>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                {agents.map((agent) => {
                  const isSelected = agent.status === 'Selected' || agent.status === 'Processing' || agent.status === 'Completed';
                  const isProcessing = agent.status === 'Processing';
                  const isCompleted = agent.status === 'Completed';
                  const isError = agent.status === 'Error';

                  return (
                    <div 
                      key={agent.id}
                      onClick={() => {
                        // Open corresponding screen
                        if (isCompleted) {
                          setActiveTab('results');
                        } else {
                          setActiveTab('config');
                        }
                      }}
                      className="bg-white rounded-xl overflow-hidden group shadow-sm hover:shadow-md transition-all duration-300 border border-outline-variant/15 flex flex-col cursor-pointer hover:border-primary/30"
                    >
                      {/* Room Visual Backing */}
                      <div className="relative h-60 overflow-hidden shrink-0">
                        <img 
                          alt={agent.name} 
                          className={`w-full h-full object-cover transition-transform duration-1000 ${
                            isProcessing ? 'scale-105 saturate-110' : 'group-hover:scale-105'
                          }`}
                          src={agent.avatar}
                          referrerPolicy="no-referrer"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/30 to-transparent" />
                        
                        {/* Live Activity State overlay */}
                        <div className="absolute bottom-4 left-4 flex items-center gap-2">
                          <span className={`w-2.5 h-2.5 rounded-full ${
                            isProcessing 
                              ? 'bg-amber-400 animate-pulse' 
                              : isCompleted 
                                ? 'bg-emerald-400' 
                                : isError 
                                  ? 'bg-rose-500' 
                                  : 'bg-white/40'
                          }`} />
                          
                          <span className="text-white font-mono text-[10px] uppercase tracking-widest font-bold">
                            {isProcessing ? 'Analyzing Stream...' : isCompleted ? 'Task Compiled' : agent.status}
                          </span>
                        </div>

                        {/* Room Selection Box */}
                        <div 
                          className="absolute top-4 right-4"
                          onClick={(e) => {
                            e.stopPropagation();
                            toggleAgentSelected(agent.id);
                          }}
                        >
                          <span className={`w-6 h-6 rounded flex items-center justify-center border-2 transition-all ${
                            isSelected 
                              ? 'bg-primary border-primary text-white' 
                              : 'border-white/45 bg-black/20 text-transparent hover:border-white'
                          }`}>
                            ✓
                          </span>
                        </div>
                      </div>

                      {/* Room Information */}
                      <div className="p-6 flex-grow flex flex-col justify-between space-y-4">
                        <div className="space-y-2">
                          <div className="flex justify-between items-start">
                            <div>
                              <h3 className="font-serif text-lg font-bold text-on-surface group-hover:text-primary transition-colors">
                                {agent.name}
                              </h3>
                              <p className="text-[10px] font-mono text-on-surface-variant uppercase tracking-wider leading-none mt-0.5">
                                {agent.role}
                              </p>
                            </div>
                          </div>
                          
                          <p className="text-xs text-on-surface-variant leading-relaxed font-sans">
                            {agent.description}
                          </p>
                        </div>

                        {/* Progress readout or controls */}
                        <div className="pt-4 border-t border-outline-variant/10 flex justify-between items-center text-xs font-sans text-on-surface-variant">
                          <span className="font-semibold text-primary">
                            {isCompleted ? 'Outputs ledger active' : 'Click to configure'}
                          </span>
                          
                          {isSelected && (
                            <div className="flex items-center gap-2">
                              <span className="w-24 bg-surface-container h-1 rounded-full overflow-hidden block">
                                <span className="bg-primary h-full block" style={{ width: `${agent.progress}%` }} />
                              </span>
                              <span className="font-mono text-[10px] font-bold">{agent.progress}%</span>
                            </div>
                          )}
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </section>
          </div>
        )}

        {/* TAB 2: Data Upload and Validation Screen */}
        {activeTab === 'upload' && (
          <UploadScreen 
            records={records}
            onDatasetLoaded={(recs) => setRecords(recs)}
            onClearDataset={() => {
              setRecords([]);
              setFeedbackResults([]);
              setMonitoringResults([]);
              setTriageResults([]);
              setAnalyticsResult(null);
              setCombinedInsights([]);
            }}
          />
        )}

        {/* TAB 3: Agent Configuration Screen */}
        {activeTab === 'config' && (
          <AgentConfig 
            agents={agents}
            toggleAgentSelected={toggleAgentSelected}
            updateAgentConfig={updateAgentConfig}
            datasetLoaded={datasetLoaded}
            onStartAnalysis={startAnalysisPipeline}
          />
        )}

        {/* TAB 4: Live Processing Screen */}
        {activeTab === 'live' && (
          <LiveProcessing 
            agents={agents}
            activeLogs={activeLogs}
            onCancelAgent={cancelAgent}
            onRestartAgent={restartAgent}
            onInjectError={injectError}
            onRerunAll={rerunAll}
            onViewResults={() => setActiveTab('results')}
          />
        )}

        {/* TAB 5: Agent Results Dashboard */}
        {activeTab === 'results' && (
          <ResultsDashboard 
            agents={agents}
            feedbackResults={feedbackResults}
            monitoringResults={monitoringResults}
            triageResults={triageResults}
            serviceLines={serviceLines}
            onApproveTriage={approveTriageDecision}
          />
        )}

        {/* TAB 6: Combined Executive Dashboard */}
        {activeTab === 'executive' && (
          <ExecutiveDashboard 
            analytics={analyticsResult}
            combinedInsights={combinedInsights}
            onActionComplete={completeCombinedAction}
          />
        )}

      </main>

      {/* Execution Panel (Sticky Bottom Bar when agents are selected) */}
      {selectedAgentsCount > 0 && activeTab === 'office' && (
        <div className="fixed bottom-0 left-0 w-full bg-white/95 backdrop-blur-md border-t border-outline-variant/15 z-40 shadow-xl animate-slideUp">
          <div className="max-w-7xl mx-auto px-6 md:px-10 py-5 flex flex-col md:flex-row justify-between items-center gap-4">
            <div className="flex items-center gap-4">
              <div className="w-10 h-10 rounded bg-primary/10 flex items-center justify-center text-primary shrink-0">
                <Bot className="w-5 h-5" />
              </div>
              <div>
                <span className="font-serif text-lg text-on-surface font-bold">
                  {selectedAgentsCount} Clinician Suite{selectedAgentsCount === 1 ? '' : 's'} Ready
                </span>
                <p className="text-xs text-on-surface-variant font-sans">
                  The clinical intelligence pipeline will execute on loaded patient narratives.
                </p>
              </div>
            </div>
            
            <div className="flex gap-3 w-full md:w-auto">
              <button 
                onClick={clearSelection}
                className="px-5 py-2 text-on-surface-variant hover:text-on-surface text-xs font-label uppercase tracking-widest font-bold transition-colors cursor-pointer"
              >
                Clear Suites
              </button>
              
              <button
                onClick={startAnalysisPipeline}
                disabled={!datasetLoaded}
                className={`flex-grow md:flex-grow-0 bg-primary hover:bg-primary-container text-white px-8 py-3 rounded font-label text-xs uppercase tracking-widest font-bold flex items-center justify-center gap-2 transition-all active:scale-95 shadow ${
                  datasetLoaded ? 'cursor-pointer' : 'cursor-not-allowed opacity-50'
                }`}
              >
                Launch Pipeline
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Editorial Footer */}
      <footer className="w-full py-12 bg-white border-t border-outline-variant/10 text-on-surface-variant font-sans text-xs">
        <div className="max-w-7xl mx-auto px-6 md:px-10 flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="space-y-1">
            <span className="font-serif text-base font-bold text-primary">Alexandria Behavioral Health</span>
            <p className="text-[10px] text-on-surface-variant/70 leading-none">Continuous Quality Assessment &amp; Ethics Board Sandbox</p>
          </div>
          
          <div className="flex gap-6 font-label uppercase tracking-widest font-semibold text-[10px]">
            <a className="hover:text-primary transition-colors" href="#">Documentation</a>
            <a className="hover:text-primary transition-colors" href="#">HIPAA Compliance</a>
            <a className="hover:text-primary transition-colors" href="#">Support Desk</a>
          </div>

          <div className="text-right text-[10px] text-on-surface-variant/50">
            &copy; 2026 Behavioral Healthcare AI. Premium Intelligence. All rights reserved.
          </div>
        </div>
      </footer>

    </div>
  );
}
