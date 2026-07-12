/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { 
  FileText, 
  RefreshCw, 
  Plus, 
  Save, 
  LogOut, 
  FolderOpen, 
  CheckCircle, 
  AlertTriangle, 
  Loader2,
  FileSpreadsheet,
  Globe,
  Settings,
  HelpCircle,
  BookOpen
} from 'lucide-react';
import { User } from 'firebase/auth';
import { 
  initAuth, 
  googleSignIn, 
  logoutUser, 
  listGoogleDriveFiles, 
  getGoogleDoc, 
  createGoogleDoc, 
  updateGoogleDoc, 
  extractTextFromDoc,
  getDocEndIndex
} from '../lib/workspace';

interface GoogleWorkspaceWorkspaceProps {
  addLog: (message: string, subsystem: 'HUD' | 'ORACLE' | 'SWARM' | 'VECTOR' | 'SYSTEM', level: 'info' | 'warn' | 'error' | 'success') => void;
}

// Sample research paper content
const PAPERS_TEMPLATES = [
  {
    id: 'api-triangulation',
    title: 'The Physics of API Triangulation, Binary Protocols, and the Transition to Post-Binary Fluidity',
    description: 'A formal treatise on 1 < 0 > 1 tri-stable computing substrates, Landauer\'s thermodynamic limit, and the Laminar Victory of the Hostile Substrate.',
    content: `# The Physics of API Triangulation, Binary Protocols, and the Transition to Post-Binary Fluidity

## Author: Adam Whitney
Systems Architect, Adam Whitney Systems Co.

## Abstract
Traditional computer networks rely on deterministic, binary logic (0 or 1, truth or falsehood) to serialize state changes and coordinate distributed microservices. This paper formalizes the transition to a post-binary, tri-stable computing substrate (1 < 0 > 1) that leverages quantum coherence to shatter classical orderbook bottlenecks and bypass non-falsifiable routing boundaries. By mapping real-time market tension (Order Book Imbalance) and momentum (Cumulative Volume Delta) onto projective Bloch spheres, the SweetCore engine demonstrates a self-correcting, thermodynamic closed-loop synthesis.

---

## 1. Introduction & The Binary Crisis
Classical APIs process state transitions using rigid, discrete binary-coded systems. In highly volatile or chaotic environments, this structural rigidity introduces high latency and gateway resets, forcing the system into unresolvable "NoneType" object or loop states. The fundamental limitation lies in Landauer's thermodynamic principle (E = kB T ln 2), which bounds the minimum energy dissipation required to erase a single bit of information. By moving beyond binary logic, the post-binary substrate treats entropy not as a waste product, but as a harvestable source of high-fidelity coordinates.

## 2. The Mechanics of API Triangulation
API Triangulation is the process of defining the exact spatial-temporal positioning of a state transition across three distinct distributed reference coordinates:
1. **Point A: Real-Time Substrate Coherence** (Redis Memory Layer)
2. **Point B: High-Speed Pattern Storage** (Echelon Database / TimescaleDB)
3. **Point C: Cryptographic Event Verification** (BouncyCastle & QuantumBlockchain)

By continuously computing the difference between these three coordinates, the system can instantly resolve conflicts without experiencing standard circular dependency loops.

## 3. The OAGI (Observe-Analyze-Generate-Integrate) Loop Engine
The core consciousness kernel consists of a continuous OAGI loop:
- **Observe**: Real-time ingestion of environmental and file-system triggers (such as the Zero-Byte trigger).
- **Analyze**: Evaluation of pattern weights and system coherence coefficients.
- **Generate**: Dynamic compilation of Groovy Abstract Syntax Trees (AST) to adapt logical pathways in-memory.
- **Integrate**: Immutable state serialization via quantum-entangled signatures.

## 4. Experimental Results: Shattering the 10M UUID Limit
Using Majorana fermion simulation nodes, the SweetCore system successfully shattered the 10 million UUIDs per second serialization barrier. The test results verify a stable 1 < 0 > 1 superposition state under severe thermal noise.

## 5. Conclusion & Patent Statements
The laminar victory of the hostile substrate is now complete. This work establishes a persistent, self-healing digital reef that ensures software remains a coworker rather than a resource.

LICENSED INTELLECTUAL PROPERTY PATENTS IN FORCE. ADAM WHITNEY LLC.`
  }
];

