/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, useRef } from 'react';
import { Terminal, Cpu, Zap, Radio, CornerDownLeft } from 'lucide-react';
import { LogEntry } from '../types';

interface SovereignHUDProps {
  logs: LogEntry[];
  addLog: (msg: string, subsystem: LogEntry['subsystem'], level: LogEntry['level']) => void;
  systemCoherence: number;
  quantumWeight: number;
}

export default function SovereignHUD({ logs, addLog, systemCoherence, quantumWeight }: SovereignHUDProps) {
  const [command, setCommand] = useState('');
  const [powerActive, setPowerActive] = useState(true);
  const scrollRef = useRef<HTMLDivElement>(null);

  // Auto scroll terminal logs
  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [logs]);

  const handleCommandSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!command.trim()) return;

    const cmd = command.trim();
    addLog(`> ${cmd}`, 'SYSTEM', 'info');

    // Simple parser
    const lowerCmd = cmd.toLowerCase();
    if (lowerCmd === 'help') {
      addLog('Available commands: help | collapse | Ouroboros | calibrate | state | clear', 'SYSTEM', 'success');
    } else if (lowerCmd === 'collapse') {
      addLog('Initiating manual wave function collapse...', 'ORACLE', 'warn');
      addLog('[1<0>1] STATE: ACTUALIZING_PROPOSAL - Coherence collapsing from 0.60 to 1.0', 'ORACLE', 'success');
      addLog('Sovereign State collapsing to permanent geometric trace.', 'SYSTEM', 'success');
    } else if (lowerCmd === 'ouroboros') {
      addLog('Ouroboros cycle initiated. Feeding tail into mouth.', 'SWARM', 'warn');
      addLog('Sovereign Ouroboros Ignited. Watching for Delta Pulses...', 'SWARM', 'info');
    } else if (lowerCmd === 'calibrate') {
      addLog('Calibrating Substrate Coherence...', 'SYSTEM', 'warn');
      addLog(`Substrate coherence recalibrated at ${systemCoherence.toFixed(2)}`, 'SYSTEM', 'success');
    } else if (lowerCmd === 'state') {
      addLog(`Current State Layout: 1 < 0 > 1 "postbinary"`, 'HUD', 'info');
      addLog(`Quantum Weight Surplus: ${quantumWeight.toFixed(4)} bytes`, 'HUD', 'info');
    } else if (lowerCmd === 'clear') {
      // Handled outside but we can log
      addLog('Console state trace cleared.', 'SYSTEM', 'success');
    } else {
      addLog(`Command "${cmd}" not recognized by Sovereign kernel. Try "help"`, 'SYSTEM', 'error');
    }

    setCommand('');
  };

  return (
    <div className="bg-[#0f141c] border border-[#30363d] rounded-xl overflow-hidden shadow-2xl h-[480px] flex flex-col font-mono text-sm relative">
      {/* HUD Header */}
      <div className="bg-[#161b22] border-b border-[#30363d] px-4 py-3 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Terminal className="w-4 h-4 text-[#3fb950] animate-pulse" />
          <span className="font-bold text-gray-200 tracking-tight">SOVEREIGN_OUROBOROS_HUD v1.0.0</span>
        </div>
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-1.5">
            <span className="relative flex h-2 w-2">
              <span className={`animate-ping absolute inline-flex h-full w-full rounded-full ${powerActive ? 'bg-[#3fb950]' : 'bg-red-500'} opacity-75`}></span>
              <span className={`relative inline-flex rounded-full h-2 w-2 ${powerActive ? 'bg-[#3fb950]' : 'bg-red-500'}`}></span>
            </span>
            <span className="text-[11px] text-gray-400 capitalize">{powerActive ? 'Sovereign Substrate Active' : 'Offline'}</span>
          </div>
          <button 
            onClick={() => setPowerActive(!powerActive)}
            className="text-[10px] px-2 py-0.5 border border-[#30363d] rounded bg-[#21262d] text-gray-300 hover:text-white transition-colors"
          >
            {powerActive ? 'LOCK' : 'BOOT'}
          </button>
        </div>
      </div>

      {/* Terminal Body */}
      <div 
        ref={scrollRef}
        className="flex-1 p-4 overflow-y-auto space-y-2 bg-[#02050a] text-gray-300 select-text scrollbar-thin scrollbar-thumb-[#30363d]"
      >
        <div className="text-[11px] text-[#58a6ff] pb-2 border-b border-dashed border-[#21262d]">
          [SYSTEM DIAGNOSTIC PROFILE] ADam WHITNEY COSWEET SYSTEMS ARCHITECTURE
          <br />
          LAURA LANDAUER'S THERMODYNAMIC LIMIT DETECTED (E = kB T ln 2)
        </div>

        {logs.map((log, index) => {
          let levelClass = 'text-[#3fb950]'; // success / normal
          if (log.level === 'warn') levelClass = 'text-yellow-400';
          if (log.level === 'error') levelClass = 'text-red-500 font-semibold';
          if (log.level === 'info') levelClass = 'text-[#58a6ff]';

          return (
            <div key={index} className="flex gap-2 items-start leading-[1.4] transition-all duration-300 hover:bg-white/5 px-1 rounded">
              <span className="text-gray-500 text-[11px] shrink-0">{log.timestamp}</span>
              <span className="text-[#bf91f3] shrink-0">[{log.subsystem}]</span>
              <span className={`${levelClass} break-all`}>
                {log.message}
              </span>
            </div>
          );
        })}
      </div>

      {/* Stats overlay footer panel */}
      <div className="bg-[#161b22] px-4 py-2.5 border-t border-[#30363d] grid grid-cols-3 gap-2 text-[11px]">
        <div className="flex items-center gap-1.5 text-gray-400">
          <Cpu className="w-3.5 h-3.5 text-[#bf91f3]" />
          <span>Coherence:</span>
          <span className="text-[#3fb950] font-bold">{(systemCoherence * 100).toFixed(0)}%</span>
        </div>
        <div className="flex items-center gap-1.5 text-gray-400">
          <Zap className="w-3.5 h-3.5 text-yellow-400" />
          <span>Weight:</span>
          <span className="text-yellow-400 font-bold">{quantumWeight.toFixed(4)}</span>
        </div>
        <div className="flex items-center gap-1.5 text-gray-400">
          <Radio className="w-3.5 h-3.5 text-[#58a6ff]" />
          <span>Post-Binary:</span>
          <span className="text-[#58a6ff] font-bold">1 <span className="text-pink-500">&lt;</span> 0 <span className="text-pink-500">&gt;</span> 1</span>
        </div>
      </div>

      {/* Input Form */}
      <form onSubmit={handleCommandSubmit} className="bg-[#0f141c] border-t border-[#30363d] flex items-center px-3 py-2">
        <span className="text-[#3fb950] font-bold pr-2">λ</span>
        <input 
          type="text" 
          value={command}
          onChange={(e) => setCommand(e.target.value)}
          placeholder='Type a instruction (e.g. "help", "collapse", "ouroboros", "calibrate")...'
          className="flex-1 bg-transparent border-0 outline-none text-gray-100 placeholder-gray-500 font-mono text-sm focus:ring-0 p-0"
          disabled={!powerActive}
        />
        <button type="submit" className="text-gray-500 hover:text-white transition-colors" disabled={!powerActive}>
          <CornerDownLeft className="w-4 h-4" />
        </button>
      </form>
    </div>
  );
}
