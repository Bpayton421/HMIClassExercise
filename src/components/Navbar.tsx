import React from 'react';
import { ShieldAlert, Settings, Bell, User } from 'lucide-react';

interface NavbarProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
  datasetLoaded: boolean;
}

export default function Navbar({ activeTab, setActiveTab, datasetLoaded }: NavbarProps) {
  return (
    <nav className="fixed top-0 w-full z-50 bg-white/85 backdrop-blur-md border-b border-outline-variant/15 shadow-sm">
      <div className="flex justify-between items-center h-16 px-6 md:px-10 w-full max-w-7xl mx-auto">
        <div className="flex items-center gap-8">
          <div className="flex items-center gap-2 cursor-pointer" onClick={() => setActiveTab('office')}>
            <span className="font-serif text-xl md:text-2xl text-primary font-bold tracking-tight">
              Alexandria
            </span>
            <span className="font-sans text-xs bg-tertiary-fixed text-on-tertiary-fixed px-2 py-0.5 rounded-full font-semibold tracking-wider uppercase">
              Clinical Portal
            </span>
          </div>
          
          <div className="hidden md:flex gap-8 ml-8">
            <button
              onClick={() => setActiveTab('office')}
              className={`font-label text-xs uppercase tracking-widest font-semibold pb-1 transition-all ${
                activeTab === 'office'
                  ? 'text-primary border-b-2 border-primary'
                  : 'text-on-surface-variant hover:text-primary'
              }`}
            >
              Virtual Office
            </button>
            <button
              onClick={() => setActiveTab('upload')}
              className={`font-label text-xs uppercase tracking-widest font-semibold pb-1 transition-all flex items-center gap-1.5 ${
                activeTab === 'upload'
                  ? 'text-primary border-b-2 border-primary'
                  : 'text-on-surface-variant hover:text-primary'
              }`}
            >
              Data Intake
              {datasetLoaded && (
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
              )}
            </button>
            <button
              onClick={() => setActiveTab('results')}
              className={`font-label text-xs uppercase tracking-widest font-semibold pb-1 transition-all ${
                activeTab === 'results'
                  ? 'text-primary border-b-2 border-primary'
                  : 'text-on-surface-variant hover:text-primary'
              }`}
            >
              Agent Outputs
            </button>
            <button
              onClick={() => setActiveTab('executive')}
              className={`font-label text-xs uppercase tracking-widest font-semibold pb-1 transition-all ${
                activeTab === 'executive'
                  ? 'text-primary border-b-2 border-primary'
                  : 'text-on-surface-variant hover:text-primary'
              }`}
            >
              Executive Insights
            </button>
          </div>
        </div>

        <div className="flex items-center gap-4">
          <div className="hidden lg:flex items-center gap-2 bg-surface-container-low px-3 py-1 rounded text-xs text-on-surface-variant font-mono">
            <ShieldAlert className="w-3.5 h-3.5 text-tertiary" />
            <span>Sandbox Mode: Synthetic PII</span>
          </div>

          <button className="p-2 text-on-surface-variant hover:bg-surface-container-high transition-all rounded-full relative">
            <Bell className="w-5 h-5" />
            <span className="absolute top-1.5 right-1.5 w-1.5 h-1.5 bg-error rounded-full" />
          </button>
          
          <button className="p-2 text-on-surface-variant hover:bg-surface-container-high transition-all rounded-full">
            <Settings className="w-5 h-5" />
          </button>

          <div className="flex items-center gap-2 pl-2 border-l border-outline-variant/30">
            <img 
              alt="Clinician Profile" 
              className="w-8 h-8 rounded-full border border-outline-variant object-cover" 
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuAVJBBp7Dan03rJemF8GDV56B1ia1RRCsAXFRDgRviJpLHBxnPlwGzoXNmIuKGyvB_usIV8TPpuwJUC_fYZUxu3q-jZjXrPs7pe-LcxI5HfKWmI-1xgDcitQXSwvQeWlowVsSl7BcoCueVv9mkrdUw6Jc99_jDDIKc-FkABahSGxXBhbr1XZTJr_37jfeO3II12lSjnlyZFOmMhV_R9UrmHPraS3Aym03aG40ERQvwszuFSEnz09Gqj3ZDZVgVuKoxEVoWGQmAtMuez"
              referrerPolicy="no-referrer"
            />
            <div className="hidden xl:block text-left">
              <div className="text-xs font-semibold text-on-surface leading-tight">Dr. Evelyn Vance</div>
              <div className="text-[10px] text-on-surface-variant font-mono uppercase tracking-wider">Quality Lead</div>
            </div>
          </div>
        </div>
      </div>
    </nav>
  );
}
