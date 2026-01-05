import React, { useState, useEffect } from 'react';
import { ChevronLeft, ChevronRight, Menu, FlaskConical, X, Upload, Download } from 'lucide-react';
import { cn } from '../../utils/cn';
import { useProgress } from '../../hooks/useProgress';

interface AppShellProps {
  leftPanel: React.ReactNode;
  centerPanel: React.ReactNode;
  rightPanel: React.ReactNode;
}

export default function AppShell({ leftPanel, centerPanel, rightPanel }: AppShellProps) {
  const [leftOpen, setLeftOpen] = useState(true);
  const [rightOpen, setRightOpen] = useState(true);
  const [mobileLeftOpen, setMobileLeftOpen] = useState(false);
  const [mobileRightOpen, setMobileRightOpen] = useState(false);

  // We can pick any slug to access global export/import methods
  // or refactor hook to separate global actions.
  // For simplicity, passing empty string as we only need export/import here.
  const { exportProgress, importProgress } = useProgress('global');

  // Handle screen resize
  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth < 1024) {
         // Auto-close panels on mobile/tablet to avoid clutter
         setLeftOpen(false);
         setRightOpen(false);
      } else {
         // Default open on desktop
         setLeftOpen(true);
         setRightOpen(true);
      }
    };

    // Set initial state
    handleResize();

    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  return (
    <div className="flex flex-col h-screen w-full overflow-hidden bg-slate-50 dark:bg-slate-950">

      {/* Mobile Header */}
      <header className="lg:hidden flex items-center justify-between px-4 py-3 border-b border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 no-print">
        <button onClick={() => setMobileLeftOpen(true)} className="p-2 -ml-2 rounded-md hover:bg-slate-100 dark:hover:bg-slate-800">
          <Menu className="w-6 h-6" />
        </button>
        <span className="font-semibold text-lg tracking-tight">GATE Prep</span>
        <button onClick={() => setMobileRightOpen(true)} className="p-2 -mr-2 rounded-md hover:bg-slate-100 dark:hover:bg-slate-800">
          <FlaskConical className="w-6 h-6" />
        </button>
      </header>

      {/* Main Workspace */}
      <div className="flex flex-1 overflow-hidden relative">

        {/* LEFT PANEL (Desktop) */}
        <aside
          className={cn(
            "hidden lg:flex flex-col border-r border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 transition-all duration-300 ease-in-out no-print",
            leftOpen ? "w-64" : "w-0 opacity-0 overflow-hidden"
          )}
        >
            <div className="flex items-center justify-between p-3 border-b border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950">
                <span className="font-semibold text-sm tracking-wide text-slate-500 uppercase">Syllabus</span>
                <div className="flex items-center gap-1">
                    <button
                        onClick={exportProgress}
                        title="Export Progress"
                        className="p-1 text-slate-400 hover:text-blue-600 hover:bg-slate-200 dark:hover:bg-slate-800 rounded"
                    >
                        <Download className="w-4 h-4" />
                    </button>
                    <label className="p-1 text-slate-400 hover:text-blue-600 hover:bg-slate-200 dark:hover:bg-slate-800 rounded cursor-pointer" title="Import Progress">
                        <Upload className="w-4 h-4" />
                        <input type="file" className="hidden" accept=".json" onChange={(e) => {
                            if (e.target.files?.[0]) importProgress(e.target.files[0]);
                        }} />
                    </label>
                </div>
            </div>
          <div className="h-full overflow-y-auto">
             {leftPanel}
          </div>
        </aside>

        {/* Left Docking Bar */}
        <div
          onClick={() => setLeftOpen(!leftOpen)}
          className="hidden lg:flex w-[15px] items-center justify-center bg-slate-100 dark:bg-slate-950 hover:bg-slate-200 dark:hover:bg-slate-800 border-r border-slate-200 dark:border-slate-800 cursor-pointer transition-colors group no-print z-10"
          title={leftOpen ? "Collapse Sidebar" : "Expand Sidebar"}
        >
          {leftOpen ? (
            <ChevronLeft className="w-3 h-3 text-slate-400 group-hover:text-slate-600 dark:group-hover:text-slate-300" />
          ) : (
            <ChevronRight className="w-3 h-3 text-slate-400 group-hover:text-slate-600 dark:group-hover:text-slate-300" />
          )}
        </div>

        {/* CENTER PANEL */}
        <main className="flex-1 overflow-y-auto relative bg-white dark:bg-slate-950 print-full-width">
           {centerPanel}
        </main>

        {/* Right Docking Bar */}
        <div
          onClick={() => setRightOpen(!rightOpen)}
          className="hidden lg:flex w-[15px] items-center justify-center bg-slate-100 dark:bg-slate-950 hover:bg-slate-200 dark:hover:bg-slate-800 border-l border-slate-200 dark:border-slate-800 cursor-pointer transition-colors group no-print z-10"
          title={rightOpen ? "Collapse Formulas" : "Expand Formulas"}
        >
          {rightOpen ? (
            <ChevronRight className="w-3 h-3 text-slate-400 group-hover:text-slate-600 dark:group-hover:text-slate-300" />
          ) : (
            <ChevronLeft className="w-3 h-3 text-slate-400 group-hover:text-slate-600 dark:group-hover:text-slate-300" />
          )}
        </div>

        {/* RIGHT PANEL (Desktop) */}
        <aside
          className={cn(
            "hidden lg:flex flex-col border-l border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 transition-all duration-300 ease-in-out no-print",
            rightOpen ? "w-80" : "w-0 opacity-0 overflow-hidden"
          )}
        >
          <div className="h-full overflow-y-auto">
            {rightPanel}
          </div>
        </aside>

        {/* MOBILE DRAWERS (Overlays) */}

        {/* Left Drawer */}
        {mobileLeftOpen && (
          <div className="fixed inset-0 z-50 lg:hidden flex no-print">
            <div className="absolute inset-0 bg-black/50 backdrop-blur-sm" onClick={() => setMobileLeftOpen(false)} />
            <div className="relative w-4/5 max-w-xs bg-white dark:bg-slate-900 shadow-xl flex flex-col h-full animate-in slide-in-from-left duration-200">
               <div className="flex items-center justify-between p-4 border-b border-slate-200 dark:border-slate-800">
                 <span className="font-semibold">Navigation</span>
                 <button onClick={() => setMobileLeftOpen(false)}>
                   <X className="w-5 h-5 text-slate-500" />
                 </button>
               </div>
               <div className="flex-1 overflow-y-auto">
                 {leftPanel}
               </div>
            </div>
          </div>
        )}

        {/* Right Drawer */}
        {mobileRightOpen && (
          <div className="fixed inset-0 z-50 lg:hidden flex justify-end no-print">
             <div className="absolute inset-0 bg-black/50 backdrop-blur-sm" onClick={() => setMobileRightOpen(false)} />
             <div className="relative w-4/5 max-w-xs bg-white dark:bg-slate-900 shadow-xl flex flex-col h-full animate-in slide-in-from-right duration-200">
               <div className="flex items-center justify-between p-4 border-b border-slate-200 dark:border-slate-800">
                 <span className="font-semibold">Formulas</span>
                 <button onClick={() => setMobileRightOpen(false)}>
                   <X className="w-5 h-5 text-slate-500" />
                 </button>
               </div>
               <div className="flex-1 overflow-y-auto">
                 {rightPanel}
               </div>
            </div>
          </div>
        )}

      </div>
    </div>
  );
}
