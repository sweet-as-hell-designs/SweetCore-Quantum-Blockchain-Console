/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { Shield, RefreshCw, Layers } from 'lucide-react';
import { WallWalkerNode } from '../types';

interface WallWalkerMapProps {
  addLog: (msg: string, subsystem: string, level: 'info' | 'warn' | 'error' | 'success') => void;
  onNodeCollapse: (nodeId: number, coordinates: string) => void;
}

export default function WallWalkerMap({ addLog, onNodeCollapse }: WallWalkerMapProps) {
  const [nodes, setNodes] = useState<WallWalkerNode[]>([]);
  const [hoveredNode, setHoveredNode] = useState<WallWalkerNode | null>(null);

  // Initialize nodes (e.g. 5x5 or custom cluster)
  useEffect(() => {
    initializeMap();
  }, []);

  const initializeMap = () => {
    const list: WallWalkerNode[] = [];
    const size = 6;
    for (let row = 0; row < size; row++) {
      for (let col = 0; col < size; col++) {
        list.push({
          id: row * size + col,
          x: 40 + col * 60,
          y: 40 + row * 60,
          state: 0,
          decay: 0.1,
          lastTriggeredMs: 0
        });
      }
    }
    setNodes(list);
    addLog('WallWalker Map initialized: 36 topological nodes active.', 'SWARM', 'info');
  };

  // Heartbeat for temporal memory decay
  useEffect(() => {
    const interval = setInterval(() => {
      setNodes((prevNodes) =>
        prevNodes.map((n) => {
          if (n.state === 1) {
            const elapsedSeconds = (Date.now() - n.lastTriggeredMs) / 1000;
            // e^(-t/tau) where tau = 15 seconds for visible decay
            const nextDecay = Math.exp(-elapsedSeconds / 15);
            
            if (nextDecay < 0.05) {
              // Evacuate
              addLog(`Topological node #${n.id} decayed below coherence threshold. Evacuated back to State 0.`, 'SWARM', 'warn');
              return { ...n, state: 0, decay: 0.1 };
            }
            return { ...n, decay: nextDecay };
          }
          return n;
        })
      );
    }, 1000);

    return () => clearInterval(interval);
  }, [addLog]);

  const handleNodeClick = (node: WallWalkerNode) => {
    const coords = `(X:${node.x.toFixed(0)}, Y:${node.y.toFixed(0)})`;
    addLog(`Target node #${node.id} clicked. Bypassing shadow DOM isolation...`, 'SWARM', 'info');
    addLog(`[1<0>1] Node #${node.id}collapsed to State 1 at ${coords}. written active execution token`, 'ORACLE', 'success');
    
    setNodes((prevNodes) =>
      prevNodes.map((n) => {
        if (n.id === node.id) {
          return {
            ...n,
            state: 1,
            decay: 1.0,
            lastTriggeredMs: Date.now()
          };
        }
        return n;
      })
    );

    onNodeCollapse(node.id, coords);
  };

  // Get color based on state and decay value
  const getNodeColor = (node: WallWalkerNode) => {
    if (node.state === 0) return '#101c3c'; // baseline superposition deep blue
    if (node.decay > 0.8) return '#ffffff'; // brilliant white
    if (node.decay > 0.5) return '#ff79c6'; // hot pink
    if (node.decay > 0.2) return '#bd93f9'; // deep purple
    return '#44475a'; // dark grey
  };

  return (
    <div className="bg-[#0f141c] border border-[#30363d] rounded-xl p-5 shadow-xl flex flex-col h-[480px]">
      <div className="flex items-center justify-between mb-4 pb-2 border-b border-[#21262d]">
        <div className="flex items-center gap-2">
          <Layers className="w-5 h-5 text-pink-500" />
          <div>
            <h2 className="text-gray-200 font-bold font-display leading-tight">Sovereign WallWalker Map</h2>
            <p className="text-[11px] text-gray-500 font-mono">Topological Traversal of closed Shadow-DOMs</p>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <button 
            onClick={initializeMap}
            className="p-1.5 border border-[#30363d] rounded-lg bg-[#21262d] text-gray-400 hover:text-white hover:bg-[#30363d] transition-all cursor-pointer"
            title="Reset Lattice Map"
          >
            <RefreshCw className="w-4 h-4" />
          </button>
        </div>
      </div>

      <div className="flex-1 flex gap-4 md:flex-row flex-col overflow-hidden">
        {/* Lattice Render Area */}
        <div className="flex-1 bg-[#02050a] rounded-lg border border-[#21262d] p-2 flex items-center justify-center relative">
          <svg className="w-full h-full max-w-[340px] max-h-[340px]" viewBox="0 0 380 380">
            {/* Draw tracks/links */}
            {nodes.map((node, i) => {
              const rowSize = 6;
              const rightNeighbor = (node.id + 1) % rowSize !== 0 ? nodes[node.id + 1] : null;
              const bottomNeighbor = node.id + rowSize < nodes.length ? nodes[node.id + rowSize] : null;
              return (
                <g key={`links-${node.id}`}>
                  {rightNeighbor && (
                    <line
                      x1={node.x}
                      y1={node.y}
                      x2={rightNeighbor.x}
                      y2={rightNeighbor.y}
                      stroke={node.state === 1 || rightNeighbor.state === 1 ? 'url(#activeTrack)' : '#161b22'}
                      strokeWidth={node.state === 1 || rightNeighbor.state === 1 ? '2' : '1'}
                      strokeDasharray={node.state === 1 || rightNeighbor.state === 1 ? 'none' : '3,3'}
                    />
                  )}
                  {bottomNeighbor && (
                    <line
                      x1={node.x}
                      y1={node.y}
                      x2={bottomNeighbor.x}
                      y2={bottomNeighbor.y}
                      stroke={node.state === 1 || bottomNeighbor.state === 1 ? 'url(#activeTrack)' : '#161b22'}
                      strokeWidth={node.state === 1 || bottomNeighbor.state === 1 ? '2' : '1'}
                      strokeDasharray={node.state === 1 || bottomNeighbor.state === 1 ? 'none' : '3,3'}
                    />
                  )}
                </g>
              );
            })}

            {/* Gradient definition */}
            <defs>
              <linearGradient id="activeTrack" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#ff79c6" stopOpacity="0.4" />
                <stop offset="100%" stopColor="#8be9fd" stopOpacity="0.8" />
              </linearGradient>
            </defs>

            {/* Draw node buttons */}
            {nodes.map((node) => (
              <g key={`node-${node.id}`}>
                <circle
                  cx={node.x}
                  cy={node.y}
                  r="7"
                  fill={getNodeColor(node)}
                  className="cursor-pointer hover:r-9 transition-all duration-300"
                  onClick={() => handleNodeClick(node)}
                  onMouseEnter={() => setHoveredNode(node)}
                  onMouseLeave={() => setHoveredNode(null)}
                />
                {/* Glow ring around collapsed node */}
                {node.state === 1 && (
                  <circle
                    cx={node.x}
                    cy={node.y}
                    r={7 + (1.0 - node.decay) * 12}
                    fill="none"
                    stroke="#ffffff"
                    strokeWidth="1"
                    strokeOpacity={node.decay * 0.5}
                    pointerEvents="none"
                  />
                )}
              </g>
            ))}
          </svg>
        </div>

        {/* Node Telemetry panel */}
        <div className="w-full md:w-[150px] flex flex-col justify-between shrink-0 font-mono text-xs border-l border-[#21262d] pl-4">
          <div className="space-y-4">
            <div className="text-gray-400 border-b border-[#21262d] pb-2 font-bold text-[11px] flex items-center gap-1.5 pt-1">
              <Shield className="w-4 h-4 text-[#8be9fd]" />
              <span>Telemetry</span>
            </div>

            {hoveredNode ? (
              <div className="space-y-2">
                <div>
                  <span className="text-gray-500 block">Node ID:</span>
                  <span className="text-gray-200 font-bold">#{hoveredNode.id}</span>
                </div>
                <div>
                  <span className="text-gray-500 block">Position:</span>
                  <span className="text-[#8be9fd]">X:{hoveredNode.x}, Y:{hoveredNode.y}</span>
                </div>
                <div>
                  <span className="text-gray-500 block">State:</span>
                  <span className={hoveredNode.state === 1 ? "text-white font-bold" : "text-[#58a6ff]"}>
                    {hoveredNode.state === 1 ? "COLLAPSED 1" : "POTENTIAL 0"}
                  </span>
                </div>
                <div>
                  <span className="text-gray-500 block">Coherence:</span>
                  <span className="text-yellow-400">{(hoveredNode.decay * 100).toFixed(0)}%</span>
                </div>
              </div>
            ) : (
              <div className="text-gray-500 italic text-[11px]">
                Hover over a node coordinate inside the planar sieve to read live state dimensions.
              </div>
            )}
          </div>

          <div className="mt-4 pt-4 border-t border-[#21262d] text-[10px] text-gray-500 leading-normal">
            <div><strong>Rule e^(-t/&tau;):</strong></div>
            Nodes clicked decay from brilliant white down to deep grey over a 15-second half-life window.
          </div>
        </div>
      </div>
    </div>
  );
}
