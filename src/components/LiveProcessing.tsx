import React from 'react';
import { Agent, AgentType } from '../types';
import { Play, Pause, AlertTriangle, CheckCircle, RefreshCw, XCircle, Terminal, HelpCircle } from 'lucide-react';

interface LiveProcessingProps {
  agents: Agent[];
  activeLogs: Record<AgentType, string[]>;
  onCancelAgent: (id: AgentType) => void;
  onRestartAgent: (id: AgentType) => void;
  onInjectError: (id: AgentType) => void;
  onRerunAll: () => void;
  onViewResults: () => void;
}

export default function LiveProcessing({
  agents,
  activeLogs,
  onCancelAgent,
  onRestartAgent,
  onInjectError,
  onRerunAll,
  onViewResults,
}: LiveProcessingProps) {

  const activeProcessing = agents.some(a => a.status === 'Processing');
  const allCompleted = agents.every(a => a.status === 'Completed' || a.status === 'Idle');
  const hasErrors = agents.some(a => a.status === 'Error');

  return (
    <div className="space-y-8 animate-fadeIn max-w-7xl mx-auto">
      {/* Editorial Header */}
      <div className="border-b border-outline-variant/15 pb-6 flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h1 className="font-serif text-4xl text-on-surface font-bold tracking-tight mb-2">
            Active Multi-Agent Pipeline
          </h1>
          <p className="text-on-surface-variant font-sans text-lg max-w-2xl leading-relaxed">
            Witness the clinical agents process patient narratives in parallel. Watch avatars animate under active workloads and review real-time computational logs.
          </p>
        </div>
        
        <div className="flex gap-3">
          {allCompleted && (
            <button
              onClick={onViewResults}
              className="bg-primary hover:bg-primary-container text-white text-xs font-label uppercase tracking-widest font-bold px-6 py-3 rounded shadow-sm transition-all active:scale-95 cursor-pointer"
            >
              Access Results Dashboard
            </button>
          )}
          <button
            onClick={onRerunAll}
            className="border border-outline-variant/60 text-on-surface-variant hover:bg-surface-container-high text-xs font-label uppercase tracking-widest font-bold px-5 py-3 rounded transition-all cursor-pointer flex items-center gap-2"
          >
            <RefreshCw className="w-4 h-4" />
            Reset &amp; Rerun Pipeline
          </button>
        </div>
      </div>

      {/* Shared Activity Overview Card */}
      <div className="bg-white p-6 rounded-xl border border-outline-variant/15 shadow-sm space-y-4">
        <h3 className="font-serif text-lg font-bold text-on-surface flex items-center gap-2">
          <Terminal className="w-5 h-5 text-primary" />
          Multi-Agent Orchestrator Board
        </h3>
        
        <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
          {agents.map(a => (
            <div 
              key={a.id} 
              className="bg-surface-container-low p-4 rounded border border-outline-variant/10 text-center space-y-2"
            >
              <div className="text-[10px] font-mono font-bold text-on-surface-variant uppercase truncate">
                {a.name.replace(' Agent', '')}
              </div>
              
              <div className={`text-xs font-mono font-bold uppercase tracking-wider py-1 rounded ${
                a.status === 'Processing' 
                  ? 'bg-amber-100 text-amber-800 animate-pulse'
                  : a.status === 'Completed'
                    ? 'bg-emerald-100 text-emerald-800'
                    : a.status === 'Error'
                      ? 'bg-rose-100 text-rose-800'
                      : 'bg-gray-100 text-gray-700'
              }`}>
                {a.status}
              </div>

              <div className="text-xs font-sans font-semibold text-on-surface-variant">
                {a.status === 'Idle' ? '-' : `${a.progress}%`}
              </div>
            </div>
          ))}
          
          {/* General Pipeline Overall metric */}
          <div className="bg-primary/5 p-4 rounded border border-primary/10 text-center flex flex-col justify-center items-center">
            <span className="text-[10px] font-mono font-bold text-primary uppercase tracking-wider">
              Pipeline State
            </span>
            <span className="text-lg font-serif font-bold text-primary mt-1">
              {activeProcessing ? 'Processing' : allCompleted ? 'Standby' : 'Awaiting'}
            </span>
          </div>
        </div>
      </div>

      {/* The Four Rooms Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {agents.map((agent) => {
          const isProcessing = agent.status === 'Processing';
          const isCompleted = agent.status === 'Completed';
          const isError = agent.status === 'Error';
          const isSelected = agent.status !== 'Idle';
          
          if (!isSelected) {
            return (
              <div 
                key={agent.id}
                className="bg-surface-container-low/40 rounded-xl border border-outline-variant/10 p-8 flex flex-col items-center justify-center text-center opacity-50 min-h-[300px]"
              >
                <div className="w-16 h-16 bg-surface-container rounded-full flex items-center justify-center text-on-surface-variant/40 mb-4 font-mono font-bold text-lg">
                  Ø
                </div>
                <h4 className="font-serif text-lg font-bold text-on-surface-variant mb-1">
                  {agent.name}
                </h4>
                <p className="text-xs text-on-surface-variant max-w-xs">
                  This room is currently empty. The agent was not included in the active execution pipeline.
                </p>
              </div>
            );
          }

          return (
            <div 
              key={agent.id}
              className={`bg-white rounded-xl border p-6 space-y-6 transition-all duration-500 shadow-sm relative overflow-hidden ${
                isProcessing 
                  ? 'border-amber-400 ring-1 ring-amber-300' 
                  : isError 
                    ? 'border-rose-400 ring-1 ring-rose-300'
                    : 'border-outline-variant/15'
              }`}
            >
              {/* Virtual Office Visual Background Shift */}
              <div className="flex gap-4 items-center">
                {/* Avatar with working glow animation */}
                <div className="relative shrink-0">
                  <img 
                    alt={agent.name} 
                    src={agent.avatar}
                    referrerPolicy="no-referrer"
                    className={`w-16 h-16 rounded-full object-cover border-2 transition-all ${
                      isProcessing 
                        ? 'border-amber-400 scale-105 avatar-working' 
                        : isError
                          ? 'border-rose-400'
                          : 'border-emerald-400'
                    }`}
                  />
                  {isProcessing && (
                    <span className="absolute bottom-0 right-0 w-4 h-4 bg-amber-400 border-2 border-white rounded-full animate-bounce flex items-center justify-center">
                      <span className="w-1.5 h-1.5 bg-white rounded-full animate-ping" />
                    </span>
                  )}
                  {isCompleted && (
                    <span className="absolute bottom-0 right-0 w-4 h-4 bg-emerald-500 border-2 border-white rounded-full flex items-center justify-center">
                      <span className="w-1.5 h-1.5 bg-white rounded-full" />
                    </span>
                  )}
                  {isError && (
                    <span className="absolute bottom-0 right-0 w-4 h-4 bg-rose-500 border-2 border-white rounded-full flex items-center justify-center">
                      <span className="w-1.5 h-1.5 bg-white rounded-full" />
                    </span>
                  )}
                </div>

                {/* Status/Header */}
                <div className="flex-grow">
                  <div className="flex justify-between items-start">
                    <div>
                      <h3 className="font-serif text-lg font-bold text-on-surface">{agent.name}</h3>
                      <p className="text-[10px] font-mono text-on-surface-variant uppercase tracking-wider leading-none">
                        {agent.role}
                      </p>
                    </div>
                    
                    <span className={`text-[10px] font-mono px-2 py-0.5 rounded-full font-bold uppercase ${
                      isProcessing 
                        ? 'bg-amber-100 text-amber-800' 
                        : isCompleted
                          ? 'bg-emerald-100 text-emerald-800'
                          : isError
                            ? 'bg-rose-100 text-rose-800 font-bold'
                            : 'bg-surface-container text-on-surface-variant'
                    }`}>
                      {agent.status}
                    </span>
                  </div>

                  {/* Progress Indicator */}
                  <div className="mt-3 space-y-1">
                    <div className="w-full bg-surface-container h-1.5 rounded-full overflow-hidden">
                      <div 
                        className={`h-full transition-all duration-300 ${
                          isProcessing 
                            ? 'bg-amber-500' 
                            : isError 
                              ? 'bg-rose-500' 
                              : 'bg-emerald-500'
                        }`}
                        style={{ width: `${agent.progress}%` }}
                      />
                    </div>
                    <div className="flex justify-between items-center text-[10px] font-mono text-on-surface-variant">
                      <span>{agent.currentStep}</span>
                      <span>{agent.progress}%</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Logs area simulating live parsing */}
              <div className="bg-on-surface text-surface-container-lowest p-4 rounded-lg font-mono text-[10px] h-32 overflow-y-auto custom-scrollbar space-y-1 flex flex-col justify-end">
                <div className="text-surface-dim/40 border-b border-surface-dim/10 pb-1 mb-1 flex justify-between uppercase">
                  <span>Task Stream CLI</span>
                  <span>Agent v2.1</span>
                </div>
                {activeLogs[agent.id]?.length === 0 ? (
                  <div className="text-surface-dim/30 italic">Initializing safe workspace...</div>
                ) : (
                  activeLogs[agent.id]?.map((log, i) => (
                    <div 
                      key={i} 
                      className={`${
                        log.includes('Error') || log.includes('Failure')
                          ? 'text-rose-400 font-bold'
                          : log.includes('Completed') || log.includes('Finished')
                            ? 'text-emerald-400 font-semibold'
                            : 'text-amber-200'
                      }`}
                    >
                      &gt; {log}
                    </div>
                  ))
                )}
              </div>

              {/* Individual Agent Controls (Cancel, Restart, Inject Error) */}
              <div className="flex gap-2 justify-end border-t border-outline-variant/10 pt-4">
                {isProcessing && (
                  <>
                    <button
                      onClick={() => onInjectError(agent.id)}
                      className="px-3 py-1.5 border border-rose-200 text-rose-700 hover:bg-rose-50 text-[10px] font-mono font-bold rounded transition-all cursor-pointer flex items-center gap-1"
                      title="Simulate a standard API timeout or rate limit error to test recovery structures"
                    >
                      <AlertTriangle className="w-3 h-3" />
                      Inject Error
                    </button>
                    <button
                      onClick={() => onCancelAgent(agent.id)}
                      className="px-3 py-1.5 border border-outline-variant/60 text-on-surface-variant hover:bg-surface-container-high text-[10px] font-mono font-bold rounded transition-all cursor-pointer flex items-center gap-1"
                    >
                      <XCircle className="w-3 h-3" />
                      Cancel
                    </button>
                  </>
                )}

                {isError && (
                  <button
                    onClick={() => onRestartAgent(agent.id)}
                    className="px-4 py-1.5 bg-rose-600 text-white hover:bg-rose-700 text-[10px] font-mono font-bold rounded transition-all cursor-pointer flex items-center gap-1.5 shadow-sm"
                  >
                    <RefreshCw className="w-3 h-3" />
                    Retry Agent
                  </button>
                )}

                {isCompleted && (
                  <div className="text-emerald-600 text-xs font-sans font-semibold flex items-center gap-1">
                    <CheckCircle className="w-4 h-4" />
                    Analysis successfully finalized
                  </div>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
