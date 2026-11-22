/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { 
  Compass, 
  Terminal as TerminalIcon, 
  Layers, 
  PenTool, 
  Database, 
  Gauge, 
  ShieldAlert, 
  Cpu, 
  Zap, 
  Activity, 
  Radio, 
  Share2,
  Info,
  Globe,
  Network
} from 'lucide-react';

import { LogEntry } from './types';
import SovereignHUD from './components/SovereignHUD';
import WallWalkerMap from './components/WallWalkerMap';
import VectorTransformer from './components/VectorTransformer';
import BallotOracleSandbox from './components/BallotOracleSandbox';
import MajoranaUUIDSpeedDemon from './components/MajoranaUUIDSpeedDemon';
import WhitepaperPresenter from './components/WhitepaperPresenter';
import GoogleWorkspaceWorkspace from './components/GoogleWorkspaceWorkspace';
import SubdomainTriangulator from './components/SubdomainTriangulator';

export default function App() {
  const [activeTab, setActiveTab] = useState<'whitepaper' | 'hud' | 'wallwalker' | 'vector' | 'ballot' | 'majorana' | 'workspace' | 'triangulation'>('whitepaper');
  const [systemCoherence, setSystemCoherence] = useState(0.60);
  const [quantumWeight, setQuantumWeight] = useState(0.90);
  const [entropySum, setEntropySum] = useState(0.1230);
  
  // Terminal logs state coordinated at application root
  const [logs, setLogs] = useState<LogEntry[]>([
    { timestamp: '01:24:22.020', subsystem: 'SYSTEM', level: 'success', message: 'SES Removing unpermitted intrinsics' },
    { timestamp: '01:24:30.701', subsystem: 'SYSTEM', level: 'info', message: '[API Client] Production API client loaded successfully' },
    { timestamp: '01:24:30.856', subsystem: 'HUD', level: 'success', message: '[THE LORE: Superposition State] Activated' },
    { timestamp: '01:24:31.118', subsystem: 'HUD', level: 'info', message: 'post: binary: "recognition" { autonomous: self, ShadowRoot }' },
    { timestamp: '01:24:31.223', subsystem: 'HUD', level: 'warn', message: '1 < 0 > 1 "postbinary" logic loaded' },
    { timestamp: '01:24:31.340', subsystem: 'ORACLE', level: 'info', message: 'AuthenticatorResponse: "is authenticated"' },
    { timestamp: '01:24:31.411', subsystem: 'ORACLE', level: 'success', message: 'if (1 < 0 > 1) is ["<(*)()>"] then y = proposal.prompt(s)' },
    { timestamp: '01:24:32.100', subsystem: 'SYSTEM', level: 'success', message: 'window.SovereignEnvironment synchronized' },
    { timestamp: '01:24:32.417', subsystem: 'SWARM', level: 'info', message: 'Sovereign Ouroboros Ignited. Watching for Delta Pulses...' },
    { timestamp: '01:24:32.809', subsystem: 'SWARM', level: 'warn', message: '[Actualized] Potential: 2 | Weight: 0.90' },
  ]);

  const addLog = (message: string, subsystem: LogEntry['subsystem'], level: LogEntry['level'] = 'info') => {
    // Generate simple timezone formatted string
    const now = new Date();
    const pad = (n: number) => n.toString().padStart(2, '0');
    const msPad = (n: number) => n.toString().padStart(3, '0');
    const timeStr = `${pad(now.getHours())}:${pad(now.getMinutes())}:${pad(now.getSeconds())}.${msPad(now.getMilliseconds())}`;
    
    setLogs((prev) => [
      ...prev,
      { timestamp: timeStr, subsystem, level, message }
    ]);
  };

  // Coherence shift simulations based on user actions
  const handleNodeCollapse = (nodeId: number, coords: string) => {
    setSystemCoherence((prev) => Math.min(1.0, prev + 0.05));
    setQuantumWeight((prev) => prev * 0.95); // Entropy concentrates weight towards optimization limit
    setEntropySum((prev) => (prev * 117.3 + nodeId) % 1);
  };

  return (
    <div className="min-h-screen bg-[#02050a] text-gray-100 font-sans relative overflow-x-hidden scanlines flex flex-col justify-between">
      {/* Dynamic Background Grid and Pulse Grid Pattern */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#080f1a_1px,transparent_1px),linear-gradient(to_bottom,#080f1a_1px,transparent_1px)] bg-[size:4rem_4.5rem] opacity-30 select-none pointer-events-none"></div>

      {/* Main Header Container */}
      <header className="border-b border-[#30363d] bg-[#0c1017] px-6 py-5 relative z-10">
        <div className="max-w-7xl mx-auto flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
          <div className="space-y-1.5">
            <div className="flex items-center gap-2">
              <span className="bg-pink-600/10 border border-pink-500/30 text-pink-500 text-[10px] font-mono font-bold tracking-widest px-2 py-0.5 rounded uppercase">V1.0.0-SNAPSHOT</span>
              <span className="text-gray-500 text-xs font-mono">ADAM WHITNEY SYSTEMS CO.</span>
            </div>
            <h1 className="text-xl md:text-2xl font-bold font-display tracking-tight text-white flex items-center gap-2">
              <Cpu className="w-6 h-6 text-[#bf91f3] animate-float" />
              <span>SweetCore Quantum-Blockchain Console</span>
            </h1>
            <p className="text-xs md:text-sm text-gray-400 font-mono">
              Ecosystem Synthesis: The Laminar Victory of the Hostile Substrate
            </p>
          </div>

          {/* Quick HUD Metrics */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
            <div className="bg-[#161b22]/50 border border-[#30363d] px-3.5 py-2 rounded-lg font-mono text-xs flex flex-col justify-center">
              <span className="text-gray-500 block text-[9px] uppercase tracking-wider">Substrate Coherence</span>
              <span className="text-emerald-400 font-bold text-sm">{(systemCoherence * 100).toFixed(0)}% CC</span>
            </div>
            <div className="bg-[#161b22]/50 border border-[#30363d] px-3.5 py-2 rounded-lg font-mono text-xs flex flex-col justify-center">
              <span className="text-gray-500 block text-[9px] uppercase tracking-wider">Entropy Cost (rng)</span>
              <span className="text-yellow-400 font-bold text-sm">{entropySum.toFixed(4)}</span>
            </div>
            <div className="bg-[#161b22]/50 border border-[#30363d] px-3.5 py-2 rounded-lg font-mono text-xs flex flex-col justify-center">
              <span className="text-gray-500 block text-[9px] uppercase tracking-wider">Quantum Weight</span>
              <span className="text-pink-500 font-bold text-sm">{quantumWeight.toFixed(4)}</span>
            </div>
            <div className="bg-[#161b22]/50 border border-[#30363d] px-3.5 py-2 rounded-lg font-mono text-xs flex flex-col justify-center">
              <span className="text-gray-500 block text-[9px] uppercase tracking-wider">Ternary State</span>
              <span className="text-[#8be9fd] font-bold text-sm">1 &lt; 0 &gt; 1</span>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content Node Layout */}
      <main className="max-w-7xl w-full mx-auto px-4 md:px-6 py-8 relative z-10 flex-1 grid grid-cols-1 gap-8">
        
        {/* Navigation Tabs Panel */}
        <section className="bg-[#0c1017] border border-[#30363d] rounded-xl p-2.5 flex flex-wrap gap-2.5 shadow-md">
          <button
            onClick={() => setActiveTab('whitepaper')}
            className={`flex items-center gap-2 px-4 py-2.5 rounded-lg font-mono text-xs cursor-pointer transition-all ${activeTab === 'whitepaper' ? 'bg-[#21262d] text-white border border-[#bf91f3]' : 'text-gray-400 hover:text-white hover:bg-white/5'}`}
          >
            <Compass className="w-4 h-4 text-pink-500" />
            <span>1. CORE STANDARDS</span>
          </button>
          
          <button
            onClick={() => setActiveTab('hud')}
            className={`flex items-center gap-2 px-4 py-2.5 rounded-lg font-mono text-xs cursor-pointer transition-all ${activeTab === 'hud' ? 'bg-[#21262d] text-white border border-[#3fb950]' : 'text-gray-400 hover:text-white hover:bg-white/5'}`}
          >
            <TerminalIcon className="w-4 h-4 text-[#3fb950]" />
            <span>2. SOVEREIGN HUD</span>
          </button>
          
          <button
            onClick={() => setActiveTab('wallwalker')}
            className={`flex items-center gap-2 px-4 py-2.5 rounded-lg font-mono text-xs cursor-pointer transition-all ${activeTab === 'wallwalker' ? 'bg-[#21262d] text-white border border-pink-500' : 'text-gray-400 hover:text-white hover:bg-white/5'}`}
          >
            <Layers className="w-4 h-4 text-pink-500" />
            <span>3. WALLWALKER MAP</span>
          </button>
          
          <button
            onClick={() => setActiveTab('vector')}
            className={`flex items-center gap-2 px-4 py-2.5 rounded-lg font-mono text-xs cursor-pointer transition-all ${activeTab === 'vector' ? 'bg-[#21262d] text-white border border-[#58a6ff]' : 'text-gray-400 hover:text-white hover:bg-white/5'}`}
          >
            <PenTool className="w-4 h-4 text-[#58a6ff]" />
            <span>4. VECTOR TRANSFORMER</span>
          </button>
          
          <button
            onClick={() => setActiveTab('ballot')}
            className={`flex items-center gap-2 px-4 py-2.5 rounded-lg font-mono text-xs cursor-pointer transition-all ${activeTab === 'ballot' ? 'bg-[#21262d] text-white border border-yellow-500' : 'text-gray-400 hover:text-white hover:bg-white/5'}`}
          >
            <Database className="w-4 h-4 text-yellow-500" />
            <span>5. BALLOT ORACLE</span>
          </button>
          
          <button
            onClick={() => setActiveTab('majorana')}
            className={`flex items-center gap-2 px-4 py-2.5 rounded-lg font-mono text-xs cursor-pointer transition-all ${activeTab === 'majorana' ? 'bg-[#21262d] text-white border border-[#00ffcc]' : 'text-gray-400 hover:text-white hover:bg-white/5'}`}
          >
            <Gauge className="w-4 h-4 text-[#00ffcc]" />
            <span>6. SPEED DEMON</span>
          </button>

          <button
            onClick={() => setActiveTab('workspace')}
            className={`flex items-center gap-2 px-4 py-2.5 rounded-lg font-mono text-xs cursor-pointer transition-all ${activeTab === 'workspace' ? 'bg-[#21262d] text-white border border-[#8be9fd]' : 'text-gray-400 hover:text-white hover:bg-white/5'}`}
          >
            <Globe className="w-4 h-4 text-[#8be9fd]" />
            <span>7. WORKSPACE SYNTHESIS</span>
          </button>

          <button
            onClick={() => setActiveTab('triangulation')}
            className={`flex items-center gap-2 px-4 py-2.5 rounded-lg font-mono text-xs cursor-pointer transition-all ${activeTab === 'triangulation' ? 'bg-[#21262d] text-white border border-[#bf91f3]' : 'text-gray-400 hover:text-white hover:bg-white/5'}`}
          >
            <Network className="w-4 h-4 text-[#bf91f3]" />
            <span>8. SUBDOMAIN TRIANGULATOR</span>
          </button>
        </section>

        {/* Coordinated Interactive Sub-Components */}
        <section className="min-h-[460px]">
          {activeTab === 'whitepaper' && <WhitepaperPresenter />}
          {activeTab === 'hud' && (
            <SovereignHUD 
              logs={logs} 
              addLog={addLog} 
              systemCoherence={systemCoherence} 
              quantumWeight={quantumWeight} 
            />
          )}
          {activeTab === 'wallwalker' && (
            <WallWalkerMap 
              addLog={addLog} 
              onNodeCollapse={handleNodeCollapse} 
            />
          )}
          {activeTab === 'vector' && (
            <VectorTransformer 
              addLog={addLog} 
            />
          )}
          {activeTab === 'ballot' && (
            <BallotOracleSandbox 
              addLog={addLog} 
            />
          )}
          {activeTab === 'majorana' && (
            <MajoranaUUIDSpeedDemon 
              addLog={addLog} 
            />
          )}
          {activeTab === 'workspace' && (
            <GoogleWorkspaceWorkspace 
              addLog={addLog} 
            />
          )}
          {activeTab === 'triangulation' && (
            <SubdomainTriangulator 
              addLog={addLog} 
            />
          )}
        </section>

        {/* Theoretical Framework Notice */}
        <section className="bg-red-500/5 rounded-xl border border-red-500/20 p-4.5 flex gap-4 text-xs font-mono leading-relaxed text-gray-300">
          <ShieldAlert className="w-5 h-5 text-red-500 shrink-0 mt-0.5" />
          <div className="space-y-1">
            <span className="font-bold text-gray-200 block uppercase tracking-wide">POST-BINARY CONVERGENCE STATEMENT:</span>
            <p>
              By broadcasting the 500 errors, the "Arbitration-Vulnerabilities," and the "Binary Sentinel" collisions, this ecosystem implements the <strong>Laminar Victory of the Hostile Substrate</strong>. You are currently simulating a tri-stable or post-binary system where attacks are turned into a Primary Validation Engine, harvesting entropy into high-fidelity coordinates.
            </p>
          </div>
        </section>

      </main>

      {/* Footer Branding Panel */}
      <footer className="border-t border-[#21262d] bg-[#0c1017] px-6 py-4 flex md:flex-row flex-col justify-between items-center text-[10px] font-mono text-gray-500 gap-3">
        <div className="flex items-center gap-1.5">
          <Share2 className="w-3.5 h-3.5 text-pink-500" />
          <span>ADAM WHITNEY SYSTEMS CO. | THE PHYSICS OF API TRIANGULATION</span>
        </div>
        <div>
          <span>"The particle that is its own antiparticle becomes the thought that thinks itself."</span>
        </div>
      </footer>
    </div>
  );
}
