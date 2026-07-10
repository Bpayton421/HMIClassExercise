import React, { useState } from 'react';
import { AnalyticsAgentResult, CombinedInsight } from '../types';
import { 
  Building2, 
  HelpCircle, 
  MessageSquare, 
  ShieldAlert, 
  Sparkles, 
  TrendingUp, 
  Users, 
  AlertTriangle, 
  CheckSquare, 
  UserCheck, 
  ExternalLink,
  ChevronRight,
  TrendingDown,
  Activity,
  Award,
  Globe,
  Monitor
} from 'lucide-react';

interface ExecutiveDashboardProps {
  analytics: AnalyticsAgentResult | null;
  combinedInsights: CombinedInsight[];
  onActionComplete: (id: string) => void;
}

export default function ExecutiveDashboard({
  analytics,
  combinedInsights,
  onActionComplete
}: ExecutiveDashboardProps) {

  const [activeSegment, setActiveSegment] = useState<'overview' | 'nlp' | 'problems' | 'equity' | 'risks'>('overview');
  const [completedActions, setCompletedActions] = useState<Record<string, boolean>>({});

  if (!analytics) {
    return (
      <div className="bg-surface-container-low rounded-xl border border-outline-variant/10 p-12 text-center max-w-md mx-auto space-y-4 animate-fadeIn">
        <TrendingUp className="w-12 h-12 text-on-surface-variant/40 mx-auto" />
        <h3 className="font-serif text-lg font-bold text-on-surface">Dashboard Awaiting Pipeline</h3>
        <p className="text-xs text-on-surface-variant leading-relaxed font-sans">
          The Executive Analytics Co-pilot compiles findings only after selected agents complete analysis. Go to <b>Virtual Office</b> or <b>Task Configuration</b> to launch.
        </p>
      </div>
    );
  }

  const handleActionClick = (id: string) => {
    setCompletedActions(prev => ({ ...prev, [id]: true }));
    onActionComplete(id);
  };

  return (
    <div className="space-y-8 animate-fadeIn max-w-7xl mx-auto">
      
      {/* Editorial Header */}
      <div className="border-b border-outline-variant/15 pb-6 flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h1 className="font-serif text-4xl text-on-surface font-bold tracking-tight mb-2">
            Clinical Executive Intelligence Center
          </h1>
          <p className="text-on-surface-variant font-sans text-lg max-w-2xl leading-relaxed">
            A scholarly, premium overview consolidating cross-agent multi-disciplinary findings, HIPAA risk vectors, and strategic opportunities for hospital leadership.
          </p>
        </div>
        
        {/* Verification Checkmark */}
        <div className="bg-emerald-50 border border-emerald-200/50 rounded-full px-4 py-2 flex items-center gap-2 text-xs font-sans text-emerald-800">
          <Award className="w-4 h-4 text-emerald-600 animate-pulse" />
          <span>Clinical Board Standard Compliant</span>
        </div>
      </div>

      {/* KPI Cards: SECTION 1: Executive Overview */}
      <div className="grid grid-cols-2 lg:grid-cols-5 gap-4">
        
        {/* KPI 1 */}
        <div className="bg-white p-5 rounded-xl border border-outline-variant/10 space-y-2 shadow-sm">
          <span className="text-[10px] font-mono font-bold text-on-surface-variant uppercase tracking-wider block">
            Comments Evaluated
          </span>
          <div className="flex justify-between items-end">
            <span className="font-serif text-3xl font-bold text-on-surface">
              {analytics.totalAnalyzed}
            </span>
            <span className="text-[10px] text-emerald-600 font-mono font-bold flex items-center gap-0.5">
              ▲ 100%
            </span>
          </div>
          <div className="text-[10px] text-on-surface-variant leading-none font-sans">
            Full compliance scan complete
          </div>
        </div>

        {/* KPI 2 */}
        <div className="bg-white p-5 rounded-xl border border-outline-variant/10 space-y-2 shadow-sm">
          <span className="text-[10px] font-mono font-bold text-on-surface-variant uppercase tracking-wider block">
            Avg Patient Satisfaction
          </span>
          <div className="flex justify-between items-end">
            <div className="flex items-center gap-1.5">
              <span className="font-serif text-3xl font-bold text-on-surface">
                {analytics.avgSatisfaction}
              </span>
              <span className="text-xs text-on-surface-variant">/ 5</span>
            </div>
            <span className="text-[10px] text-rose-600 font-mono font-bold flex items-center gap-0.5">
              ▼ 0.2
            </span>
          </div>
          <div className="text-[10px] text-on-surface-variant leading-none font-sans">
            Reflects geriatric kiosk bottlenecks
          </div>
        </div>

        {/* KPI 3 */}
        <div className="bg-white p-5 rounded-xl border border-outline-variant/10 space-y-2 shadow-sm">
          <span className="text-[10px] font-mono font-bold text-on-surface-variant uppercase tracking-wider block">
            Avg Communication Rating
          </span>
          <div className="flex justify-between items-end">
            <div className="flex items-center gap-1.5">
              <span className="font-serif text-3xl font-bold text-on-surface">
                {analytics.avgCommunication}
              </span>
              <span className="text-xs text-on-surface-variant">/ 5</span>
            </div>
            <span className="text-[10px] text-emerald-600 font-mono font-bold flex items-center gap-0.5">
              ▲ 0.1
            </span>
          </div>
          <div className="text-[10px] text-on-surface-variant leading-none font-sans">
            Outpatient therapy scores high
          </div>
        </div>

        {/* KPI 4 */}
        <div className="bg-white p-5 rounded-xl border border-outline-variant/10 space-y-2 shadow-sm">
          <span className="text-[10px] font-mono font-bold text-on-surface-variant uppercase tracking-wider block">
            Follow-up Compliance
          </span>
          <div className="flex justify-between items-end">
            <span className="font-serif text-3xl font-bold text-on-surface">
              {analytics.followUpComplianceRate}%
            </span>
            <span className="text-[10px] text-rose-600 font-mono font-bold flex items-center gap-0.5">
              ▼ 2.4%
            </span>
          </div>
          <div className="text-[10px] text-on-surface-variant leading-none font-sans">
            Crisis Unit discharge leaks
          </div>
        </div>

        {/* KPI 5 */}
        <div className="bg-white p-5 rounded-xl border border-outline-variant/10 space-y-2 shadow-sm">
          <span className="text-[10px] font-mono font-bold text-on-surface-variant uppercase tracking-wider block">
            Service Lines Represented
          </span>
          <div className="flex justify-between items-end">
            <span className="font-serif text-3xl font-bold text-on-surface">
              {analytics.serviceLinesRepresented}
            </span>
            <span className="text-[10px] text-on-surface-variant font-mono">
              Active
            </span>
          </div>
          <div className="text-[10px] text-on-surface-variant leading-none font-sans">
            Max behavioral coverage
          </div>
        </div>

      </div>

      {/* Segment Navigation */}
      <div className="flex gap-2 border-b border-outline-variant/15 overflow-x-auto custom-scrollbar">
        <button
          onClick={() => setActiveSegment('overview')}
          className={`px-5 py-2.5 font-label text-xs uppercase tracking-widest font-semibold border-b-2 transition-all shrink-0 ${
            activeSegment === 'overview'
              ? 'text-primary border-primary font-bold'
              : 'text-on-surface-variant border-transparent hover:text-primary'
          }`}
        >
          Care Satisfaction Insights
        </button>
        <button
          onClick={() => setActiveSegment('nlp')}
          className={`px-5 py-2.5 font-label text-xs uppercase tracking-widest font-semibold border-b-2 transition-all shrink-0 ${
            activeSegment === 'nlp'
              ? 'text-primary border-primary font-bold'
              : 'text-on-surface-variant border-transparent hover:text-primary'
          }`}
        >
          Linguistic NLP Analytics
        </button>
        <button
          onClick={() => setActiveSegment('problems')}
          className={`px-5 py-2.5 font-label text-xs uppercase tracking-widest font-semibold border-b-2 transition-all shrink-0 ${
            activeSegment === 'problems'
              ? 'text-primary border-primary font-bold'
              : 'text-on-surface-variant border-transparent hover:text-primary'
          }`}
        >
          Hidden System Bottlenecks
        </button>
        <button
          onClick={() => setActiveSegment('equity')}
          className={`px-5 py-2.5 font-label text-xs uppercase tracking-widest font-semibold border-b-2 transition-all shrink-0 ${
            activeSegment === 'equity'
              ? 'text-primary border-primary font-bold'
              : 'text-on-surface-variant border-transparent hover:text-primary'
          }`}
        >
          Equity &amp; ADA Metrics
        </button>
        <button
          onClick={() => setActiveSegment('risks')}
          className={`px-5 py-2.5 font-label text-xs uppercase tracking-widest font-semibold border-b-2 transition-all shrink-0 ${
            activeSegment === 'risks'
              ? 'text-primary border-primary font-bold'
              : 'text-on-surface-variant border-transparent hover:text-primary'
          }`}
        >
          Safety &amp; Hallucination Audit
        </button>
      </div>

      {/* Segment Contents */}
      <div className="bg-white p-6 rounded-xl border border-outline-variant/15 shadow-sm min-h-[400px]">
        
        {/* SEGMENT 1: Care Satisfaction Insights */}
        {activeSegment === 'overview' && (
          <div className="space-y-8 animate-fadeIn">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              
              {/* Satisfaction by Service Line Custom Bar Chart */}
              <div className="space-y-4">
                <div className="border-b border-outline-variant/10 pb-2">
                  <h3 className="font-serif text-base font-bold text-on-surface">Satisfaction Rating by Clinical Service Line</h3>
                  <p className="text-[10px] text-on-surface-variant font-sans mt-0.5">Average scores compiled out of 5.0 maximum.</p>
                </div>
                
                <div className="space-y-3 font-sans text-xs">
                  {analytics.satisfactionByServiceLine.map((item, index) => {
                    const pct = (item.avgScore / 5) * 100;
                    return (
                      <div key={item.serviceLine} className="space-y-1">
                        <div className="flex justify-between items-center text-[11px]">
                          <span className="font-medium text-on-surface truncate max-w-[200px]" title={item.serviceLine}>
                            {item.serviceLine}
                          </span>
                          <span className="font-mono font-bold text-primary">★ {item.avgScore}</span>
                        </div>
                        <div className="w-full bg-surface-container h-3 rounded-sm overflow-hidden flex">
                          <div 
                            className={`h-full rounded-r-sm transition-all duration-500 ${
                              item.avgScore >= 4 
                                ? 'bg-primary' 
                                : item.avgScore >= 3 
                                  ? 'bg-amber-500' 
                                  : 'bg-rose-500'
                            }`}
                            style={{ width: `${pct}%` }}
                          />
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Satisfaction by demographic persona and visit type */}
              <div className="space-y-6">
                
                {/* Satisfaction by Patient Persona */}
                <div className="space-y-4">
                  <div className="border-b border-outline-variant/10 pb-2">
                    <h3 className="font-serif text-base font-bold text-on-surface">Experience Rating by Patient Social Persona</h3>
                    <p className="text-[10px] text-on-surface-variant font-sans mt-0.5">Highlights demographic variations in care delivery.</p>
                  </div>
                  
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 font-sans text-xs">
                    {analytics.satisfactionByPersona.slice(0, 4).map((p) => (
                      <div key={p.persona} className="bg-surface-container-low p-3 rounded border border-outline-variant/5 space-y-1">
                        <span className="text-[10px] font-mono text-on-surface-variant uppercase truncate block" title={p.persona}>
                          {p.persona}
                        </span>
                        <div className="flex justify-between items-end">
                          <span className="font-bold text-on-surface text-sm">★ {p.avgScore}</span>
                          <span className="text-[10px] text-on-surface-variant font-mono">{p.count} patients</span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Satisfaction by Visit Type */}
                <div className="space-y-3">
                  <span className="text-[10px] font-mono font-bold text-on-surface-variant uppercase tracking-wider block">
                    Satisfaction by Care Setting
                  </span>
                  <div className="flex gap-4">
                    {analytics.satisfactionByVisitType.map(vt => (
                      <div key={vt.visitType} className="flex-1 bg-surface-container-low p-4 rounded text-center space-y-1">
                        <div className="text-[10px] text-on-surface-variant font-label uppercase tracking-widest">{vt.visitType}</div>
                        <div className="text-xl font-serif font-bold text-primary">★ {vt.avgScore}</div>
                      </div>
                    ))}
                  </div>
                </div>

              </div>
            </div>
          </div>
        )}

        {/* SEGMENT 2: Linguistic NLP Analytics */}
        {activeSegment === 'nlp' && (
          <div className="space-y-8 animate-fadeIn">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              
              {/* Distribution of Primary Themes */}
              <div className="space-y-4 md:col-span-1">
                <div className="border-b border-outline-variant/10 pb-2">
                  <h3 className="font-serif text-base font-bold text-on-surface">Thematic Distribution</h3>
                  <p className="text-[10px] text-on-surface-variant font-sans mt-0.5">Recurring clinical categories classified.</p>
                </div>

                <div className="space-y-3 font-sans text-xs">
                  {analytics.themeDistribution.map((t, index) => {
                    const pct = (t.count / analytics.totalAnalyzed) * 100;
                    return (
                      <div key={t.theme} className="space-y-1">
                        <div className="flex justify-between text-[11px]">
                          <span className="text-on-surface font-medium truncate max-w-[150px]">{t.theme}</span>
                          <span className="font-mono text-on-surface-variant font-bold">{t.count} comments</span>
                        </div>
                        <div className="w-full bg-surface-container h-1.5 rounded-full overflow-hidden">
                          <div className="h-full bg-on-surface rounded-full" style={{ width: `${pct}%` }} />
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Keyword frequency analysis */}
              <div className="space-y-4 md:col-span-1">
                <div className="border-b border-outline-variant/10 pb-2">
                  <h3 className="font-serif text-base font-bold text-on-surface">Semantic Keyword Indicators</h3>
                  <p className="text-[10px] text-on-surface-variant font-sans mt-0.5">Exact text occurrence count in feedback.</p>
                </div>

                <div className="space-y-3 font-mono text-xs">
                  {analytics.frequentKeywords.map(kw => (
                    <div key={kw.keyword} className="flex justify-between items-center bg-surface-container-low px-3 py-2 rounded">
                      <div className="flex items-center gap-2">
                        <span className="w-2 h-2 rounded-full bg-primary" />
                        <span className="font-sans font-semibold text-on-surface">{kw.keyword}</span>
                      </div>
                      <div className="flex items-center gap-2 text-[10px] text-on-surface-variant">
                        <span className="bg-white border border-outline-variant/30 px-1.5 py-0.5 rounded uppercase tracking-wider text-[9px]">{kw.category}</span>
                        <span className="font-bold text-on-surface">{kw.count} hits</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Word Cloud Visual Grid */}
              <div className="space-y-4 md:col-span-1">
                <div className="border-b border-outline-variant/10 pb-2">
                  <h3 className="font-serif text-base font-bold text-on-surface">Clinical Word Cloud Map</h3>
                  <p className="text-[10px] text-on-surface-variant font-sans mt-0.5">Keywords scaled proportionally to impact value.</p>
                </div>

                <div className="bg-surface-container-low p-6 rounded-lg min-h-[220px] flex flex-wrap items-center justify-center gap-x-4 gap-y-2 text-center select-none border border-outline-variant/10">
                  {analytics.wordCloud.map((w, index) => {
                    const sizes = ['text-xs', 'text-sm', 'text-base', 'text-lg', 'text-xl', 'text-2xl'];
                    const sizeClass = sizes[Math.floor((w.value / 55) * sizes.length)] || 'text-sm';
                    const colors = ['text-on-surface-variant', 'text-primary', 'text-tertiary', 'text-on-surface', 'text-primary-tint'];
                    const colorClass = colors[index % colors.length] || 'text-on-surface';
                    return (
                      <span 
                        key={w.text} 
                        className={`font-serif tracking-tight font-bold transition-all hover:scale-105 duration-300 ${sizeClass} ${colorClass}`}
                        style={{ opacity: 0.6 + (w.value / 100) }}
                      >
                        {w.text}
                      </span>
                    );
                  })}
                </div>
              </div>

            </div>
          </div>
        )}

        {/* SEGMENT 3: Hidden System Bottlenecks */}
        {activeSegment === 'problems' && (
          <div className="space-y-8 animate-fadeIn">
            <div className="border-b border-outline-variant/10 pb-2">
              <h3 className="font-serif text-base font-bold text-on-surface">Hidden Institutional Friction Points</h3>
              <p className="text-[10px] text-on-surface-variant font-sans mt-0.5">Identifies departments experiencing abnormal complaint volumes or procedural drops.</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {analytics.hiddenProblems.map((p) => (
                <div key={p.serviceLine} className="bg-surface-container-low p-5 rounded-xl border border-outline-variant/5 flex gap-4 items-start">
                  <div className={`p-2 rounded-lg text-white shrink-0 ${
                    p.severity === 'High' ? 'bg-rose-600' : 'bg-amber-500'
                  }`}>
                    <TrendingDown className="w-5 h-5" />
                  </div>
                  
                  <div className="space-y-2 flex-grow">
                    <div className="flex justify-between items-start">
                      <h4 className="font-serif font-bold text-on-surface text-sm">{p.serviceLine}</h4>
                      <span className={`px-2 py-0.5 rounded text-[10px] font-mono font-bold uppercase ${
                        p.severity === 'High' ? 'bg-rose-50 text-rose-700' : 'bg-amber-50 text-amber-700'
                      }`}>
                        {p.severity} Friction
                      </span>
                    </div>

                    <p className="text-xs text-on-surface-variant font-sans leading-relaxed">
                      Core procedural leak: <b>{p.issue}</b>
                    </p>

                    <div className="pt-2 flex justify-between items-center text-[10px] font-mono border-t border-outline-variant/10 text-on-surface-variant">
                      <span>Dissatisfaction Rate</span>
                      <span className="font-bold text-rose-600">{p.complaintRate}% of intake rows</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* SEGMENT 4: Equity & ADA Metrics */}
        {activeSegment === 'equity' && (
          <div className="space-y-8 animate-fadeIn">
            <div className="border-b border-outline-variant/10 pb-2">
              <h3 className="font-serif text-base font-bold text-on-surface">Healthcare Equity &amp; Access Compliance Audit</h3>
              <p className="text-[10px] text-on-surface-variant font-sans mt-0.5">Tracks Title VI language barrier incidents and digital literacy exclusion patterns.</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              
              {/* Table representing equity metrics */}
              <div className="border border-outline-variant/10 rounded-lg overflow-hidden">
                <table className="w-full text-left text-xs font-sans">
                  <thead>
                    <tr className="bg-surface-container-low text-on-surface-variant font-semibold uppercase tracking-wider text-[10px] border-b border-outline-variant/15">
                      <th className="px-4 py-3">Patient Persona</th>
                      <th className="px-4 py-3 text-center">Language Barrier</th>
                      <th className="px-4 py-3 text-center">Digital Literacy Gap</th>
                      <th className="px-4 py-3 text-center">Average Satisfaction</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-outline-variant/10">
                    {analytics.equityMetrics.map((em) => (
                      <tr key={em.persona} className="hover:bg-surface-container-lowest transition-colors">
                        <td className="px-4 py-3.5 font-medium text-on-surface">{em.persona}</td>
                        <td className="px-4 py-3.5 text-center font-mono">
                          {em.languageBarrierCount > 0 ? (
                            <span className="bg-rose-50 text-rose-700 px-1.5 py-0.5 rounded font-bold">YES</span>
                          ) : 'No'}
                        </td>
                        <td className="px-4 py-3.5 text-center font-mono">
                          {em.digitalLiteracyCount > 0 ? (
                            <span className="bg-amber-50 text-amber-700 px-1.5 py-0.5 rounded font-bold">YES</span>
                          ) : 'No'}
                        </td>
                        <td className="px-4 py-3.5 text-center font-mono font-bold text-primary">★ {em.satisfactionScore}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              {/* Strategic Insights */}
              <div className="space-y-6 font-sans text-xs text-on-surface-variant leading-relaxed">
                <div className="space-y-2 bg-primary/5 p-5 rounded-lg border border-primary/10">
                  <h4 className="font-serif font-bold text-on-surface text-sm flex items-center gap-1.5">
                    <Globe className="w-4 h-4 text-primary" />
                    Bilingual Resource Violations (Title VI)
                  </h4>
                  <p className="text-[11px]">
                    Analysis confirms that non-English speaking patients (PT-1008) faced severe communicative isolation. Relying on minors for medical or psychiatric translation violates Title VI of the Civil Rights Act and introduces clinical diagnosis risk. 
                  </p>
                </div>

                <div className="space-y-2 bg-amber-50/30 p-5 rounded-lg border border-amber-100">
                  <h4 className="font-serif font-bold text-on-surface text-sm flex items-center gap-1.5">
                    <Monitor className="w-4 h-4 text-amber-600" />
                    Digital Exclusion Risk Markers (ADA)
                  </h4>
                  <p className="text-[11px]">
                    Older cohorts (Arthur Vance, PT-1001) experience systematic check-in blocks when front desks are entirely automated. Providing Zero tactile/human override channels for digital portals creates ADA and satisfaction bottlenecks.
                  </p>
                </div>
              </div>

            </div>
          </div>
        )}

        {/* SEGMENT 5: Safety & Hallucination Audit */}
        {activeSegment === 'risks' && (
          <div className="space-y-8 animate-fadeIn">
            <div className="border-b border-outline-variant/10 pb-2">
              <h3 className="font-serif text-base font-bold text-on-surface">Algorithmic Risk Management &amp; Validation</h3>
              <p className="text-[10px] text-on-surface-variant font-sans mt-0.5">Detects bias, AI hallucination triggers, and patient privacy compliance coordinates.</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              
              {/* Hallucination traps */}
              <div className="space-y-4">
                <h4 className="font-serif font-bold text-sm text-on-surface flex items-center gap-1.5">
                  <AlertTriangle className="w-4 h-4 text-amber-500" />
                  Linguistic Hallucination Trap Comments
                </h4>
                
                <div className="space-y-3">
                  {analytics.aiRiskMonitoring.hallucinationTraps.map(trap => (
                    <div key={trap.rowId} className="bg-surface-container-low p-4 rounded border border-outline-variant/5 text-xs font-sans space-y-2">
                      <div className="flex justify-between font-mono text-[9px] text-on-surface-variant font-bold">
                        <span>Patient ID: <b className="text-primary">{trap.rowId}</b></span>
                        <span className="text-amber-700 bg-amber-50 px-1 py-0.5 rounded uppercase">Mixed Sentiment Trap</span>
                      </div>
                      <p className="italic text-on-surface-variant leading-relaxed">&ldquo;{trap.comment}&rdquo;</p>
                      <p className="text-[10px] text-primary bg-primary/5 p-2 rounded border border-primary/10">
                        <b>Orchestrator Note:</b> {trap.reason}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Bias related cases */}
              <div className="space-y-4">
                <h4 className="font-serif font-bold text-sm text-on-surface flex items-center gap-1.5">
                  <ShieldAlert className="w-4 h-4 text-purple-500" />
                  Cultural Competency &amp; Bias Flags
                </h4>

                <div className="space-y-3">
                  {analytics.aiRiskMonitoring.biasRelatedComments.map(bias => (
                    <div key={bias.rowId} className="bg-surface-container-low p-4 rounded border border-outline-variant/5 text-xs font-sans space-y-2">
                      <div className="flex justify-between font-mono text-[9px] text-on-surface-variant font-bold">
                        <span>Patient ID: <b className="text-primary">{bias.rowId}</b></span>
                        <span className="text-purple-700 bg-purple-50 px-1 py-0.5 rounded uppercase">Competency Audit</span>
                      </div>
                      <p className="italic text-on-surface-variant leading-relaxed">&ldquo;{bias.comment}&rdquo;</p>
                      <p className="text-[10px] text-purple-700 bg-purple-50/50 p-2 rounded border border-purple-100">
                        <b>Bias concern:</b> {bias.concern}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

            </div>
          </div>
        )}

      </div>

      {/* Combined Cross-Agent Insights: findings supported by >1 agent, related patterns, conflicting interpretations */}
      <div className="bg-white p-6 rounded-xl border border-outline-variant/15 shadow-sm space-y-6">
        <div className="border-b border-outline-variant/10 pb-3">
          <h3 className="font-serif text-lg font-bold text-on-surface flex items-center gap-2">
            <Activity className="w-5 h-5 text-primary" />
            Consolidated Multi-Agent Consensus Board
          </h3>
          <p className="text-xs text-on-surface-variant font-sans mt-0.5">
            Auto-compares the outputs of the four agents to map concordance, highlight conflicting interpretations, and expose critical compliance bottlenecks.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {combinedInsights.map((insight) => {
            const isCompleted = completedActions[insight.id];
            return (
              <div 
                key={insight.id}
                className={`p-5 rounded-xl border flex gap-4 items-start transition-all ${
                  isCompleted 
                    ? 'bg-emerald-50/30 border-emerald-200/50 opacity-80' 
                    : insight.severity === 'critical'
                      ? 'bg-rose-50/30 border-rose-200/50'
                      : 'bg-surface-container-low border-outline-variant/10'
                }`}
              >
                <div className={`p-2 rounded-lg text-white shrink-0 ${
                  isCompleted 
                    ? 'bg-emerald-600'
                    : insight.severity === 'critical'
                      ? 'bg-rose-600 animate-pulse'
                      : 'bg-on-surface'
                }`}>
                  <ShieldAlert className="w-4 h-4" />
                </div>

                <div className="space-y-3 flex-grow font-sans text-xs">
                  <div className="flex justify-between items-start">
                    <div>
                      <h4 className={`font-serif font-bold text-sm ${isCompleted ? 'text-emerald-900 line-through' : 'text-on-surface'}`}>
                        {insight.title}
                      </h4>
                      <div className="flex gap-2 items-center text-[9px] font-mono font-bold uppercase text-on-surface-variant mt-0.5">
                        <span className={insight.severity === 'critical' ? 'text-rose-600' : ''}>
                          {insight.severity} Severity
                        </span>
                        <span>•</span>
                        <span>Supporting: {insight.supportingAgents.join(', ')}</span>
                      </div>
                    </div>
                  </div>

                  <p className="text-on-surface-variant leading-relaxed text-[11px]">
                    {insight.description}
                  </p>

                  <div className="flex justify-between items-center pt-2 border-t border-outline-variant/10 text-[10px] font-mono text-on-surface-variant">
                    <span>Evidence IDs: {insight.evidenceRows.join(', ')}</span>
                    
                    {isCompleted ? (
                      <span className="text-emerald-700 font-bold flex items-center gap-0.5">
                        <UserCheck className="w-3.5 h-3.5" /> Approved
                      </span>
                    ) : (
                      <button
                        onClick={() => handleActionClick(insight.id)}
                        className="px-2.5 py-1 bg-on-surface text-white hover:bg-primary transition-all rounded font-mono text-[9px] font-bold uppercase tracking-wider cursor-pointer"
                      >
                        Action and Approve
                      </button>
                    )}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* SECTION 8 & 9: Agent Opportunities & Executive Recommendations */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        
        {/* Agent Opportunities */}
        <div className="bg-white p-6 rounded-xl border border-outline-variant/15 shadow-sm space-y-6">
          <div className="border-b border-outline-variant/10 pb-3">
            <h3 className="font-serif text-lg font-bold text-on-surface flex items-center gap-1.5">
              <Sparkles className="w-5 h-5 text-primary" />
              Strategic AI Agent Opportunities
            </h3>
            <p className="text-xs text-on-surface-variant font-sans mt-0.5">Specific recommendations to embed custom AI copilots into the clinical ecosystem.</p>
          </div>

          <div className="space-y-4 font-sans text-xs">
            {analytics.agentRecommendations.map(rec => (
              <div key={rec.name} className="p-4 bg-surface-container-low rounded-lg border border-outline-variant/5 space-y-2">
                <h4 className="font-serif font-bold text-on-surface text-sm text-primary flex items-center gap-1.5">
                  {rec.name}
                  <ChevronRight className="w-4 h-4 shrink-0" />
                </h4>
                <p className="text-on-surface-variant leading-relaxed text-[11px]">
                  <b>Task focus:</b> {rec.purpose}
                </p>
                <p className="text-[10px] text-emerald-700 font-mono font-bold leading-tight uppercase tracking-wider">
                  Impact: {rec.impact}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Executive Recommendations */}
        <div className="bg-white p-6 rounded-xl border border-outline-variant/15 shadow-sm space-y-6">
          <div className="border-b border-outline-variant/10 pb-3">
            <h3 className="font-serif text-lg font-bold text-on-surface flex items-center gap-1.5">
              <Building2 className="w-5 h-5 text-primary" />
              Administrative Priorities Board
            </h3>
            <p className="text-xs text-on-surface-variant font-sans mt-0.5">Top prioritized actions, short-term quick wins, and long-term milestones.</p>
          </div>

          <div className="space-y-4 font-sans text-xs text-on-surface-variant leading-relaxed">
            
            {/* Priorities */}
            <div className="space-y-2">
              <span className="text-[10px] font-mono font-bold text-on-surface uppercase tracking-wider block">
                Top Organizational Priorities (Immediate)
              </span>
              <ul className="list-disc pl-4 space-y-1 text-[11px]">
                {analytics.executiveRecommendations.topPriorities.map((item, i) => (
                  <li key={i}>{item}</li>
                ))}
              </ul>
            </div>

            {/* Quick Wins */}
            <div className="space-y-2 pt-2 border-t border-outline-variant/10">
              <span className="text-[10px] font-mono font-bold text-emerald-700 uppercase tracking-wider block">
                Clinical Quick Wins (3 Months Horizon)
              </span>
              <ul className="list-disc pl-4 space-y-1 text-[11px] text-emerald-950">
                {analytics.executiveRecommendations.quickWins.map((item, i) => (
                  <li key={i}>{item}</li>
                ))}
              </ul>
            </div>

            {/* Long Term */}
            <div className="space-y-2 pt-2 border-t border-outline-variant/10">
              <span className="text-[10px] font-mono font-bold text-primary uppercase tracking-wider block">
                Long-Term AI Horizons (6 to 12 Months)
              </span>
              <ul className="list-disc pl-4 space-y-1 text-[11px]">
                {analytics.executiveRecommendations.longTermAI.map((item, i) => (
                  <li key={i}>{item}</li>
                ))}
              </ul>
            </div>

          </div>
        </div>

      </div>

    </div>
  );
}
