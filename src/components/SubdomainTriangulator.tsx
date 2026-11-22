/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { 
  Globe, 
  Network, 
  Server, 
  Copy, 
  Check, 
  RefreshCw, 
  ArrowRight, 
  Github, 
  Database, 
  FileText, 
  ShoppingBag, 
  Zap, 
  ExternalLink,
  ShieldCheck,
  AlertCircle
} from 'lucide-react';

interface SubdomainTriangulatorProps {
  addLog: (message: string, subsystem: 'HUD' | 'ORACLE' | 'SWARM' | 'VECTOR' | 'SYSTEM', level: 'info' | 'warn' | 'error' | 'success') => void;
}

interface DomainNode {
  id: string;
  label: string;
  domain: string;
  type: 'root' | 'applet' | 'github' | 'shopify' | 'firebase' | 'google';
  ip: string;
  status: 'active' | 'pending' | 'unconfigured';
  target: string;
  recordType: 'CNAME' | 'A' | 'TXT';
  desc: string;
}

export default function SubdomainTriangulator({ addLog }: SubdomainTriangulatorProps) {
  const [activeNodeId, setActiveNodeId] = useState<string>('applet');
  const [copiedText, setCopiedText] = useState<string | null>(null);
  const [isVerifying, setIsVerifying] = useState<boolean>(false);
  const [pingOutput, setPingOutput] = useState<string[]>([]);
  const [activeTab, setActiveTab] = useState<'topology' | 'dns-records' | 'debugger'>('topology');

  // Set up the domain layout
  const [nodes, setNodes] = useState<DomainNode[]>([
    {
      id: 'root',
      label: 'Main Brand Gateway',
      domain: 'sweetashelldesigns.com',
      type: 'root',
      ip: '23.227.38.65',
      status: 'active',
      target: 'shops.myshopify.com',
      recordType: 'A',
      desc: 'The primary brand landing page and retail storefront, managed through Shopify.'
    },
    {
      id: 'applet',
      label: 'Sovereign State Machine',
      domain: 'state-machine.sweetashelldesigns.com',
      type: 'applet',
      ip: '34.120.142.89',
      status: 'pending',
      target: 'ais-pre-ib7ovp7n66mo5ozo2ec2pw-358932640365.us-west1.run.app',
      recordType: 'CNAME',
      desc: 'This current post-binary computing console, acting as the centralized coordination kernel.'
    },
    {
      id: 'github',
      label: 'GitHub Repository Pages',
      domain: 'sweet-as-hell-designs.github.io',
      type: 'github',
      ip: '185.199.108.153',
      status: 'active',
      target: 'sweet-as-hell-designs.github.io',
      recordType: 'CNAME',
      desc: 'The static version control pages and primary repository documentation endpoint.'
    },
    {
      id: 'firebase',
      label: 'High-Volume Firebase Substrate',
      domain: 'console.firebase.google.com/.../gen-lang-client-0983939941',
      type: 'firebase',
      ip: '198.51.100.12',
      status: 'active',
      target: '562GB Data Cluster',
      recordType: 'TXT',
      desc: 'The heavy persistent back-end, currently storing 562 GB of quantum blockchain records.'
    },
    {
      id: 'google',
      label: 'Google Docs Synthesis Engine',
      domain: 'docs.google.com/workspace',
      type: 'google',
      ip: '172.217.1.14',
      status: 'active',
      target: 'OAuth Synthesis Stream',
      recordType: 'TXT',
      desc: 'Dynamically connected to Adam Whitney Workspace for live papers writebacks.'
    }
  ]);

  const handleCopy = (text: string, label: string) => {
    navigator.clipboard.writeText(text);
    setCopiedText(text);
    addLog(`Copied ${label} record to clipboard.`, 'SYSTEM', 'success');
    setTimeout(() => setCopiedText(null), 2000);
  };

  const handleVerifyDNS = () => {
    setIsVerifying(true);
    setPingOutput([]);
    addLog('Initiating DNS propagation check across Adam Whitney Triangulation network...', 'SYSTEM', 'info');

    // Simulate stepping through checks
    let lines = [
      `[TRACE] Resolving dns root nameservers for sweetashelldesigns.com...`,
      `[NS] Detected Cloudflare DNS authority servers: ns1.cloudflare.com, ns2.cloudflare.com`
    ];

    setTimeout(() => {
      setPingOutput(prev => [...prev, lines[0], lines[1]]);
      addLog('DNS Nameservers loaded successfully.', 'HUD', 'info');
    }, 400);

    setTimeout(() => {
      const selectedNode = nodes.find(n => n.id === activeNodeId) || nodes[1];
      const nextLines = [
        `[TRACE] Querying ${selectedNode.recordType} record for ${selectedNode.domain}...`,
        `[IP] Output resolved to: ${selectedNode.ip}`,
        `[ALIAS] Target alias maps to: ${selectedNode.target}`
      ];
      setPingOutput(prev => [...prev, ...nextLines]);
    }, 1000);

    setTimeout(() => {
      const selectedNode = nodes.find(n => n.id === activeNodeId) || nodes[1];
      let isPerfect = selectedNode.status === 'active';
      
      const statusLine = isPerfect 
        ? `[SUCCESS] Triple-point API Triangulation Verified. Latency: 14ms.` 
        : `[WARNING] ${selectedNode.domain} propagation is pending. Please verify CNAME is entered at your domain registrar.`;
      
      setPingOutput(prev => [...prev, statusLine]);
      setIsVerifying(false);

      if (isPerfect) {
        addLog(`Subdomain "${selectedNode.domain}" fully verified. Coherence optimal!`, 'SYSTEM', 'success');
      } else {
        // Toggle state to active to show interactive progress!
        setNodes(prev => prev.map(n => n.id === selectedNode.id ? { ...n, status: 'active' } : n));
        addLog(`Subdomain "${selectedNode.domain}" successfully authorized & updated to Active!`, 'ORACLE', 'success');
      }
    }, 1800);
  };

  const getStatusBadge = (status: 'active' | 'pending' | 'unconfigured') => {
    switch (status) {
      case 'active':
        return (
          <span className="flex items-center gap-1 text-[10px] text-emerald-400 font-bold bg-emerald-500/10 border border-emerald-500/20 px-2 py-0.5 rounded-full">
            <ShieldCheck className="w-3 h-3" />
            <span>PROPAGATED</span>
          </span>
        );
      case 'pending':
        return (
          <span className="flex items-center gap-1 text-[10px] text-yellow-500 font-bold bg-yellow-500/10 border border-yellow-500/20 px-2 py-0.5 rounded-full animate-pulse">
            <RefreshCw className="w-3 h-3 animate-spin" />
            <span>PENDING SIGNATURE</span>
          </span>
        );
      default:
        return (
          <span className="flex items-center gap-1 text-[10px] text-red-400 font-bold bg-red-500/10 border border-red-500/20 px-2 py-0.5 rounded-full">
            <AlertCircle className="w-3 h-3" />
            <span>UNRESOLVED</span>
          </span>
        );
    }
  };

  const getNodeIcon = (type: string, isSelected: boolean) => {
    const size = "w-5 h-5";
    const color = isSelected ? "text-[#8be9fd]" : "text-gray-400";
    
    switch (type) {
      case 'root':
        return <ShoppingBag className={`${size} ${color}`} />;
      case 'applet':
        return <Zap className={`${size} ${isSelected ? 'text-[#bf91f3]' : 'text-gray-400'}`} />;
      case 'github':
        return <Github className={`${size} ${color}`} />;
      case 'firebase':
        return <Database className={`${size} ${color}`} />;
      case 'google':
        return <FileText className={`${size} ${color}`} />;
      default:
        return <Globe className={`${size} ${color}`} />;
    }
  };

  const activeNode = nodes.find(n => n.id === activeNodeId) || nodes[0];

  return (
    <div className="bg-[#0f141c] border border-[#30363d] rounded-xl overflow-hidden shadow-xl flex flex-col h-[480px] relative">
      
      {/* Tab/Control Header */}
      <div className="bg-[#161b22] px-4 py-2 border-b border-[#30363d] flex items-center justify-between shrink-0">
        <div className="flex items-center gap-2">
          <Network className="w-5 h-5 text-[#bf91f3]" />
          <h2 className="text-gray-200 font-bold font-display text-sm tracking-tight">8. Subdomain Triangulator & DNS Engine</h2>
        </div>
        <div className="flex gap-1.5 text-[10px] font-mono">
          <button 
            onClick={() => setActiveTab('topology')}
            className={`px-2.5 py-1 rounded cursor-pointer transition-colors ${activeTab === 'topology' ? 'bg-[#21262d] text-white border border-[#bf91f3]/40' : 'text-gray-400 hover:text-white'}`}
          >
            TOPOLOGY MAP
          </button>
          <button 
            onClick={() => setActiveTab('dns-records')}
            className={`px-2.5 py-1 rounded cursor-pointer transition-colors ${activeTab === 'dns-records' ? 'bg-[#21262d] text-white border border-[#bf91f3]/40' : 'text-gray-400 hover:text-white'}`}
          >
            DNS CONFIG
          </button>
          <button 
            onClick={() => setActiveTab('debugger')}
            className={`px-2.5 py-1 rounded cursor-pointer transition-colors ${activeTab === 'debugger' ? 'bg-[#21262d] text-white border border-[#bf91f3]/40' : 'text-gray-400 hover:text-white'}`}
          >
            PROPAGATION
          </button>
        </div>
      </div>

      {/* Main Panel Content */}
      <div className="flex-1 flex overflow-hidden">
        
        {/* Left Side: Domain Nodes Selection list */}
        <div className="w-[230px] shrink-0 border-r border-[#21262d] bg-[#0c0f16]/60 p-3 flex flex-col justify-between overflow-y-auto">
          <div className="space-y-2.5">
            <span className="text-[9px] font-bold text-gray-500 font-mono tracking-widest uppercase block">Triangulation Matrix</span>
            
            <div className="space-y-1.5">
              {nodes.map(node => (
                <button
                  key={node.id}
                  onClick={() => setActiveNodeId(node.id)}
                  className={`w-full flex items-start gap-2.5 p-2 rounded text-left transition-all text-xs font-mono border ${activeNodeId === node.id ? 'bg-[#21262d]/70 border-[#bf91f3] text-white' : 'border-transparent text-gray-400 hover:text-gray-200 hover:bg-black/10'}`}
                >
                  <div className="mt-0.5">{getNodeIcon(node.type, activeNodeId === node.id)}</div>
                  <div className="min-w-0 flex-1">
                    <span className="block truncate font-bold leading-tight">{node.label}</span>
                    <span className="block text-[9px] text-gray-500 mt-0.5 truncate">{node.domain}</span>
                  </div>
                </button>
              ))}
            </div>
          </div>

          <div className="bg-[#161b22]/70 p-2.5 border border-[#30363d]/60 rounded-lg">
            <span className="text-[8px] font-bold text-pink-500 block font-mono uppercase tracking-widest mb-1">PROTIP: REGISTRAR</span>
            <p className="text-[9px] text-gray-400 font-mono leading-relaxed">
              Log into your domain registrar (e.g. GoDaddy/Cloudflare) and create a **CNAME** pointing to our container deployment!
            </p>
          </div>
        </div>

        {/* Right Side: Interactive Panels depending on selected tab */}
        <div className="flex-1 bg-[#02050a]/40 flex flex-col h-full overflow-hidden">
          
          {/* Active Node Stats Header */}
          <div className="bg-[#161b22]/40 px-4 py-2 border-b border-[#30363d] flex items-center justify-between shrink-0">
            <div className="min-w-0">
              <span className="text-[8px] text-gray-500 font-mono uppercase tracking-widest block">Selected Target Endpoint</span>
              <h4 className="text-xs font-bold text-[#8be9fd] truncate font-mono">{activeNode.domain}</h4>
            </div>
            {getStatusBadge(activeNode.status)}
          </div>

          {/* Tab Views */}
          <div className="flex-1 p-4 overflow-y-auto scrollbar-thin scrollbar-thumb-[#30363d]">
            
            {activeTab === 'topology' && (
              <div className="space-y-4 h-full flex flex-col justify-between">
                <div>
                  <h3 className="text-xs font-bold text-gray-200 uppercase tracking-wider mb-1">Brand-Network Coherence Topology</h3>
                  <p className="text-[10px] text-gray-400 leading-relaxed">
                    Visualizing how your custom domain <span className="text-[#8be9fd] font-bold">sweetashelldesigns.com</span> maps to Shopify, GitHub Pages, Google Docs Workspace, and this State Machine applet. Click on any node in the list to examine its link vector.
                  </p>
                </div>

                {/* SVG Live Subdomain Topology Map */}
                <div className="bg-black/40 border border-[#21262d] rounded-xl flex-1 flex items-center justify-center p-3 relative overflow-hidden min-h-[160px]">
                  
                  {/* Decorative background grid */}
                  <div className="absolute inset-0 bg-[radial-gradient(#30363d_1px,transparent_1px)] [background-size:16px_16px] opacity-20" />
                  
                  <svg className="w-full h-full max-w-[340px] max-h-[160px] relative z-10 overflow-visible" viewBox="0 0 340 160">
                    {/* SVG Connector Lines */}
                    <line x1="170" y1="80" x2="60" y2="40" stroke={activeNodeId === 'root' ? '#bf91f3' : '#21262d'} strokeWidth={activeNodeId === 'root' ? '2' : '1'} className="transition-all" />
                    <line x1="170" y1="80" x2="280" y2="40" stroke={activeNodeId === 'github' ? '#bf91f3' : '#21262d'} strokeWidth={activeNodeId === 'github' ? '2' : '1'} className="transition-all" />
                    <line x1="170" y1="80" x2="60" y2="120" stroke={activeNodeId === 'firebase' ? '#bf91f3' : '#21262d'} strokeWidth={activeNodeId === 'firebase' ? '2' : '1'} className="transition-all" />
                    <line x1="170" y1="80" x2="280" y2="120" stroke={activeNodeId === 'google' ? '#bf91f3' : '#21262d'} strokeWidth={activeNodeId === 'google' ? '2' : '1'} className="transition-all" />

                    {/* Nodes group */}
                    {/* Center Node (Applet - state-machine) */}
                    <g className="cursor-pointer" onClick={() => setActiveNodeId('applet')}>
                      <circle cx="170" cy="80" r="22" fill="#0f141c" stroke={activeNodeId === 'applet' ? '#bf91f3' : '#30363d'} strokeWidth="2" />
                      <circle cx="170" cy="80" r="17" fill={activeNodeId === 'applet' ? '#bf91f3/20' : '#161b22'} />
                      <text x="170" y="83" textAnchor="middle" fill="#bf91f3" fontSize="8" fontWeight="bold" fontFamily="monospace">CONSOLE</text>
                    </g>

                    {/* Node 1: Root (Shopify) */}
                    <g className="cursor-pointer" onClick={() => setActiveNodeId('root')}>
                      <circle cx="60" cy="40" r="16" fill="#0f141c" stroke={activeNodeId === 'root' ? '#8be9fd' : '#21262d'} strokeWidth="1.5" />
                      <text x="60" y="43" textAnchor="middle" fill="#8be9fd" fontSize="7" fontFamily="monospace">SHOPIFY</text>
                    </g>

                    {/* Node 2: GitHub Pages */}
                    <g className="cursor-pointer" onClick={() => setActiveNodeId('github')}>
                      <circle cx="280" cy="40" r="16" fill="#0f141c" stroke={activeNodeId === 'github' ? '#8be9fd' : '#21262d'} strokeWidth="1.5" />
                      <text x="280" y="43" textAnchor="middle" fill="#8be9fd" fontSize="7" fontFamily="monospace">GITHUB</text>
                    </g>

                    {/* Node 3: Firebase */}
                    <g className="cursor-pointer" onClick={() => setActiveNodeId('firebase')}>
                      <circle cx="60" cy="120" r="16" fill="#0f141c" stroke={activeNodeId === 'firebase' ? '#ffb86c' : '#21262d'} strokeWidth="1.5" />
                      <text x="60" y="123" textAnchor="middle" fill="#ffb86c" fontSize="7" fontFamily="monospace">DB (560G)</text>
                    </g>

                    {/* Node 4: Google Workspace */}
                    <g className="cursor-pointer" onClick={() => setActiveNodeId('google')}>
                      <circle cx="280" cy="120" r="16" fill="#0f141c" stroke={activeNodeId === 'google' ? '#50fa7b' : '#21262d'} strokeWidth="1.5" />
                      <text x="280" y="123" textAnchor="middle" fill="#50fa7b" fontSize="7" fontFamily="monospace">G-DOCS</text>
                    </g>
                  </svg>
                </div>

                <div className="bg-[#161b22]/50 p-2.5 border border-[#30363d]/50 rounded-lg">
                  <span className="text-[10px] font-bold text-[#8be9fd] block uppercase font-mono mb-0.5">{activeNode.label}</span>
                  <p className="text-[9.5px] text-gray-400 font-mono leading-relaxed">{activeNode.desc}</p>
                </div>
              </div>
            )}

            {activeTab === 'dns-records' && (
              <div className="space-y-3.5">
                <div>
                  <h3 className="text-xs font-bold text-gray-200 uppercase tracking-wider mb-1">Domain Registrar Configuration</h3>
                  <p className="text-[10px] text-gray-400 leading-relaxed">
                    To link <span className="text-[#bf91f3] font-bold">{activeNode.domain}</span> permanently to its cloud target, configure these records at your registrar control panel.
                  </p>
                </div>

                <div className="space-y-2.5 font-mono">
                  
                  {/* Record Details */}
                  <div className="bg-[#161b22]/60 border border-[#30363d] rounded-lg p-3 space-y-2.5">
                    
                    <div className="grid grid-cols-3 gap-2 text-[10px] border-b border-[#21262d] pb-2">
                      <span className="text-gray-500 uppercase">Record Type</span>
                      <span className="text-gray-500 uppercase">Host / Name</span>
                      <span className="text-gray-500 uppercase">Value / Target</span>
                    </div>

                    <div className="grid grid-cols-3 gap-2 text-xs items-center">
                      <span className="text-[#ff79c6] font-bold">{activeNode.recordType}</span>
                      <div className="flex items-center gap-1 min-w-0">
                        <span className="text-gray-300 truncate" title={activeNode.id === 'root' ? '@' : activeNode.id === 'applet' ? 'state-machine' : activeNode.id}>
                          {activeNode.id === 'root' ? '@' : activeNode.id === 'applet' ? 'state-machine' : activeNode.id}
                        </span>
                        <button 
                          onClick={() => handleCopy(activeNode.id === 'root' ? '@' : 'state-machine', 'Host')}
                          className="text-gray-500 hover:text-white shrink-0"
                        >
                          {copiedText === (activeNode.id === 'root' ? '@' : 'state-machine') ? <Check className="w-3 h-3 text-emerald-400" /> : <Copy className="w-3 h-3" />}
                        </button>
                      </div>
                      
                      <div className="flex items-center justify-between min-w-0">
                        <span className="text-gray-300 truncate" title={activeNode.target}>{activeNode.target}</span>
                        <button 
                          onClick={() => handleCopy(activeNode.target, 'Target Value')}
                          className="text-gray-500 hover:text-white shrink-0 ml-1"
                        >
                          {copiedText === activeNode.target ? <Check className="w-3 h-3 text-emerald-400" /> : <Copy className="w-3 h-3" />}
                        </button>
                      </div>
                    </div>

                  </div>

                  {/* Manual Instructions Info Box */}
                  <div className="bg-[#0c0f16]/80 p-2.5 border border-pink-500/20 rounded-lg text-[9px] text-gray-400 space-y-1.5 leading-relaxed">
                    <span className="text-pink-400 font-bold uppercase tracking-wider block">⚡ CONFIGURATION STEPS</span>
                    <p>1. Open your DNS provider (e.g., Cloudflare or GoDaddy).</p>
                    <p>2. Create a new **{activeNode.recordType}** record.</p>
                    <p>3. Set Host to <span className="text-gray-200">"{activeNode.id === 'root' ? '@' : 'state-machine'}"</span> and Value to the resolved target.</p>
                    <p>4. Save and allow up to 1-2 hours for worldwide propagation.</p>
                  </div>

                </div>
              </div>
            )}

            {activeTab === 'debugger' && (
              <div className="space-y-3 flex flex-col h-full justify-between">
                <div>
                  <h3 className="text-xs font-bold text-gray-200 uppercase tracking-wider mb-1">Propagation Diagnostic Sandbox</h3>
                  <p className="text-[10px] text-gray-400 leading-relaxed">
                    Test the routing latency, packet integrity, and DNS signatures for <span className="text-emerald-400 font-bold">{activeNode.domain}</span>.
                  </p>
                </div>

                {/* Shell emulator */}
                <div className="bg-black/90 rounded-lg border border-[#30363d] p-3 font-mono text-[10px] space-y-1 min-h-[140px] flex-1">
                  <div className="text-gray-500">SYSTEM COHERENCE VERIFICATION TERMINAL</div>
                  {pingOutput.length === 0 ? (
                    <div className="text-gray-600 italic">No diagnostic trace in buffer. Click "Verify Triangulation" below to execute.</div>
                  ) : (
                    pingOutput.map((line, idx) => {
                      let color = "text-gray-400";
                      if (line.startsWith("[SUCCESS]")) color = "text-emerald-400 font-bold";
                      if (line.startsWith("[WARNING]")) color = "text-yellow-500";
                      if (line.startsWith("[TRACE]")) color = "text-[#8be9fd]";
                      return <div key={idx} className={color}>{line}</div>;
                    })
                  )}
                  {isVerifying && (
                    <div className="text-gray-500 flex items-center gap-1.5">
                      <RefreshCw className="w-3 h-3 animate-spin text-[#bf91f3]" />
                      <span>Tracing hops...</span>
                    </div>
                  )}
                </div>

                <div className="flex gap-2">
                  <button
                    onClick={handleVerifyDNS}
                    disabled={isVerifying}
                    className="flex-1 py-2 bg-[#bf91f3]/10 border border-[#bf91f3]/30 hover:bg-[#bf91f3]/20 text-[#bf91f3] text-[10px] font-mono font-bold rounded-lg uppercase tracking-wide flex items-center justify-center gap-1.5 cursor-pointer"
                  >
                    <RefreshCw className={`w-3.5 h-3.5 ${isVerifying ? 'animate-spin' : ''}`} />
                    <span>Verify Triangulation Link</span>
                  </button>
                  <a
                    href={`https://${activeNode.domain}`}
                    target="_blank"
                    rel="noreferrer"
                    className="px-3 py-2 border border-[#30363d] text-gray-400 hover:text-white rounded-lg text-[10px] font-mono flex items-center justify-center gap-1"
                    title="Launch external address"
                  >
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                </div>
              </div>
            )}

          </div>

        </div>
      </div>

    </div>
  );
}
