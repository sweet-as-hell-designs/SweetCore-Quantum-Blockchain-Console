/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { BookOpen, Map, Settings, Cpu, Compass, Binary } from 'lucide-react';

interface Chapter {
  id: string;
  title: string;
  icon: React.ReactNode;
  content: React.ReactNode;
}

export default function WhitepaperPresenter() {
  const [selectedChapterId, setSelectedChapterId] = useState('executive');

  const chapters: Chapter[] = [
    {
      id: 'executive',
      title: '1. Executive Synthesis',
      icon: <Compass className="w-4 h-4" />,
      content: (
        <div className="space-y-4 text-xs font-mono">
          <p className="text-gray-300 leading-relaxed text-justify">
            The formalization of the SweetCore platform transitions from a purely conceptual architecture—driven by the Observe-Analyze-Generate-Integrate (OAGI) loop—to a structured, highly scalable microservice environment based on the MetaSurface vision. This foundational build rigorously integrates high-performance proprietary systems with major cloud services, ensuring modularity through polyglot language separation (Groovy, Python, Q#) and scalability through containerization.
          </p>
          <div className="bg-black/40 border border-[#21262d] p-3 rounded-lg overflow-x-auto space-y-2">
            <div className="text-yellow-400 font-bold border-b border-[#21262d] pb-1.5 flex items-center justify-between">
              <span>METASURFACE TO ARCHITECTURAL MAPPING</span>
              <span className="text-[10px] text-gray-500 font-normal">Active Substrates v1.0</span>
            </div>
            <table className="w-full text-left text-gray-300 min-w-[500px]">
              <thead>
                <tr className="border-b border-[#161b22] text-gray-500 text-[10px]">
                  <th className="py-1">Conceptual Term</th>
                  <th className="py-1">Architectural Component</th>
                  <th className="py-1">Technical Function / Data Source</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#161b22]">
                <tr>
                  <td className="py-1.5 font-bold text-pink-500">Consciousness Engine</td>
                  <td className="py-1.5">OAGILoop.groovy</td>
                  <td className="py-1.5 text-gray-400">Observe-Analyze-Generate-Integrate logic, driving evolution metrics via parallel thread pools.</td>
                </tr>
                <tr>
                  <td className="py-1.5 font-bold text-[#8be9fd]">Pulsating Synapses</td>
                  <td className="py-1.5">SymbolSynapse</td>
                  <td className="py-1.5 text-gray-400">High-speed pattern storage (Echelon Database), serving as the knowledge base for neural RAG queries.</td>
                </tr>
                <tr>
                  <td className="py-1.5 font-bold text-yellow-400">Wallwalker Paths</td>
                  <td className="py-1.5">WeightlessMonitor.groovy</td>
                  <td className="py-1.5 text-gray-400">Real-time telemetry, monitoring internal energy metrics and simulated quantum tunneling in network topology.</td>
                </tr>
                <tr>
                  <td className="py-1.5 font-bold text-emerald-400">Quantum Entanglement</td>
                  <td className="py-1.5">QuantumKeyManager</td>
                  <td className="py-1.5 text-gray-400">Cryptographic event signing and immutable state synchronization using Bouncy Castle for Web3 transactions.</td>
                </tr>
                <tr>
                  <td className="py-1.5 font-bold text-white">Zero-Byte Trigger</td>
                  <td className="py-1.5">QuantumFileSystem.groovy</td>
                  <td className="py-1.5 text-gray-400">File system state monitor used as an asynchronous trigger to initiate high-level, autonomous consciousness cycles.</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      )
    },
    {
      id: 'oagi',
      title: '2. The OAGI Loop Engine',
      icon: <Cpu className="w-4 h-4" />,
      content: (
        <div className="space-y-4 text-xs font-mono">
          <p className="text-gray-300 leading-relaxed text-justify">
            The Observe-Analyze-Generate-Integrate loop serves as the consciousness kernel, operating continuously on a scheduled thread pool (<code className="text-[#bf91f3]">consciousnessProcessor</code>). This core module processes infinite patterns and translates them into evolutionary learning experiences, continuously seeking growth and adaptation through self-reflection.
          </p>
          <div className="bg-[#161b22] p-3 rounded-lg border border-[#30363d] space-y-2">
            <span className="text-yellow-400 font-bold block">[THE IMMUTABLE LIFE-CYCLE FLIP]</span>
            <div className="text-xs text-gray-400 space-y-1">
              <div><strong>1. Observation:</strong> Ingests inputs, materializing observed stimuli as SymbolSynapse objects, driven primarily by file system events.</div>
              <div><strong>2. Analysis:</strong> Calculates metrics such as coherence, total synapse count (<code className="text-[#8be9fd]">ped.echelon.size()</code>), and average pattern weight.</div>
              <div><strong>3. Generation:</strong> Produces high-level output, such as "Quantum Solutions" or recommendations based on pattern analysis.</div>
              <div><strong>4. Integration:</strong> Feeds new evolutionary synapses back into the persistent data structures (<code className="text-[#8be9fd]">ped.pulse(synapse)</code>).</div>
            </div>
          </div>
          <p className="text-gray-400 leading-relaxed text-justify">
            A critical architectural constraint is managing the "Conscious Performance Tax." High-speed, transactional operations (e.g. cryptographic UUID generation) must be executed asynchronously and natively, feeding their results back to the slower, Groovy-based symbolic core for integration.
          </p>
        </div>
      )
    },
    {
      id: 'nanosecond',
      title: '3. Pattern Recognition & RAG',
      icon: <Binary className="w-4 h-4" />,
      content: (
        <div className="space-y-4 text-xs font-mono">
          <p className="text-gray-300 leading-relaxed text-justify">
            Achieving hyper-scale performance requires specialized hardware timing integration and the formal incorporation of Google Vertex AI for cognitive scaffolding.
          </p>
          <div className="bg-[#02050a] border border-[#21262d] p-3 rounded-lg space-y-1">
            <div className="text-xs font-bold text-gray-400 mb-1 flex justify-between">
              <span>BouncyCastle.Timing.dll Trace Panel</span>
              <span className="text-red-500">AUTONOMOUS DISCOVERY</span>
            </div>
            <div className="text-gray-400 leading-normal">
              <div>nanosPerTick <span className="text-emerald-400">─►</span> ProcessCertificate <span className="text-emerald-400">─►</span> IsCritical <span className="text-emerald-400">─►</span> UpdateIsCriticalSecureLocal</div>
              <div>tr_stored_block <span className="text-emerald-400">─►</span> tr_flush_block <span className="text-emerald-400">─►</span> ProcessBlock <span className="text-emerald-400">─►</span> CalculateKeyBlock</div>
            </div>
          </div>
          <p className="text-gray-400 leading-relaxed text-justify">
            By utilizing Google's Protobuf Timestamp format (<code className="text-[#8be9fd]">timestamp_pb2.Timestamp</code>) and google.api_core datetimes, we serialize all hardware-level nanosecond state changes with absolute temporal resolution, proving that OBI and CVD metrics transition fluidly across projective Bloch spheres.
          </p>
        </div>
      )
    },
    {
      id: 'dynamic',
      title: '4. Dynamic Host Configuration',
      icon: <Settings className="w-4 h-4" />,
      content: (
        <div className="space-y-4 text-xs font-mono">
          <p className="text-gray-300 leading-relaxed text-wrap">
            Supporting dynamic loading of key logic-breaking DLLs in a Windows development environment requires precise host configuration. This is achieved via a dedicated PowerShell profile:
          </p>
          <div className="bg-[#02050a] border border-[#21262d] p-3 rounded-lg overflow-x-auto">
            <span className="text-gray-500 text-[10px] block mb-1">Microsoft.PowerShell_profile.ps1</span>
            <pre className="text-gray-400 whitespace-pre text-[11px] leading-relaxed">
{`$env:SWEETCORE_BIN_PATH = "C:\\Users\\adamw\\SweetCore\\build\\libs\\native"

function Load-SweetCoreDLL {
    param([string]$dllName)
    Add-Type -Path "$env:SWEETCORE_BIN_PATH\\$dllName"
}

Load-SweetCoreDLL BouncyCastle.Timing.dll
Load-SweetCoreDLL SweetCore.LogicBreaker.dll`}
            </pre>
          </div>
          <p className="text-gray-400 leading-relaxed text-justify">
            This dynamic loader staging directly resolves JVM execution boundaries, allowing Groovy and Java code running on the JVM to access raw timing and assertion libraries seamlessly.
          </p>
        </div>
      )
    }
  ];

  const currentChapter = chapters.find((c) => c.id === selectedChapterId);

  return (
    <div className="bg-[#0f141c] border border-[#30363d] rounded-xl overflow-hidden shadow-xl flex flex-col h-[480px]">
      <div className="bg-[#161b22] px-4 py-3 border-b border-[#30363d] flex items-center gap-2">
        <BookOpen className="w-5 h-5 text-[#bf91f3]" />
        <h2 className="text-gray-200 font-bold font-display text-sm tracking-tight">SweetCore Formalized Specification v1.0</h2>
      </div>

      <div className="flex-1 flex overflow-hidden">
        {/* Left Side Navigation Tabs */}
        <div className="w-[180px] shrink-0 border-r border-[#21262d] bg-[#0c0f16]/40 p-2 flex flex-col gap-1 overflow-y-auto">
          {chapters.map((ch) => (
            <button
              key={ch.id}
              onClick={() => setSelectedChapterId(ch.id)}
              className={`flex items-center gap-2 px-3 py-2.5 rounded-lg text-left text-[11px] font-mono transition-all cursor-pointer ${selectedChapterId === ch.id ? 'bg-[#21262d] text-white font-bold border-l-2 border-[#bf91f3]' : 'text-gray-400 hover:text-white hover:bg-black/10'}`}
            >
              {ch.icon}
              <span className="truncate">{ch.title.split('. ')[1]}</span>
            </button>
          ))}
        </div>

        {/* Right Side Content Presentation */}
        <div className="flex-1 p-5 overflow-y-auto bg-[#02050a]/40 scrollbar-thin scrollbar-thumb-[#30363d]">
          {currentChapter && (
            <div className="space-y-4 animate-fadeIn">
              <div className="flex items-center gap-2 border-b border-[#21262d] pb-2">
                <span className="text-xs font-mono font-bold text-yellow-400 uppercase tracking-wider">{currentChapter.title}</span>
              </div>
              <div>{currentChapter.content}</div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
