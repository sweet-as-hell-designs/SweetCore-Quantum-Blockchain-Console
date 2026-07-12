/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { Vote, FileLock, CheckCircle, Database } from 'lucide-react';
import { BallotState } from '../types';

interface BallotOracleSandboxProps {
  addLog: (msg: string, subsystem: string, level: 'info' | 'warn' | 'error' | 'success') => void;
}

export default function BallotOracleSandbox({ addLog }: BallotOracleSandboxProps) {
  const [candidate, setCandidate] = useState('SOVEREIGN_SYSTEMS');
  const [ precident, setPrecident] = useState('PRECINCT_NODE_ALPHA');
  const [currentState, setCurrentState] = useState<BallotState | null>(null);
  const [votedBlocks, setVotedBlocks] = useState<string[]>([]);
  const [step, setStep] = useState<'idle' | 'state0' | 'audit' | 'collapsed' | 'tally'>('idle');

  // Simulated homomorphic sum of votes
  const [counts, setCounts] = useState({ SOVEREIGN_SYSTEMS: 12, GORDON_INTEGRATION: 8 });

  const handleInitializeBallot = () => {
    const termId = precident;
    const electionId = "2026_GLOBAL_CONSTRUCTION";
    const timestamp = Date.now();
    const uniqueHash = `${electionId}:${candidate}:${timestamp}`;
    
    // Simulate simple hash conversion like hashlib.sha256().hexdigest()[:16]
    let hValue = "";
    for (let i = 0; i < 16; i++) {
      hValue += "0123456789ABCDEF"[(uniqueHash.charCodeAt(i % uniqueHash.length) + i) % 16];
    }
    
    setCurrentState({
      id: Math.random().toString(36).substring(7).toUpperCase(),
      electionId,
      candidateId: candidate,
      terminalId: termId,
      timestampNs: timestamp * 1000000,
      commitmentHash: hValue,
      status: 'initialized'
    });

    addLog(`Ballot initialized for Candidate: ${candidate}. Homomorphically encrypted chosen coordinate.`, 'ORACLE', 'info');
    addLog(`[STATE 0: THE VOID] Voter matrix encrypted to tracking hash: "${hValue}"`, 'ORACLE', 'warn');
    setStep('state0');
  };

  const handleCutAndChooseAudit = () => {
    addLog('Executing cut-and-choose audit protocols on ballot matrix...', 'ORACLE', 'info');
    setTimeout(() => {
      addLog('Validation success. Matrix purity authenticated at 100% security bounds.', 'ORACLE', 'success');
      setStep('audit');
    }, 800);
  };

  const handleStateCollapseCommit = () => {
    if (!currentState) return;

    addLog(`Collapsing superposition chosen coordinate... Committing to blockchain ledger`, 'ORACLE', 'warn');
    
    setTimeout(() => {
      const sealId = `SOV_BALLOT_SEAL_${currentState.commitmentHash}_${Math.random().toString(36).substring(2,8).toUpperCase()}`;
      
      // Update counts
      setCounts(prev => ({
        ...prev,
        [currentState.candidateId]: (prev[currentState.candidateId as keyof typeof counts] || 0) + 1
      }));

      addLog(`[STATE 1: COLLAPSED] Transaction seared permanently to ledger: ${sealId}`, 'ORACLE', 'success');
      setVotedBlocks(prev => [sealId, ...prev]);
      setStep('collapsed');
      
      // Restore void parameter to end tracking latency
      addLog('Zero-Byte trigger active. Initial state re-zeroed, ending terminal tracking.', 'ORACLE', 'success');
    }, 1000);
  };

  const handleReset = () => {
    setCurrentState(null);
    setStep('idle');
  };

  return (
    <div className="bg-[#0f141c] border border-[#30363d] rounded-xl p-5 shadow-xl flex flex-col h-[480px]">
      <div className="flex items-center justify-between mb-4 pb-2 border-b border-[#21262d]">
        <div className="flex items-center gap-2">
          <Database className="w-5 h-5 text-yellow-500" />
          <div>
            <h2 className="text-gray-200 font-bold font-display leading-tight">Falsifiable Ballot Oracle Sandbox</h2>
            <p className="text-[11px] text-gray-500 font-mono">Zero-falsifiability democratic polling ledger simulation</p>
          </div>
        </div>
      </div>

      <div className="flex-1 flex flex-col md:flex-row gap-5 overflow-hidden">
        {/* Step-by-Step voting box */}
        <div className="flex-1 space-y-4 flex flex-col justify-between overflow-y-auto pr-2 scrollbar-thin">
          
          {step === 'idle' && (
            <div className="space-y-4">
              <div className="p-4 bg-yellow-500/5 rounded-lg border border-yellow-500/20 text-xs leading-normal">
                <strong>Software-Independent Election Integrity:</strong> Legacy voting platforms operate as non-falsifiable black-boxes. Deepen public confidence. In the Post-Binary realm, elector choices live homomorphically encrypted, verified by zero-byte sentinel gates.
              </div>

              <div className="grid grid-cols-2 gap-3 text-xs">
                <div>
                  <label className="block text-gray-400 font-mono mb-1.5">Precinct Node:</label>
                  <select 
                    value={precident}
                    onChange={(e) => setPrecident(e.target.value)}
                    className="w-full bg-[#02050a] border border-[#30363d] text-gray-200 rounded px-2.5 py-2 font-mono focus:outline-none"
                  >
                    <option value="PRECINCT_NODE_ALPHA">Precinct Alpha</option>
                    <option value="PRECINCT_NODE_BETA">Precinct Beta</option>
                    <option value="PRECINCT_NODE_DELTA">Precinct Delta</option>
                  </select>
                </div>
                <div>
                  <label className="block text-gray-400 font-mono mb-1.5">Sovereign Candidate:</label>
                  <select 
                    value={candidate}
                    onChange={(e) => setCandidate(e.target.value)}
                    className="w-full bg-[#02050a] border border-[#30363d] text-gray-200 rounded px-2.5 py-2 font-mono focus:outline-none"
                  >
                    <option value="SOVEREIGN_SYSTEMS">Sovereign Systems</option>
                    <option value="GORDON_INTEGRATION">Gordon Integration</option>
                  </select>
                </div>
              </div>

              <button
                onClick={handleInitializeBallot}
                className="w-full py-2.5 font-mono text-xs font-bold rounded-lg border border-[#30363d] bg-yellow-600/10 text-yellow-400 hover:text-white hover:bg-yellow-500 hover:border-yellow-500 cursor-pointer transition-all flex items-center justify-center gap-2"
              >
                <Vote className="w-4 h-4" />
                <span>INITIALIZE CRYPTOGRAPHIC BALLOT</span>
              </button>
            </div>
          )}

          {step === 'state0' && (
            <div className="space-y-4">
              <div className="bg-[#161b22] border border-[#30363d] rounded-lg p-3.5 space-y-2">
                <div className="text-yellow-400 font-bold text-xs uppercase font-mono tracking-wide">[STATE 0: THE VOID OUTLINE]</div>
                <div className="text-xs text-gray-300 font-mono space-y-1">
                  <div>• Ledger Status : <span className="text-[#bf91f3]">UNCOLLAPSED keuze-vector</span></div>
                  <div>• Tracker ID : <span className="text-yellow-400 select-all">{currentState?.commitmentHash}</span></div>
                  <div>• Selection : <span className="text-gray-400 font-bold">Encrypted Homomorphically</span></div>
                </div>
              </div>
              <button
                onClick={handleCutAndChooseAudit}
                className="w-full py-2.5 font-mono text-xs font-bold rounded-lg border border-yellow-500 bg-yellow-600/10 text-yellow-400 hover:bg-yellow-500 hover:text-white cursor-pointer transition-all flex items-center justify-center gap-2"
              >
                <FileLock className="w-4 h-4" />
                <span>EXECUTE CUT-AND-CHOOSE AUDIT</span>
              </button>
            </div>
          )}

          {step === 'audit' && (
            <div className="space-y-4">
              <div className="p-4 bg-emerald-500/5 rounded-lg border border-emerald-500/20 text-xs font-mono text-emerald-400 flex items-center gap-2">
                <CheckCircle className="w-4 h-4" />
                <span>MATRIX INTEGRITY VERIFIED (AUTONOMOUS VERDICT)</span>
              </div>
              <p className="text-xs text-gray-400 leading-relaxed text-justify">
                Audit complete. Ready to collapse ballot state. The voter holds an un-falsifiable record receipt that is permanently bound to the blockchain ledger, yet voter anonymity remains fully preserved.
              </p>
              <button
                onClick={handleStateCollapseCommit}
                className="w-full py-2.5 font-mono text-xs font-bold rounded-lg border border-[#30363d] bg-emerald-600/10 text-[#3fb950] hover:bg-[#3fb950] hover:text-white cursor-pointer transition-all flex items-center justify-center gap-2"
              >
                <Vote className="w-4 h-4" />
                <span>COLLAPSE & COMMIT TO Immutable LEDGER</span>
              </button>
            </div>
          )}

          {step === 'collapsed' && (
            <div className="space-y-4">
              <div className="p-4 bg-emerald-500/5 rounded-lg border border-emerald-500/20 text-xs font-mono text-emerald-400 flex items-center gap-2">
                <CheckCircle className="w-4 h-4" />
                <span>[STATE 1] BALLOT LOCKED & COLLAPSED SUCCESSFULLY</span>
              </div>
              <div className="text-[11px] font-mono text-gray-400">
                The zero-byte ledger validation file has been reset. Choice vector is tallied. Absolute Software-Independent ballot recorded.
              </div>
              <button
                onClick={handleReset}
                className="w-full py-2 border border-[#30363d] rounded bg-[#21262d] text-xs font-mono hover:text-white cursor-pointer transition-colors"
              >
                CAST ANOTHER BALLOT
              </button>
            </div>
          )}

        </div>

        {/* Live Consensus Tally (Right Sidebar) */}
        <div className="w-full md:w-[220px] shrink-0 border-l border-[#21262d] pl-4 font-mono text-xs flex flex-col justify-between">
          <div className="space-y-3">
            <div className="text-gray-400 border-b border-[#21262d] pb-2 font-bold text-[11px]">
              UNIVERSAL CONSENSUS TALLY
            </div>

            <div className="space-y-2">
              <div className="flex justify-between items-center bg-[#161b22] px-2.5 py-2 rounded border border-[#21262d]">
                <span className="text-gray-300 font-bold">SOVEREIGN SYSTEMS (Encrypted)</span>
                <span className="text-[#3fb950] font-bold text-sm bg-black/40 px-2 py-0.5 rounded">{counts.SOVEREIGN_SYSTEMS}</span>
              </div>
              <div className="flex justify-between items-center bg-[#161b22] px-2.5 py-2 rounded border border-[#21262d]">
                <span className="text-gray-300 font-bold">GORDON INTEGRATION (Encrypted)</span>
                <span className="text-[#58a6ff] font-bold text-sm bg-black/40 px-2 py-0.5 rounded">{counts.GORDON_INTEGRATION}</span>
              </div>
            </div>

            <div className="border-t border-[#21262d] pt-3">
              <span className="text-gray-500 text-[10px] block mb-1.5 uppercase tracking-wide">STATE 1 COMMIT LEDGER (LATEST SEALS)</span>
              <div className="space-y-1.5 max-h-[160px] overflow-y-auto pr-1">
                {votedBlocks.length > 0 ? (
                  votedBlocks.map((b, idx) => (
                    <div key={idx} className="bg-black/30 border border-[#21262d] p-1.5 rounded text-[9px] text-gray-400 truncate">
                      {b}
                    </div>
                  ))
                ) : (
                  <div className="text-[10px] text-gray-600 italic">No ballot commitments seared in current session.</div>
                )}
              </div>
            </div>
          </div>

          <div className="text-[9px] text-gray-500 pt-2 border-t border-[#21262d] leading-normal uppercase">
            Threshold distributed decryption keys guard universal ballot calculation. Verification loop open to all observers.
          </div>
        </div>
      </div>
    </div>
  );
}
