import React from 'react';
import { Agent, AgentType } from '../types';
import { Sliders, Shield, Brain, AlertCircle, PlayCircle, ToggleLeft, ToggleRight, CheckSquare, Square, Info } from 'lucide-react';

interface AgentConfigProps {
  agents: Agent[];
  toggleAgentSelected: (id: AgentType) => void;
  updateAgentConfig: (id: AgentType, key: string, value: any) => void;
  datasetLoaded: boolean;
  onStartAnalysis: () => void;
}

export default function AgentConfig({ 
  agents, 
  toggleAgentSelected, 
  updateAgentConfig, 
  datasetLoaded, 
  onStartAnalysis 
}: AgentConfigProps) {

  const selectedCount = agents.filter(a => a.status === 'Selected').length;

  return (
    <div className="space-y-8 animate-fadeIn max-w-7xl mx-auto">
      {/* Editorial Header */}
      <div className="border-b border-outline-variant/15 pb-6">
        <h1 className="font-serif text-4xl text-on-surface font-bold tracking-tight mb-2">
          AI Agent Task Configuration
        </h1>
        <p className="text-on-surface-variant font-sans text-lg max-w-3xl leading-relaxed">
          Define the operational sensitivities, focus targets, and parameters for each clinical AI agent prior to spawning the analytical pipeline.
        </p>
      </div>

      {!datasetLoaded && (
        <div className="bg-amber-50 border border-amber-200 text-amber-900 rounded-lg p-5 flex gap-4 items-start">
          <AlertCircle className="w-5 h-5 text-amber-600 mt-0.5 shrink-0" />
          <div>
            <h4 className="font-sans font-bold text-sm leading-tight">No Dataset Active</h4>
            <p className="text-xs text-amber-800 mt-1 leading-relaxed">
              Please navigate to the <b>Data Intake</b> tab and load the standard clinical feedback dataset before you can customize and launch agent configurations.
            </p>
          </div>
        </div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Configurations Column */}
        <div className="lg:col-span-2 space-y-6">
          {agents.map((agent) => {
            const isSelected = agent.status === 'Selected';
            return (
              <div 
                key={agent.id}
                className={`bg-white rounded-xl border transition-all duration-300 overflow-hidden shadow-sm ${
                  isSelected 
                    ? 'border-primary/40 ring-1 ring-primary/10' 
                    : 'border-outline-variant/15 opacity-75 hover:opacity-100'
                }`}
              >
                {/* Agent Header bar */}
                <div className={`px-6 py-4 flex items-center justify-between transition-colors ${
                  isSelected ? 'bg-primary/5' : 'bg-surface-container-low'
                }`}>
                  <div className="flex items-center gap-3">
                    <button 
                      onClick={() => toggleAgentSelected(agent.id)}
                      className="text-primary hover:text-primary-container transition-all"
                    >
                      {isSelected ? (
                        <CheckSquare className="w-5 h-5 fill-primary text-white" />
                      ) : (
                        <Square className="w-5 h-5 text-on-surface-variant" />
                      )}
                    </button>
                    <div>
                      <h3 className="font-serif text-base font-bold text-on-surface">
                        {agent.name}
                      </h3>
                      <p className="text-[10px] font-mono text-on-surface-variant uppercase tracking-wider">
                        {agent.role}
                      </p>
                    </div>
                  </div>
                  
                  <span className={`text-[10px] font-mono px-2 py-0.5 rounded-full font-bold uppercase ${
                    isSelected 
                      ? 'bg-primary text-white' 
                      : 'bg-surface-container text-on-surface-variant'
                  }`}>
                    {isSelected ? 'Selected' : 'Idle'}
                  </span>
                </div>

                {/* Settings body */}
                {isSelected && (
                  <div className="p-6 space-y-6 animate-fadeIn">
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                      
                      {/* Dropdown: Focus Area */}
                      <div className="space-y-2">
                        <label className="text-xs font-label uppercase tracking-widest text-on-surface-variant font-bold block">
                          Analytical Focus
                        </label>
                        <select 
                          value={agent.config.focusArea}
                          onChange={(e) => updateAgentConfig(agent.id, 'focusArea', e.target.value)}
                          className="w-full bg-white border border-outline-variant/60 rounded p-2 text-xs text-on-surface focus:outline-none focus:border-primary font-sans"
                        >
                          <option value="All Issues">Analyze All Comments</option>
                          <option value="Negative Sentiment Only">Negative Sentiment Only</option>
                          <option value="Accessibility & Civil Rights">Accessibility &amp; Civil Rights</option>
                          <option value="Medication Safety">Medication &amp; Safety Risks</option>
                        </select>
                        <p className="text-[10px] text-on-surface-variant leading-relaxed">
                          Filters incoming CSV streams based on targeted semantic keywords.
                        </p>
                      </div>

                      {/* Selector: Risk Sensitivity */}
                      <div className="space-y-2">
                        <label className="text-xs font-label uppercase tracking-widest text-on-surface-variant font-bold block">
                          Risk Severity Gate
                        </label>
                        <div className="flex gap-2">
                          {(['Low', 'Standard', 'High'] as const).map((level) => (
                            <button
                              key={level}
                              type="button"
                              onClick={() => updateAgentConfig(agent.id, 'riskSensitivity', level)}
                              className={`flex-1 py-1.5 rounded text-xs font-mono font-bold border transition-all ${
                                agent.config.riskSensitivity === level
                                  ? 'bg-on-surface text-white border-on-surface'
                                  : 'bg-white text-on-surface-variant border-outline-variant/50 hover:bg-surface-container-high'
                              }`}
                            >
                              {level}
                            </button>
                          ))}
                        </div>
                        <p className="text-[10px] text-on-surface-variant leading-relaxed">
                          Adjusts the sensitivity threshold for medical safety flag escalations.
                        </p>
                      </div>

                      {/* Selector: Row Limit */}
                      <div className="space-y-2">
                        <label className="text-xs font-label uppercase tracking-widest text-on-surface-variant font-bold block">
                          Row Volume Limits
                        </label>
                        <select 
                          value={agent.config.limitRows}
                          onChange={(e) => updateAgentConfig(agent.id, 'limitRows', parseInt(e.target.value))}
                          className="w-full bg-white border border-outline-variant/60 rounded p-2 text-xs text-on-surface focus:outline-none focus:border-primary font-sans"
                        >
                          <option value={5}>Process First 5 Rows (Fast Audit)</option>
                          <option value={10}>Process First 10 Rows (Standard)</option>
                          <option value={15}>Process All 15 Rows (Deep Insights)</option>
                        </select>
                        <p className="text-[10px] text-on-surface-variant leading-relaxed">
                          Controls computational limits to save token bandwidth on dense files.
                        </p>
                      </div>

                    </div>

                    {/* Prompts/Role Summary panel */}
                    <div className="bg-surface-container-lowest p-4 rounded border border-outline-variant/10 text-xs text-on-surface-variant leading-relaxed space-y-2 font-sans">
                      <div className="font-semibold text-on-surface flex items-center gap-1.5">
                        <Brain className="w-4 h-4 text-primary" />
                        Active Agent Prompts &amp; Clinical Context
                      </div>
                      <p className="italic">
                        {agent.id === 'feedback' && '"Classify sentiment, reasoning operational processes, equity, safety, and bias concerns. Present outputs in structured clinical quality improvement tables."'}
                        {agent.id === 'monitoring' && '"Track real-time satisfaction metrics, evaluate accessibility, compute multi-tier risk level matrices, and deliver executive summaries with practical recommendations."'}
                        {agent.id === 'triage' && '"Triage complaints across 4 severity levels. Route immediately to Physician Leadership, Compliance, or Risk Management based on Patient Safety alerts."'}
                        {agent.id === 'analytics' && '"Consolidate all feedback into clinical executive dashboards. Visualize service line ratings, hidden operational problems, language barrier trends, and AI risk traps."'}
                      </p>
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* Start Button & Summary Panel */}
        <div className="space-y-6">
          <div className="bg-white p-6 rounded-xl border border-outline-variant/15 space-y-6 shadow-sm">
            <h3 className="font-serif text-lg font-bold text-on-surface flex items-center gap-2">
              <Sliders className="w-5 h-5 text-primary" />
              Pipeline Summary
            </h3>

            <div className="space-y-4 text-xs font-sans">
              <div className="flex justify-between pb-2 border-b border-outline-variant/10">
                <span className="text-on-surface-variant">Active Agent Handlers</span>
                <span className="font-mono font-bold text-primary">{selectedCount} Selected</span>
              </div>
              <div className="flex justify-between pb-2 border-b border-outline-variant/10">
                <span className="text-on-surface-variant">Target Dataset</span>
                <span className="font-mono font-bold text-on-surface">
                  {datasetLoaded ? 'Alexandria Standard CSV' : 'No Active Dataset'}
                </span>
              </div>
              <div className="flex justify-between pb-2 border-b border-outline-variant/10">
                <span className="text-on-surface-variant">Parallel Execution</span>
                <span className="font-mono font-semibold text-emerald-600 bg-emerald-50 px-1.5 py-0.5 rounded uppercase tracking-wider text-[9px]">
                  Enabled
                </span>
              </div>
            </div>

            <button
              onClick={onStartAnalysis}
              disabled={selectedCount === 0 || !datasetLoaded}
              className={`w-full py-4 rounded font-label text-xs uppercase tracking-widest font-bold flex items-center justify-center gap-2 transition-all ${
                selectedCount > 0 && datasetLoaded
                  ? 'bg-primary text-white hover:bg-primary-container hover:shadow shadow-sm cursor-pointer active:scale-95'
                  : 'bg-surface-container text-on-surface-variant cursor-not-allowed opacity-50'
              }`}
            >
              <PlayCircle className="w-4 h-4" />
              Spawn AI Analysis Pipeline
            </button>

            {selectedCount === 0 && (
              <p className="text-[10px] text-amber-600 font-sans leading-tight text-center">
                Please select at least one healthcare AI agent room above.
              </p>
            )}
          </div>

          <div className="bg-surface-container-lowest p-6 rounded-xl border border-outline-variant/15 space-y-4">
            <h4 className="font-serif text-sm font-bold text-on-surface flex items-center gap-1.5">
              <Shield className="w-4 h-4 text-primary" />
              Responsible Use Mandate
            </h4>
            <p className="text-xs text-on-surface-variant leading-relaxed font-sans">
              Alexandria clinical agents support healthcare administration decision workflows. They do <b>not</b> independently issue medical diagnoses, formulate treatment regimens, or make final HR or legal determinations. All high-risk escalations require licensed clinical officer sign-off.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
