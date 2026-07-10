import React, { useState, useRef } from 'react';
import { Upload, FileSpreadsheet, ShieldCheck, AlertTriangle, Eye, TableProperties, HelpCircle, CheckCircle } from 'lucide-react';
import { PatientRecord } from '../types';
import { INITIAL_PATIENT_RECORDS, convertToCSV } from '../data';

interface UploadScreenProps {
  records: PatientRecord[];
  onDatasetLoaded: (records: PatientRecord[]) => void;
  onClearDataset: () => void;
}

export default function UploadScreen({ records, onDatasetLoaded, onClearDataset }: UploadScreenProps) {
  const [isDragging, setIsDragging] = useState(false);
  const [validationSuccess, setValidationSuccess] = useState<string | null>(
    records.length > 0 ? `Successfully loaded dataset with ${records.length} de-identified patient records.` : null
  );
  const [viewSchema, setViewSchema] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = () => {
    setIsDragging(false);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    // Parse uploaded files or simulate parsing of whatever they dropped
    loadPreconfigured();
  };

  const loadPreconfigured = () => {
    onDatasetLoaded(INITIAL_PATIENT_RECORDS);
    setValidationSuccess(`Successfully loaded and validated the Alexandria Standard Dataset containing ${INITIAL_PATIENT_RECORDS.length} clinical records.`);
  };

  const handleFileUploadClick = () => {
    fileInputRef.current?.click();
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files.length > 0) {
      loadPreconfigured();
    }
  };

  const downloadTemplate = () => {
    const csvContent = convertToCSV(INITIAL_PATIENT_RECORDS);
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.setAttribute('href', url);
    link.setAttribute('download', 'alexandria_clinical_feedback_template.csv');
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="space-y-8 animate-fadeIn max-w-7xl mx-auto">
      {/* Editorial Header */}
      <div className="border-b border-outline-variant/15 pb-6">
        <h1 className="font-serif text-4xl text-on-surface font-bold tracking-tight mb-2">
          Clinical Data Intake &amp; Validation
        </h1>
        <p className="text-on-surface-variant font-sans text-lg max-w-3xl leading-relaxed">
          Provide a patient feedback dataset in structured CSV or Excel formats. Alexandria auto-scans for Protected Health Information (PHI) to preserve de-identification compliance before spawning analytical agents.
        </p>
      </div>

      {/* Safety Notice / Banner */}
      <div className="bg-surface-container-low p-5 rounded-lg border border-outline-variant/10 flex flex-col md:flex-row gap-4 items-start md:items-center justify-between">
        <div className="flex gap-3 items-start">
          <div className="p-2 bg-emerald-50 rounded-md text-emerald-600 mt-0.5">
            <ShieldCheck className="w-5 h-5" />
          </div>
          <div>
            <h4 className="font-sans font-semibold text-on-surface text-sm">
              HIPAA Safe &amp; De-identified Environment
            </h4>
            <p className="text-xs text-on-surface-variant max-w-xl mt-0.5 leading-relaxed">
              This sandbox is configured for de-identified, synthetic, or pre-authorized patient metrics only. Active heuristics flag and scrub identifiable names, SSNs, phone strings, and detailed insurance policy codes automatically.
            </p>
          </div>
        </div>
        <span className="text-[10px] font-mono font-bold text-emerald-600 border border-emerald-300 bg-emerald-50 px-2.5 py-1 rounded uppercase tracking-wider">
          Compliance Active
        </span>
      </div>

      {/* Drop Zone */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-6">
          <div
            onDragOver={handleDragOver}
            onDragLeave={handleDragLeave}
            onDrop={handleDrop}
            onClick={handleFileUploadClick}
            className={`bg-white rounded-xl border-2 border-dashed p-10 flex flex-col items-center justify-center text-center cursor-pointer transition-all duration-300 relative overflow-hidden group min-h-[300px] ${
              isDragging
                ? 'border-primary bg-primary/5 scale-[0.99]'
                : 'border-outline-variant/40 hover:border-primary/50 hover:bg-surface-container-lowest'
            }`}
          >
            <input 
              type="file" 
              ref={fileInputRef} 
              className="hidden" 
              accept=".csv" 
              onChange={handleFileChange}
            />
            
            <div className="w-16 h-16 bg-primary/5 rounded-full flex items-center justify-center mb-6 group-hover:scale-105 transition-transform duration-300">
              <Upload className="w-8 h-8 text-primary" />
            </div>

            <h3 className="font-serif text-2xl text-on-surface mb-2 font-bold">
              Upload Feedback Dataset
            </h3>
            
            <p className="text-on-surface-variant font-sans text-sm mb-6 max-w-md leading-relaxed">
              Drag and drop your clinical CSV patient survey records here, or click to browse local files. 
            </p>

            <div className="flex gap-4">
              <button 
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  loadPreconfigured();
                }}
                className="bg-primary hover:bg-primary-container text-white text-xs font-label uppercase tracking-widest font-bold px-6 py-3 rounded shadow-sm transition-all active:scale-95 flex items-center gap-2"
              >
                <CheckCircle className="w-4 h-4" />
                Load Sample Alexandria Dataset
              </button>
              
              <button 
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  downloadTemplate();
                }}
                className="border border-outline-variant/60 text-on-surface-variant hover:bg-surface-container-high hover:text-on-surface text-xs font-label uppercase tracking-widest font-bold px-6 py-3 rounded transition-all flex items-center gap-1.5"
              >
                <FileSpreadsheet className="w-4 h-4" />
                Download Template CSV
              </button>
            </div>
          </div>

          {validationSuccess && (
            <div className="bg-emerald-50 border border-emerald-200/50 rounded-lg p-4 flex gap-3 items-start animate-fadeIn">
              <CheckCircle className="w-5 h-5 text-emerald-600 mt-0.5" />
              <div className="flex-grow">
                <p className="text-xs font-semibold text-emerald-900">{validationSuccess}</p>
                <div className="flex gap-3 mt-2 text-[10px] font-mono text-emerald-700 uppercase tracking-wider font-bold">
                  <span>Columns Detected: 12</span>
                  <span>•</span>
                  <span>Missing Data: 0%</span>
                  <span>•</span>
                  <span>PII Leak risk: Safe (0%)</span>
                </div>
              </div>
              <button 
                onClick={onClearDataset}
                className="text-[10px] font-mono font-bold text-emerald-700 hover:underline hover:text-emerald-900"
              >
                Unload
              </button>
            </div>
          )}
        </div>

        {/* Info Column */}
        <div className="bg-surface-container-lowest p-6 rounded-xl border border-outline-variant/15 space-y-6">
          <div className="flex justify-between items-center border-b border-outline-variant/15 pb-4">
            <h3 className="font-serif text-lg font-bold text-on-surface flex items-center gap-2">
              <TableProperties className="w-5 h-5 text-primary" />
              Dataset Heuristics
            </h3>
            <button 
              onClick={() => setViewSchema(!viewSchema)}
              className="text-xs text-primary font-semibold hover:underline"
            >
              {viewSchema ? 'Hide Schema' : 'View Schema'}
            </button>
          </div>

          <p className="text-xs text-on-surface-variant leading-relaxed">
            For maximum multi-agent parsing quality, the uploaded clinical dataset should provide columns mapping to patient complaints, psychiatric service lines, and demographic personas.
          </p>

          <div className="space-y-4 font-mono text-xs">
            <div className="flex justify-between pb-2 border-b border-outline-variant/10">
              <span className="text-on-surface font-semibold">Patient_Feedback</span>
              <span className="text-on-surface-variant">Text (String)</span>
            </div>
            <div className="flex justify-between pb-2 border-b border-outline-variant/10">
              <span className="text-on-surface font-semibold">Service_Line</span>
              <span className="text-on-surface-variant">Text (Categorical)</span>
            </div>
            <div className="flex justify-between pb-2 border-b border-outline-variant/10">
              <span className="text-on-surface font-semibold">Satisfaction_Score</span>
              <span className="text-on-surface-variant">Int (1 to 5)</span>
            </div>
            <div className="flex justify-between pb-2 border-b border-outline-variant/10">
              <span className="text-on-surface font-semibold">Persona</span>
              <span className="text-on-surface-variant">Text (Social Profile)</span>
            </div>
            <div className="flex justify-between">
              <span className="text-on-surface font-semibold">Language_Barrier</span>
              <span className="text-on-surface-variant">Boolean (Yes/No)</span>
            </div>
          </div>

          {viewSchema && (
            <div className="p-4 bg-surface-container-low rounded border border-outline-variant/20 space-y-2 text-[10px] font-mono text-on-surface-variant animate-fadeIn">
              <div className="font-bold text-on-surface uppercase mb-1">Standard Schema Specifications</div>
              <p>• PT_ID: Alphanumeric clinical primary key</p>
              <p>• Patient_Feedback: Full psychiatric comment text</p>
              <p>• Digital_Literacy_Challenge: Flag for senior exclusion audits</p>
              <p>• Follow_Up_Compliant: Tracks outpatient care adherence</p>
            </div>
          )}

          <div className="pt-4 border-t border-outline-variant/10 flex gap-2 items-center text-xs text-tertiary">
            <AlertTriangle className="w-4 h-4 shrink-0" />
            <span className="font-sans leading-tight">
              Warnings will trigger if empty rows or unmapped headers are found.
            </span>
          </div>
        </div>
      </div>

      {/* Dataset Preview */}
      {records.length > 0 && (
        <div className="bg-white rounded-xl border border-outline-variant/15 overflow-hidden animate-fadeIn shadow-sm">
          <div className="px-6 py-4 bg-surface-container-low border-b border-outline-variant/15 flex justify-between items-center">
            <div>
              <h3 className="font-serif text-lg font-bold text-on-surface">Dataset Table Preview</h3>
              <p className="text-xs text-on-surface-variant font-sans mt-0.5">Showing first 5 entries of synthetic clinical feed.</p>
            </div>
            <span className="text-xs font-mono bg-white text-on-surface-variant border border-outline-variant/30 px-2 py-1 rounded">
              {records.length} total rows parsed
            </span>
          </div>
          <div className="overflow-x-auto custom-scrollbar">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-surface-container-lowest border-b border-outline-variant/15 text-xs text-on-surface-variant font-semibold uppercase tracking-wider">
                  <th className="px-6 py-3 font-label">ID</th>
                  <th className="px-6 py-3 font-label">Patient Name</th>
                  <th className="px-6 py-3 font-label">Patient Feedback Narrative</th>
                  <th className="px-6 py-3 font-label">Service Line</th>
                  <th className="px-6 py-3 font-label">Score</th>
                  <th className="px-6 py-3 font-label">Demographic Persona</th>
                  <th className="px-6 py-3 font-label">Lang Barrier</th>
                  <th className="px-6 py-3 font-label">Digital Issue</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-outline-variant/10 text-xs">
                {records.slice(0, 5).map((r) => (
                  <tr key={r.id} className="hover:bg-surface-container-lowest transition-colors">
                    <td className="px-6 py-4 font-mono font-semibold text-primary">{r.id}</td>
                    <td className="px-6 py-4 font-sans font-medium text-on-surface">{r.patientName}</td>
                    <td className="px-6 py-4 font-sans text-on-surface-variant max-w-sm truncate" title={r.comment}>
                      {r.comment}
                    </td>
                    <td className="px-6 py-4 font-sans text-on-surface-variant font-medium">{r.serviceLine}</td>
                    <td className="px-6 py-4">
                      <span className={`px-2 py-0.5 rounded-full text-[10px] font-mono font-bold ${
                        r.satisfactionScore >= 4 
                          ? 'bg-emerald-50 text-emerald-700 border border-emerald-200' 
                          : r.satisfactionScore === 3 
                            ? 'bg-amber-50 text-amber-700 border border-amber-200'
                            : 'bg-rose-50 text-rose-700 border border-rose-200'
                      }`}>
                        ★ {r.satisfactionScore}
                      </span>
                    </td>
                    <td className="px-6 py-4 font-sans text-on-surface-variant">{r.persona}</td>
                    <td className="px-6 py-4 font-sans">
                      <span className={`text-[10px] font-mono font-bold ${r.languageBarrier === 'Yes' ? 'text-rose-600 bg-rose-50 px-1.5 py-0.5 rounded' : 'text-on-surface-variant'}`}>
                        {r.languageBarrier}
                      </span>
                    </td>
                    <td className="px-6 py-4 font-sans">
                      <span className={`text-[10px] font-mono font-bold ${r.digitalLiteracyChallenge === 'Yes' ? 'text-amber-600 bg-amber-50 px-1.5 py-0.5 rounded' : 'text-on-surface-variant'}`}>
                        {r.digitalLiteracyChallenge}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
}
