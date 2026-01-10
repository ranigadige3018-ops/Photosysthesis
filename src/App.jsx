import { useState } from 'react';
import PlantScene from './components/viewport/PlantScene';
import ControlPanel from './components/ui/ControlPanel';
import StatsPanel from './components/ui/StatsPanel';
import ChatPanel from './components/ai/ChatPanel';
import useSimulation from './hooks/useSimulation';
import { MessageSquare, HelpCircle, Activity } from 'lucide-react';
import ErrorBoundary from './components/ui/ErrorBoundary';
import './App.css';

function App() {
  const [isChatOpen, setIsChatOpen] = useState(false);

  // Initialize simulation loop
  useSimulation();

  return (
    <div className="flex flex-col h-screen w-screen bg-slate-950 overflow-hidden text-slate-200 selection:bg-primary-500/30">
      {/* Header (Prompt R11) */}
      <header className="h-16 flex items-center justify-between px-8 bg-slate-900 border-b border-slate-800 z-10 shrink-0">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-primary-600 rounded-xl flex items-center justify-center font-bold text-xl shadow-lg shadow-primary-500/20 text-white italic">
            Ar
          </div>
          <div>
            <h1 className="text-lg font-bold leading-none tracking-tight">The Architects</h1>
            <span className="text-[10px] text-slate-500 font-mono uppercase tracking-[0.2em]">BioSim Engine v2.0</span>
          </div>
        </div>

        <div className="flex items-center gap-6">
          <div className="hidden lg:flex items-center gap-2 text-xs font-semibold text-slate-500 bg-slate-950 px-3 py-1.5 rounded-full border border-slate-800">
            <div className="w-2 h-2 rounded-full bg-primary-500 animate-pulse"></div>
            SYSTEM OPERATIONAL
          </div>
          <div className="h-4 w-px bg-slate-800"></div>
          <button
            onClick={() => setIsChatOpen(!isChatOpen)}
            className={`flex items-center gap-2 px-4 py-2 rounded-lg transition-all font-bold text-xs ${isChatOpen
              ? 'bg-primary-600 text-white shadow-lg shadow-primary-500/30'
              : 'bg-slate-800 hover:bg-slate-700 text-slate-300'
              }`}
          >
            <MessageSquare className="w-4 h-4" />
            {isChatOpen ? 'Close Tutor' : 'Open AI Tutor'}
          </button>
        </div>
      </header>

      {/* Main Workspace (Prompt R11) */}
      <main className="flex flex-1 overflow-hidden relative">
        {/* Left Side: Controls */}
        <ControlPanel />

        {/* Center: 3D Viewport */}
        <div className="flex-1 relative bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-slate-900 via-slate-950 to-black overflow-hidden flex items-center justify-center p-8">
          <div className="absolute inset-0 z-0">
            <ErrorBoundary>
              <PlantScene />
            </ErrorBoundary>
          </div>

          {/* Visual Overlays */}
          <div className="absolute top-6 left-6 pointer-events-none space-y-3">
            <div className="bg-slate-900/40 backdrop-blur-md border border-slate-700/50 px-4 py-3 rounded-2xl">
              <span className="text-[9px] text-slate-500 uppercase font-black tracking-widest block mb-1">Observation Unit</span>
              <span className="text-sm text-slate-100 font-bold italic">Specimen Alpha-1</span>
            </div>
            <div className="flex gap-2">
              <div className="bg-slate-900/40 backdrop-blur-md border border-slate-700/50 p-2 rounded-lg flex items-center gap-2">
                <Activity className="w-3 h-3 text-primary-500" />
                <span className="text-[10px] text-slate-300 font-bold">RT-FEED</span>
              </div>
            </div>
          </div>
        </div>

        {/* Right Side: Stats Panel */}
        <StatsPanel />

        {/* AI Chat Drawer (Prompt R10) */}
        <ChatPanel isOpen={isChatOpen} onClose={() => setIsChatOpen(false)} />
      </main>

      {/* Global Task UI Overlay (System requirement) etc excluded for brevity but App.css handles scrollbars */}
    </div>
  );
}

export default App;
