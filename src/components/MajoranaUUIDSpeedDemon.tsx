/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, useRef } from 'react';
import { QubitParam } from '../types';
import { Gauge, HelpCircle, Activity, Play } from 'lucide-react';

const PREDEFINED_PARAMS: QubitParam[] = [
  { name: 'qubit_gate_us_e3', instructionSet: 'gate-based', speed: 'us', errorRate: 0.001, errorRateStr: '10^-3' },
  { name: 'qubit_gate_ns_e3', instructionSet: 'gate-based', speed: 'ns', errorRate: 0.001, errorRateStr: '10^-3' },
  { name: 'qubit_maj_ns_e4', instructionSet: 'Majorana', speed: 'ns', errorRate: 0.0001, errorRateStr: '10^-4' },
  { name: 'qubit_maj_ns_e6', instructionSet: 'Majorana', speed: 'ns', errorRate: 0.000001, errorRateStr: '10^-6' }
];

export default function MajoranaUUIDSpeedDemon({ addLog }: { addLog: (msg: string, subsystem: string, level: 'info' | 'warn' | 'error' | 'success') => void }) {
  const [selectedParam, setSelectedParam] = useState<QubitParam>(PREDEFINED_PARAMS[3]);
  const [isSimulating, setIsSimulating] = useState(false);
  const [rate, setRate] = useState(0.8); // Normalized 0-1 corresponding to 0M to 120M IDs/sec
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [entropy, setEntropy] = useState(0.99);
  const [temperature, setTemperature] = useState(0.01); // mK dilution fridge temp
  
  // Benchmark state
  const [generatedCount, setGeneratedCount] = useState(0);

  // Chart data state
  const dataPointsRef = useRef<number[]>(Array(30).fill(0.1));

  useEffect(() => {
    if (!isSimulating) return;

    let totalGen = 0;
    const interval = setInterval(() => {
      // Speed multiplier based on selected config
      const isMaj = selectedParam.instructionSet === 'Majorana';
      const isNs = selectedParam.speed === 'ns';
      
      let targetRate = 5; // Million IDs/sec
      if (isNs) targetRate = 12;
      if (isMaj && isNs) {
        // Majorana nanosecond breaks the wall cleanly!
        targetRate = selectedParam.name === 'qubit_maj_ns_e6' ? 104 : 85; 
      }

      // Add slight jitter
      const currRate = targetRate + (Math.random() - 0.5) * (targetRate * 0.08);
      // Translate to scale 0-1 for the dial
      setRate(currRate / 120);

      const computedEntropy = 1.0 - (selectedParam.errorRate * (1 + Math.random() * 0.5));
      setEntropy(computedEntropy);

      // Temperature changes based on speed
      const targetTemp = isMaj ? 12 : 280; // Dilution fridge temperature vs standard environment
      setTemperature(targetTemp + (currRate * 0.4));

      // Append data points
      dataPointsRef.current = [...dataPointsRef.current.slice(1), currRate];

      // Draw onto canvas
      drawChart();

      // Log milestones
      totalGen += currRate * 100000;
      setGeneratedCount(totalGen);

      if (Math.random() < 0.2) {
        if (currRate > 10) {
          addLog(`[BENCHMARK] Exceeded RFC4122 boundary! Generated ${(currRate).toFixed(1)}M post-binary UUIDs per second.`, 'SYSTEM', 'success');
        } else {
          addLog(`[BENCHMARK] Generating ${(currRate).toFixed(1)}M IDs/sec. Bound to classical millisecond clock resolution constraint.`, 'SYSTEM', 'info');
        }
      }
    }, 150);

    return () => clearInterval(interval);
  }, [isSimulating, selectedParam, addLog]);

  const drawChart = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const width = canvas.width;
    const height = canvas.height;
    ctx.clearRect(0, 0, width, height);

    // Draw grid
    ctx.strokeStyle = '#21262d';
    ctx.lineWidth = 0.5;
    for (let i = 1; i < 4; i++) {
      const y = (height / 4) * i;
      ctx.beginPath();
      ctx.moveTo(0, y);
      ctx.lineTo(width, y);
      ctx.stroke();

      const x = (width / 4) * i;
      ctx.beginPath();
      ctx.moveTo(x, 0);
      ctx.lineTo(x, height);
      ctx.stroke();
    }

    // Draw the limit wall line (10M / sec mark)
    // 10M relative to 120M max is 10/120 * height from bottom
    const wallY = height - (10 / 120) * height;
    ctx.strokeStyle = 'rgba(239, 68, 68, 0.4)';
    ctx.lineWidth = 1.5;
    ctx.setLineDash([4, 4]);
    ctx.beginPath();
    ctx.moveTo(0, wallY);
    ctx.lineTo(width, wallY);
    ctx.stroke();
    ctx.setLineDash([]);
    ctx.fillStyle = 'rgba(239, 68, 68, 0.7)';
    ctx.font = '8px monospace';
    ctx.fillText('10M LIMIT WALL', 5, wallY - 4);

    // Draw data path
    ctx.strokeStyle = selectedParam.instructionSet === 'Majorana' ? '#00ffcc' : '#bf91f3';
    ctx.lineWidth = 2;
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    ctx.beginPath();

    const pts = dataPointsRef.current;
    const step = width / (pts.length - 1);
    
    pts.forEach((pt, idx) => {
      const x = idx * step;
      // Scale: 120M max h
      const y = height - (pt / 120) * height;
      if (idx === 0) {
        ctx.moveTo(x, y);
      } else {
        ctx.lineTo(x, y);
      }
    });
    ctx.stroke();

    // Area fill under graph
    ctx.fillStyle = selectedParam.instructionSet === 'Majorana' ? 'rgba(0, 255, 204, 0.05)' : 'rgba(191, 145, 243, 0.05)';
    ctx.lineTo(width, height);
    ctx.lineTo(0, height);
    ctx.closePath();
    ctx.fill();
  };

  const handleStartBenchmark = () => {
    if (isSimulating) {
      setIsSimulating(false);
      addLog('Majorana speed benchmark terminated.', 'SYSTEM', 'info');
    } else {
      setIsSimulating(true);
      addLog(`Initiating post-binary UUID speed demon compilation mapping. Target parameter: "${selectedParam.name}"`, 'SYSTEM', 'warn');
      addLog('Quantum circuit initializing inside the local emulated heap...', 'ORACLE', 'info');
    }
  };

  return (
    <div className="bg-[#0f141c] border border-[#30363d] rounded-xl p-5 shadow-xl flex flex-col h-[480px]">
      <div className="flex items-center justify-between mb-4 pb-2 border-b border-[#21262d]">
        <div className="flex items-center gap-2">
          <Gauge className="w-5 h-5 text-[#00ffcc]" />
          <div>
            <h2 className="text-gray-200 font-bold font-display leading-tight">Majorana UUID Speed Demon</h2>
            <p className="text-[11px] text-gray-500 font-mono">Bypassing the RFC4122 10,000,000 unit baseline limit</p>
          </div>
        </div>
      </div>

      <div className="flex-1 flex flex-col lg:flex-row gap-5 overflow-hidden">
        {/* Speed Parameters control panel */}
        <div className="w-full lg:w-[220px] shrink-0 flex flex-col justify-between">
          <div className="space-y-3">
            <div>
              <label className="block text-[11px] font-mono text-gray-400 mb-1.5">Qubit Timing Mode:</label>
              <div className="grid grid-cols-1 gap-1.5">
                {PREDEFINED_PARAMS.map((p) => (
                  <button 
                    key={p.name}
                    onClick={() => {
                      if (!isSimulating) setSelectedParam(p);
                    }}
                    disabled={isSimulating}
                    className={`text-left px-3 py-2 rounded border text-xs font-mono transition-all flex items-center justify-between ${selectedParam.name === p.name ? 'border-[#00ffcc] bg-[#00ffcc]/5 text-white' : 'border-[#30363d] bg-black/25 text-gray-400 hover:text-white'} disabled:opacity-50`}
                  >
                    <div>
                      <div className="font-bold">{p.name}</div>
                      <div className="text-[10px] text-gray-500 capitalize">{p.instructionSet} ({p.speed})</div>
                    </div>
                    <div className="text-[10px] text-yellow-400">{p.errorRateStr} err</div>
                  </button>
                ))}
              </div>
            </div>

            {/* Simulated hardware gauges */}
            <div className="grid grid-cols-2 gap-2 text-xs font-mono pt-1 text-gray-400">
              <div className="bg-black/30 border border-[#21262d] p-2 rounded">
                <span className="text-[10px] text-gray-500 block">Sub-Kelvin Temp:</span>
                <span className="text-[#bf91f3] font-bold">{temperature.toFixed(1)} mK</span>
              </div>
              <div className="bg-black/30 border border-[#21262d] p-2 rounded">
                <span className="text-[10px] text-gray-500 block">Fidelity Block:</span>
                <span className="text-[#3fb950] font-bold">{(entropy * 100).toFixed(4)}%</span>
              </div>
            </div>
          </div>

          <button
            onClick={handleStartBenchmark}
            className={`w-full py-2.5 font-mono text-xs font-bold rounded-lg border flex items-center justify-center gap-2 cursor-pointer transition-all ${isSimulating ? 'bg-red-500/10 border-red-500 text-red-500 hover:bg-red-500 hover:text-white' : 'bg-[#00ffcc]/10 border-[#00ffcc] text-[#00ffcc] hover:bg-[#00ffcc] hover:text-black'}`}
          >
            <Play className={`w-4 h-4 ${isSimulating ? 'animate-spin' : ''}`} />
            <span>{isSimulating ? 'HALT BENCHMARK' : 'SHATTER DATA WALL (10M)'}</span>
          </button>
        </div>

        {/* Speed graphs and indicator view */}
        <div className="flex-1 bg-[#02050a] border border-[#21262d] rounded-lg p-4 flex flex-col justify-between overflow-hidden relative">
          <div className="flex justify-between items-start mb-2 border-b border-[#161b22] pb-2">
            <span className="text-[10px] text-[#00ffcc] font-mono flex items-center gap-1">
              <Activity className="w-3.5 h-3.5 animate-pulse" />
              <span>LIVE THROUGHPUT TELEMETRY SCREEN</span>
            </span>
            <span className="text-gray-400 text-xs font-mono">
              Total IDs Generated in Run: <span className="text-yellow-400 font-bold">{generatedCount.toLocaleString()}</span>
            </span>
          </div>

          {/* High speed visual monitor chart */}
          <div className="flex-1 flex items-center justify-center mb-4 relative min-h-[140px]">
            <canvas 
              ref={canvasRef} 
              width={340} 
              height={160} 
              className="w-full h-full max-h-[180px] bg-black/10 rounded border border-[#161b22]"
            />
          </div>

          {/* Active speed speedometer indicator block */}
          <div className="bg-[#161b22] px-4 py-3 rounded-lg border border-[#30363d] flex items-center justify-between">
            <div className="space-y-1">
              <span className="text-[11px] text-gray-500 font-mono uppercase block leading-none">POST-BINARY WAVE CAPACITY RATE</span>
              <span className="text-[26px] font-bold text-white font-display tracking-tight leading-none flex items-baseline gap-1">
                {(rate * 120).toFixed(1)} <span className="text-xs text-[#00ffcc] font-mono">M events per second</span>
              </span>
            </div>
            <div className="text-right space-y-1 font-mono text-[10px]">
              <div>
                <span className="text-gray-500">Limits Bypass:</span>{' '}
                <span className={rate * 120 > 10 ? 'text-[#3fb950] font-bold' : 'text-yellow-400'}>
                  {rate * 120 > 10 ? '✔ UNCAPPED' : '⚠ BOUND'}
                </span>
              </div>
              <div>
                <span className="text-gray-500">Operation Speed:</span>{' '}
                <span className="text-gray-300 font-bold capitalize">{selectedParam.speed} regime</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