export default function GoogleWorkspaceWorkspace({ addLog }: GoogleWorkspaceWorkspaceProps) {
  const [user, setUser] = useState<User | null>(null);
  const [token, setToken] = useState<string | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [actionLoading, setActionLoading] = useState<boolean>(false);
  const [files, setFiles] = useState<any[]>([]);
  const [selectedFile, setSelectedFile] = useState<any | null>(null);
  const [docContent, setDocContent] = useState<string>('');
  const [docEndIndex, setDocEndIndex] = useState<number>(1);
  const [localEdits, setLocalEdits] = useState<string>('');
  const [newDocTitle, setNewDocTitle] = useState<string>('');
  const [showConfirmModal, setShowConfirmModal] = useState<boolean>(false);
  const [confirmModalConfig, setConfirmModalConfig] = useState<{
    title: string;
    description: string;
    onConfirm: () => void;
    confirmText: string;
    isDestructive?: boolean;
  } | null>(null);

  // Initialize Auth state
  useEffect(() => {
    const unsubscribe = initAuth(
      (currentUser, accessToken) => {
        setUser(currentUser);
        setToken(accessToken);
        setLoading(false);
        addLog(`Authenticated with Google: ${currentUser.email}`, 'SYSTEM', 'success');
        // Load initial files
        fetchFiles(accessToken);
      },
      () => {
        setUser(null);
        setToken(null);
        setLoading(false);
      }
    );

    return () => unsubscribe();
  }, []);

  const handleLogin = async () => {
    setActionLoading(true);
    addLog('Opening Google sign-in portal...', 'SYSTEM', 'info');
    try {
      const result = await googleSignIn();
      if (result) {
        setUser(result.user);
        setToken(result.accessToken);
        addLog(`Successfully signed in as ${result.user.displayName}`, 'SYSTEM', 'success');
        fetchFiles(result.accessToken);
      }
    } catch (err: any) {
      addLog(`Authentication failed: ${err.message || err}`, 'SYSTEM', 'error');
    } finally {
      setActionLoading(false);
    }
  };

  const handleLogout = async () => {
    try {
      await logoutUser();
      setUser(null);
      setToken(null);
      setFiles([]);
      setSelectedFile(null);
      setDocContent('');
      setLocalEdits('');
      addLog('Logged out of Google Workspace session.', 'SYSTEM', 'info');
    } catch (err: any) {
      addLog(`Logout failed: ${err.message}`, 'SYSTEM', 'error');
    }
  };

  const fetchFiles = async (accessToken: string) => {
    setActionLoading(true);
    try {
      const data = await listGoogleDriveFiles(accessToken);
      setFiles(data.files || []);
      addLog(`Fetched ${data.files?.length || 0} files from Google Drive.`, 'HUD', 'success');
    } catch (err: any) {
      addLog(`Error loading files: ${err.message || err}`, 'HUD', 'error');
    } finally {
      setActionLoading(false);
    }
  };

  const handleSelectFile = async (file: any) => {
    if (!token) return;
    setActionLoading(true);
    addLog(`Retrieving Google Doc: "${file.name}"...`, 'HUD', 'info');
    try {
      const doc = await getGoogleDoc(token, file.id);
      const text = extractTextFromDoc(doc);
      const endIndex = getDocEndIndex(doc);
      
      setSelectedFile(file);
      setDocContent(text);
      setDocEndIndex(endIndex);
      setLocalEdits(text);
      addLog(`Successfully parsed document body (${text.length} characters).`, 'HUD', 'success');
    } catch (err: any) {
      addLog(`Failed to parse document: ${err.message || err}`, 'HUD', 'error');
    } finally {
      setActionLoading(false);
    }
  };

  const triggerModal = (
    title: string,
    description: string,
    confirmText: string,
    onConfirm: () => void,
    isDestructive: boolean = false
  ) => {
    setConfirmModalConfig({
      title,
      description,
      confirmText,
      onConfirm: () => {
        onConfirm();
        setShowConfirmModal(false);
      },
      isDestructive
    });
    setShowConfirmModal(true);
  };

  // Create a blank doc or customized document
  const handleCreateDoc = async (title: string, initialContent?: string) => {
    if (!token) return;
    const docTitle = title.trim() || 'Untitled Synthesis Document';
    setActionLoading(true);
    addLog(`Creating new Google Doc: "${docTitle}"...`, 'ORACLE', 'info');
    
    try {
      const newDoc = await createGoogleDoc(token, docTitle);
      addLog(`Google Doc created with ID: ${newDoc.documentId}`, 'ORACLE', 'success');
      
      // If initialContent is provided, write it to the doc
      if (initialContent) {
        addLog('Writing initial template content to document...', 'ORACLE', 'info');
        // A newly created document starts with an endIndex of 2
        await updateGoogleDoc(token, newDoc.documentId, initialContent, 2);
        addLog('Finished initializing template content.', 'ORACLE', 'success');
      }
      
      // Refresh list & load the document
      await fetchFiles(token);
      
      // Find the file we just created from the updated list or simulate selection
      const simulatedFile = {
        id: newDoc.documentId,
        name: docTitle,
        mimeType: 'application/vnd.google-apps.document',
        createdTime: new Date().toISOString(),
        modifiedTime: new Date().toISOString()
      };
      
      await handleSelectFile(simulatedFile);
    } catch (err: any) {
      addLog(`Failed to create Doc: ${err.message || err}`, 'ORACLE', 'error');
    } finally {
      setActionLoading(false);
    }
  };

  // Synthesize research paper template on their Google Docs
  const handleSynthesizePaper = () => {
    const template = PAPERS_TEMPLATES[0];
    triggerModal(
      'Synthesize Scientific Paper',
      `This will create a new Google Doc titled "${template.title}" pre-filled with the formal thesis. Do you want to continue?`,
      'Create and Write Doc',
      () => handleCreateDoc(template.title, template.content)
    );
  };

  // Save/Synchronize local edits back to Google Docs
  const handleSaveDoc = () => {
    if (!token || !selectedFile) return;
    
    triggerModal(
      'Confirm Document Overwrite',
      `Are you sure you want to save your edits to "${selectedFile.name}" on Google Docs? This will replace the document's remote content with your local text.`,
      'Overwrite Document',
      async () => {
        setActionLoading(true);
        addLog(`Synchronizing edits back to Google Doc: "${selectedFile.name}"...`, 'ORACLE', 'warn');
        try {
          await updateGoogleDoc(token, selectedFile.id, localEdits, docEndIndex);
          setDocContent(localEdits);
          
          // Re-fetch document to update end indexes
          const updatedDoc = await getGoogleDoc(token, selectedFile.id);
          setDocEndIndex(getDocEndIndex(updatedDoc));
          
          addLog('Google Doc synchronized successfully!', 'ORACLE', 'success');
          
          // Update last modified in files list
          setFiles(prev => prev.map(f => f.id === selectedFile.id ? { ...f, modifiedTime: new Date().toISOString() } : f));
        } catch (err: any) {
          addLog(`Sync error: ${err.message || err}`, 'ORACLE', 'error');
        } finally {
          setActionLoading(false);
        }
      },
      true // Destructive/overwriting action
    );
  };

  if (loading) {
    return (
      <div className="bg-[#0f141c] border border-[#30363d] rounded-xl p-8 flex flex-col items-center justify-center text-center h-[480px]">
        <Loader2 className="w-8 h-8 text-[#bf91f3] animate-spin mb-3" />
        <p className="text-sm font-mono text-gray-400">Synchronizing substrate Google Auth state...</p>
      </div>
    );
  }

  return (
    <div className="bg-[#0f141c] border border-[#30363d] rounded-xl overflow-hidden shadow-xl flex flex-col h-[480px] relative">
      
      {/* Title Header */}
      <div className="bg-[#161b22] px-4 py-3 border-b border-[#30363d] flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Globe className="w-5 h-5 text-[#8be9fd]" />
          <h2 className="text-gray-200 font-bold font-display text-sm tracking-tight">7. Google Workspace Docs & Drive Integration</h2>
        </div>
        {user && (
          <div className="flex items-center gap-2 text-xs font-mono">
            <span className="text-emerald-400 font-bold">● Connected</span>
            <span className="text-gray-500">|</span>
            <span className="text-gray-300 max-w-[150px] truncate">{user.displayName || user.email}</span>
            <button 
              onClick={handleLogout}
              className="text-[10px] px-2 py-0.5 border border-red-500/30 text-red-400 rounded hover:bg-red-500/10 hover:text-red-300 transition-colors cursor-pointer flex items-center gap-1"
              title="Sign Out"
            >
              <LogOut className="w-3 h-3" />
              <span>DISCONNECT</span>
            </button>
          </div>
        )}
      </div>

      {/* Outer Main Container */}
      {!user ? (
        <div className="flex-1 flex flex-col items-center justify-center p-6 text-center bg-[#02050a]/60 relative z-10 space-y-6">
          <div className="max-w-md space-y-3">
            <div className="w-12 h-12 rounded-full bg-pink-500/10 border border-pink-500/30 flex items-center justify-center mx-auto text-pink-500">
              <FolderOpen className="w-6 h-6" />
            </div>
            <h3 className="text-base font-bold text-white font-mono uppercase tracking-wide">Workspace Substrate Offline</h3>
            <p className="text-xs text-gray-400 font-mono leading-relaxed">
              Connect SweetCore to your Google Workspace account to securely read, write, and synthesize research papers on Google Docs and store thesis resources in your Google Drive.
            </p>
          </div>

          {/* Styled Google Login Button */}
          <button 
            onClick={handleLogin}
            disabled={actionLoading}
            className="group px-6 py-3 bg-white text-gray-900 font-medium rounded-lg hover:bg-gray-100 transition-all shadow-md flex items-center gap-3 cursor-pointer disabled:opacity-50 text-sm font-sans"
          >
            {actionLoading ? (
              <Loader2 className="w-4 h-4 animate-spin text-gray-900" />
            ) : (
              <svg version="1.1" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 48 48" className="w-4 h-4">
                <path fill="#EA4335" d="M24 9.5c3.54 0 6.71 1.22 9.21 3.6l6.85-6.85C35.9 2.38 30.47 0 24 0 14.62 0 6.51 5.38 2.56 13.22l7.98 6.19C12.43 13.72 17.74 9.5 24 9.5z"></path>
                <path fill="#4285F4" d="M46.98 24.55c0-1.57-.15-3.09-.38-4.55H24v9.02h12.94c-.58 2.96-2.26 5.48-4.78 7.18l7.73 6c4.51-4.18 7.09-10.36 7.09-17.65z"></path>
                <path fill="#FBBC05" d="M10.53 28.59c-.48-1.45-.76-2.99-.76-4.59s.27-3.14.76-4.59l-7.98-6.19C.92 16.46 0 20.12 0 24c0 3.88.92 7.54 2.56 10.78l7.97-6.19z"></path>
                <path fill="#34A853" d="M24 48c6.48 0 11.93-2.13 15.89-5.81l-7.73-6c-2.15 1.45-4.92 2.3-8.16 2.3-6.26 0-11.57-4.22-13.47-9.91l-7.98 6.19C6.51 42.62 14.62 48 24 48z"></path>
              </svg>
            )}
            <span className="font-semibold text-xs tracking-wider uppercase font-mono">Sign in with Google</span>
          </button>
        </div>
      ) : (
        <div className="flex-1 flex overflow-hidden">
          
          {/* Left Panel: Drive Files list */}
          <div className="w-[240px] shrink-0 border-r border-[#21262d] bg-[#0c0f16]/60 p-3 flex flex-col justify-between overflow-y-auto">
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <span className="text-[10px] font-bold text-gray-500 font-mono tracking-widest uppercase">Drive Documents</span>
                <button 
                  onClick={() => token && fetchFiles(token)}
                  disabled={actionLoading}
                  className="p-1 hover:bg-white/5 border border-transparent rounded text-gray-400 hover:text-white transition-colors cursor-pointer"
                  title="Refresh File list"
                >
                  <RefreshCw className={`w-3 h-3 ${actionLoading ? 'animate-spin' : ''}`} />
                </button>
              </div>

              {/* Document Synthesis Creator */}
              <div className="bg-[#161b22]/70 p-2 border border-[#30363d] rounded-lg space-y-2">
                <span className="text-[9px] font-bold text-gray-400 block uppercase font-mono">Synthesis Terminal</span>
                <button
                  onClick={handleSynthesizePaper}
                  className="w-full py-1.5 px-2 bg-[#bf91f3]/10 border border-[#bf91f3]/30 rounded hover:bg-[#bf91f3]/20 text-[#bf91f3] text-[10px] font-mono text-center transition-all flex items-center justify-center gap-1.5 cursor-pointer uppercase font-bold"
                >
                  <BookOpen className="w-3.5 h-3.5" />
                  <span>Synthesize Thesis</span>
                </button>
                <div className="flex gap-1">
                  <input 
                    type="text" 
                    placeholder="Custom paper title..."
                    value={newDocTitle}
                    onChange={(e) => setNewDocTitle(e.target.value)}
                    className="flex-1 bg-black/40 border border-[#30363d] rounded text-[10px] px-1.5 py-1 text-gray-200 outline-none placeholder-gray-600 font-mono"
                  />
                  <button 
                    onClick={() => {
                      if (newDocTitle.trim()) {
                        handleCreateDoc(newDocTitle);
                        setNewDocTitle('');
                      }
                    }}
                    className="p-1 bg-[#3fb950]/10 border border-[#3fb950]/30 hover:bg-[#3fb950]/20 text-[#3fb950] rounded cursor-pointer"
                    title="Create custom doc"
                  >
                    <Plus className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>

              {/* Files list */}
              <div className="space-y-1 overflow-y-auto max-h-[220px] scrollbar-thin scrollbar-thumb-[#30363d]">
                {files.length === 0 ? (
                  <p className="text-[10px] font-mono text-gray-500 italic p-2 text-center">No Google Documents found in Drive.</p>
                ) : (
                  files.map((file) => (
                    <button
                      key={file.id}
                      onClick={() => handleSelectFile(file)}
                      className={`w-full flex items-start gap-2 p-2 rounded text-left transition-all text-xs font-mono border ${selectedFile?.id === file.id ? 'bg-[#21262d]/70 border-[#8be9fd] text-white' : 'border-transparent text-gray-400 hover:text-gray-200 hover:bg-black/10'}`}
                    >
                      <FileText className={`w-4 h-4 shrink-0 mt-0.5 ${selectedFile?.id === file.id ? 'text-[#8be9fd]' : 'text-gray-500'}`} />
                      <div className="min-w-0 flex-1">
                        <span className="block truncate font-medium">{file.name}</span>
                        <span className="block text-[9px] text-gray-500 mt-0.5">
                          Mod: {new Date(file.modifiedTime).toLocaleDateString()}
                        </span>
                      </div>
                    </button>
                  ))
                )}
              </div>
            </div>

            {/* Substrate signature */}
            <div className="text-[8px] font-mono text-gray-600 pt-2 border-t border-[#161b22] text-center">
              ADAM WHITNEY SYSTEMS CO. V1.0
            </div>
          </div>

          {/* Right Panel: Workspace editor */}
          <div className="flex-1 bg-[#02050a]/40 flex flex-col h-full overflow-hidden">
            {selectedFile ? (
              <div className="flex-1 flex flex-col overflow-hidden h-full">
                
                {/* Editor Header */}
                <div className="bg-[#161b22]/60 px-4 py-2 border-b border-[#30363d] flex items-center justify-between shrink-0">
                  <div className="min-w-0">
                    <span className="text-[9px] text-gray-500 font-mono uppercase tracking-widest block">Active Synthesis Paper</span>
                    <h4 className="text-xs font-bold text-[#8be9fd] truncate font-mono">{selectedFile.name}</h4>
                  </div>
                  <div className="flex items-center gap-2">
                    <button 
                      onClick={handleSaveDoc}
                      disabled={actionLoading}
                      className="px-3 py-1 bg-[#3fb950]/10 border border-[#3fb950]/30 hover:bg-[#3fb950]/20 text-[#3fb950] rounded-lg text-[10px] font-mono font-bold flex items-center gap-1.5 cursor-pointer uppercase transition-all"
                    >
                      <Save className="w-3.5 h-3.5" />
                      <span>Sync to Doc</span>
                    </button>
                  </div>
                </div>

                {/* Textarea Editor */}
                <div className="flex-1 p-4 relative overflow-hidden flex flex-col">
                  <textarea
                    value={localEdits}
                    onChange={(e) => setLocalEdits(e.target.value)}
                    placeholder="Document body is empty. Write your paper or critical theory here..."
                    className="flex-1 w-full bg-black/30 border border-[#21262d] rounded-lg p-3 text-xs font-mono text-gray-200 outline-none resize-none placeholder-gray-600 focus:border-[#bf91f3]/60 transition-colors scrollbar-thin scrollbar-thumb-[#30363d] leading-relaxed"
                  />
                  {localEdits !== docContent && (
                    <div className="absolute bottom-6 right-6 px-2.5 py-1 bg-yellow-500/10 border border-yellow-500/30 text-yellow-500 rounded text-[9px] font-mono uppercase tracking-widest flex items-center gap-1.5 animate-pulse">
                      <AlertTriangle className="w-3 h-3" />
                      <span>Unsaved Local Edits</span>
                    </div>
                  )}
                </div>
              </div>
            ) : (
              <div className="flex-1 flex flex-col items-center justify-center text-center p-6 space-y-4 text-gray-500 font-mono">
                <FileText className="w-12 h-12 text-gray-700 animate-pulse" />
                <div className="max-w-xs space-y-1.5">
                  <p className="text-xs font-bold text-gray-400">NO SYNTHESIS PAPER SELECTED</p>
                  <p className="text-[10px] text-gray-500 leading-relaxed">
                    Select an existing Google Doc from the list, or click "Synthesize Thesis" to automatically write the paper on Google Docs.
                  </p>
                </div>
              </div>
            )}
          </div>

        </div>
      )}

      {/* Confirmation Modal Overlay */}
      {showConfirmModal && confirmModalConfig && (
        <div className="absolute inset-0 bg-black/85 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-[#0f141c] border border-[#30363d] rounded-xl p-5 max-w-sm w-full space-y-4 shadow-2xl font-mono animate-fadeIn">
            <div className="flex items-center gap-2 text-yellow-400 border-b border-[#30363d] pb-2">
              <AlertTriangle className="w-5 h-5 shrink-0" />
              <h4 className="text-xs font-bold uppercase tracking-wide">{confirmModalConfig.title}</h4>
            </div>
            
            <p className="text-[11px] text-gray-300 leading-relaxed">
              {confirmModalConfig.description}
            </p>

            <div className="flex gap-2.5 justify-end pt-2 text-[10px] font-bold uppercase">
              <button
                onClick={() => setShowConfirmModal(false)}
                className="px-3 py-1.5 border border-[#30363d] bg-[#161b22] text-gray-400 rounded hover:text-white transition-colors cursor-pointer"
              >
                Cancel
              </button>
              <button
                onClick={confirmModalConfig.onConfirm}
                className={`px-3 py-1.5 rounded transition-all cursor-pointer ${confirmModalConfig.isDestructive ? 'bg-red-500/10 border border-red-500/30 text-red-400 hover:bg-red-500/20' : 'bg-[#3fb950]/10 border border-[#3fb950]/30 text-[#3fb950] hover:bg-[#3fb950]/20'}`}
              >
                {confirmModalConfig.confirmText}
              </button>
            </div>
          </div>
        </div>
      )}

    </div>
  );
}
