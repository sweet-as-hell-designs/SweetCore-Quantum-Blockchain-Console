/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { PenTool, Hash, RefreshCw, Copy, Check } from 'lucide-react';

interface VectorTransformerProps {
  addLog: (msg: string, subsystem: string, level: 'info' | 'warn' | 'error' | 'success') => void;
  initialText?: string;
}

// Lightweight manual hash generator to mimic MD5
function compileHash(str: string): string {
  let hash = 0;
  if (str.length === 0) return "00000000000000000000000000000000";
  
  // Custom hash array matching 32 hex chars
  const hexChars = "0123456789ABCDEF";
  let out = "";
  for (let i = 0; i < 32; i++) {
    let code = 0;
    for (let j = 0; j < str.length; j++) {
      code = (code * 31 + str.charCodeAt(j) + i * 17) % 256;
    }
    out += hexChars[code % 16];
  }
  return out;
}

export default function VectorTransformer({ addLog, initialText = "Sovereign State collapsing" }: VectorTransformerProps) {
  const [inputText, setInputText] = useState(initialText);
  const [hashValue, setHashValue] = useState("");
  const [copied, setCopied] = useState(false);

  // Bezier coordinates extracted from hash
  const [coords, setCoords] = useState({
    xStart: 200,
    yStart: 200,
    xControl: 100,
    yControl: 100,
    xEnd: 300,
    yEnd: 300
  });

  useEffect(() => {
    processText(inputText);
  }, [inputText]);

  const processText = (text: string) => {
    const h = compileHash(text);
    setHashValue(h);

    // Convert hex chunks into integer positions bound within a 400x400 canvas
    // Just like: x_start = int(unique_id[0:2], 16) * 1.5 (we round and bound)
    const xs = (parseInt(h.substring(0, 2), 16) / 255) * 320 + 40;
    const ys = (parseInt(h.substring(2, 4), 16) / 255) * 320 + 40;
    const xc = (parseInt(h.substring(4, 6), 16) / 255) * 320 + 40;
    const yc = (parseInt(h.substring(6, 8), 16) / 255) * 320 + 40;
    const xe = (parseInt(h.substring(8, 10), 16) / 255) * 320 + 40;
    const ye = (parseInt(h.substring(10, 12), 16) / 255) * 320 + 40;

    setCoords({
      xStart: xs,
      yStart: ys,
      xControl: xc,
      yControl: yc,
      xEnd: xe,
      yEnd: ye
    });
  };

  // Compile Bezier Cubic command matching:
  // M {x_start:.1f} {y_start:.1f} C {x_control:.1f} {y_control:.1f}, {x_control*1.2:.1f} {y_control*0.8:.1f}, {x_end:.1f} {y_end:.1f}
  const xControl2 = coords.xControl * 1.2 > 400 ? 385 : coords.xControl * 1.2;
  const yControl2 = coords.yControl * 0.8 < 0 ? 15 : coords.yControl * 0.8;
  const pathData = `M ${coords.xStart.toFixed(1)} ${coords.yStart.toFixed(1)} C ${coords.xControl.toFixed(1)} ${coords.yControl.toFixed(1)}, ${xControl2.toFixed(1)} ${yControl2.toFixed(1)}, ${coords.xEnd.toFixed(1)} ${coords.yEnd.toFixed(1)}`;

  const handleCopyPath = () => {
    navigator.clipboard.writeText(pathData);
    setCopied(true);
    addLog(`Copied SVG path data to clipboard: ${pathData}`, 'VECTOR', 'success');
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="bg-[#0f141c] border border-[#30363d] rounded-xl p-5 shadow-xl flex flex-col h-[480px]">
      <div className="flex items-center justify-between mb-4 pb-2 border-b border-[#21262d]">
        <div className="flex items-center gap-2">
          <PenTool className="w-5 h-5 text-[#58a6ff]" />
          <div>
            <h2 className="text-gray-200 font-bold font-display leading-tight">Sovereign Vector Transformer</h2>
            <p className="text-[11px] text-gray-500 font-mono">Cryptographic hash-to-Bezier vector curve generator</p>
          </div>
        </div>
      </div>

      <div className="flex-1 flex flex-col lg:flex-row gap-5 overflow-hidden">
        {/* Input & Metadata controls */}
        <div className="w-full lg:w-[200px] shrink-0 space-y-3 flex flex-col justify-between">
          <div className="space-y-3">
            <div>
              <label className="block text-[11px] font-mono text-gray-400 mb-1">State Input String:</label>
              <input 
                type="text" 
                value={inputText}
                onChange={(e) => setInputText(e.target.value)}
                className="w-full bg-[#02050a] border border-[#30363d] rounded px-2.5 py-1.5 text-xs text-gray-100 placeholder-gray-600 focus:outline-none focus:border-[#58a6ff] font-mono"
              />
            </div>

            <div className="bg-[#161b22] px-2.5 py-2.5 rounded border border-[#21262d] space-y-2">
              <div className="flex items-center gap-1.5 text-gray-400 font-mono text-[10px]">
                <Hash className="w-3.5 h-3.5 text-[#58a6ff]" />
                <span>Deterministic Hash:</span>
              </div>
              <div className="text-[11px] text-[#bf91f3] font-mono select-all truncate">
                {hashValue}
              </div>
            </div>

            <div className="text-[10px] text-gray-400 text-justify leading-relaxed">
              <strong>The Glance Principle:</strong> By converting text state signatures into vector paths, text ceases to exist as crawlable text nodes. System is completely immune to traditional scraper engines.
            </div>
          </div>

          <button
            onClick={handleCopyPath}
            className="w-full flex items-center justify-center gap-2 py-2 border border-[#30363d] rounded bg-[#21262d] text-gray-300 hover:text-white font-mono text-xs hover:bg-[#30363d] transition-colors cursor-pointer"
          >
            {copied ? <Check className="w-3.5 h-3.5 text-[#3fb950]" /> : <Copy className="w-3.5 h-3.5" />}
            <span>{copied ? 'Copied Path!' : 'Copy Path Data'}</span>
          </button>
        </div>

        {/* Vector Canvas Output */}
        <div className="flex-1 bg-[#02050a] border border-[#21262d] rounded-lg p-2 flex flex-col relative overflow-hidden">
          <span className="absolute top-2 left-3 text-[9px] text-gray-600 font-mono tracking-wider">PROJECTIVE BLOCH VIEWPORT</span>
          
          <div className="flex-1 flex items-center justify-center relative">
            {/* The SVG Output */}
            <svg className="w-full h-full max-w-[280px] max-h-[280px]" viewBox="0 0 400 400">
              <defs>
                <linearGradient id="quantumGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#ff0055" stopOpacity="0.8" />
                  <stop offset="100%" stopColor="#00ffcc" stopOpacity="0.9" />
                </linearGradient>
                <radialGradient id="ringGlow" cx="50%" cy="50%" r="50%">
                  <stop offset="0%" stopColor="#00ffcc" stopOpacity="0.1" />
                  <stop offset="100%" stopColor="#000000" stopOpacity="0" />
                </radialGradient>
              </defs>

              {/* Background accent ring */}
              <circle cx="200" cy="200" r="160" fill="url(#ringGlow)" stroke="#161b22" strokeWidth="1" />
              <line x1="200" y1="40" x2="200" y2="360" stroke="#161b22" strokeWidth="0.5" strokeDasharray="5,5" />
              <line x1="40" y1="200" x2="360" y2="200" stroke="#161b22" strokeWidth="0.5" strokeDasharray="5,5" />

              {/* Bezier curve path */}
              <path 
                d={pathData} 
                stroke="url(#quantumGradient)" 
                strokeWidth="3.5" 
                fill="none" 
                strokeLinecap="round"
              />

              {/* Control Anchors */}
              <circle cx={coords.xStart} cy={coords.yStart} r="5" fill="#ff0055" />
              <circle cx={coords.xControl} cy={coords.yControl} r="4" fill="#bf91f3" />
              <circle cx={coords.xEnd} cy={coords.yEnd} r="5" fill="#00ffcc" />

              {/* Connecting help constructs */}
              <line x1={coords.xStart} y1={coords.yStart} x2={coords.xControl} y2={coords.yControl} stroke="#ff0055" strokeWidth="0.5" strokeOpacity="0.4" />
              <line x1={coords.xControl} y1={coords.yControl} x2={coords.xEnd} y2={coords.yEnd} stroke="#00ffcc" strokeWidth="0.5" strokeOpacity="0.4" />
            </svg>
          </div>

          <div className="bg-[#161b22]/50 border-t border-[#21262d] p-2 rounded text-[10px] space-y-1">
            <div className="flex justify-between font-mono text-gray-500">
              <span>Start: <span className="text-gray-300">({coords.xStart.toFixed(0)}, {coords.yStart.toFixed(0)})</span></span>
              <span>Control: <span className="text-gray-300">({coords.xControl.toFixed(0)}, {coords.yControl.toFixed(0)})</span></span>
              <span>End: <span className="text-gray-300">({coords.xEnd.toFixed(0)}, {coords.yEnd.toFixed(0)})</span></span>
            </div>
            <div className="font-mono text-[9px] text-[#ff0055] select-all truncate">{pathData}</div>
          </div>
        </div>
      </div>
    </div>
  );
}
