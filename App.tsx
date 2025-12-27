
import React, { useState, useCallback } from 'react';
import { Tone, AppState } from './types';
import { enhanceText } from './geminiService';
import { Button } from './components/Button';

type ModalType = 'login' | 'status' | 'legal' | 'privacy' | 'contact' | null;

const App: React.FC = () => {
  const [state, setState] = useState<AppState>({
    inputText: '',
    selectedTone: Tone.NEUTRAL,
    simplificationMode: false,
    isLoading: false,
    result: null,
    error: null,
  });

  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [activeModal, setActiveModal] = useState<ModalType>(null);
  const [loginForm, setLoginForm] = useState({ email: '', password: '' });
  const [isLoggingIn, setIsLoggingIn] = useState(false);
  const [copyFeedback, setCopyFeedback] = useState(false);

  const handleEnhance = async () => {
    if (!state.inputText.trim()) return;

    setState(prev => ({ ...prev, isLoading: true, error: null }));
    try {
      const result = await enhanceText(
        state.inputText,
        state.selectedTone,
        state.simplificationMode
      );
      setState(prev => ({ ...prev, result, isLoading: false }));
    } catch (err) {
      setState(prev => ({ 
        ...prev, 
        isLoading: false, 
        error: err instanceof Error ? err.message : 'An unknown error occurred' 
      }));
    }
  };

  const handleCopy = useCallback((text: string) => {
    navigator.clipboard.writeText(text);
    setCopyFeedback(true);
    setTimeout(() => setCopyFeedback(false), 2000);
  }, []);

  const handleClear = () => {
    setState(prev => ({
      ...prev,
      inputText: '',
      result: null,
      error: null
    }));
  };

  const handleLoginSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoggingIn(true);
    setTimeout(() => {
      setIsLoggedIn(true);
      setActiveModal(null);
      setIsLoggingIn(false);
    }, 1500);
  };

  const renderModalContent = () => {
    switch (activeModal) {
      case 'login':
        return (
          <div className="text-center">
            <div className="w-16 h-16 bg-gradient-to-br from-cyan-400 to-indigo-600 rounded-2xl flex items-center justify-center text-white mx-auto mb-4 shadow-lg shadow-cyan-500/20">
              <i className="fa-solid fa-shield-halved text-2xl"></i>
            </div>
            <h3 className="text-2xl font-bold text-white mb-2 tracking-tight">System Authorization</h3>
            <p className="text-slate-400 text-sm mb-8">Synchronize your neural signature to join the collective.</p>
            <form onSubmit={handleLoginSubmit} className="space-y-4">
              <div className="space-y-1 text-left">
                <label className="text-[10px] font-bold text-slate-500 uppercase tracking-widest ml-1">Access Identity</label>
                <input 
                  type="email" required placeholder="Email or Neural ID"
                  className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:ring-1 focus:ring-cyan-500/50"
                  value={loginForm.email}
                  onChange={e => setLoginForm({...loginForm, email: e.target.value})}
                />
              </div>
              <div className="space-y-1 text-left">
                <label className="text-[10px] font-bold text-slate-500 uppercase tracking-widest ml-1">Quantum Cipher</label>
                <input 
                  type="password" required placeholder="Password"
                  className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:ring-1 focus:ring-cyan-500/50"
                  value={loginForm.password}
                  onChange={e => setLoginForm({...loginForm, password: e.target.value})}
                />
              </div>
              <Button type="submit" className="w-full mt-4 h-14" isLoading={isLoggingIn}>
                {isLoggingIn ? 'Syncing...' : 'Authorize Access'}
              </Button>
            </form>
          </div>
        );
      case 'status':
        return (
          <div className="space-y-6">
            <h3 className="text-2xl font-bold text-white mb-4 flex items-center gap-3">
              <i className="fa-solid fa-signal text-cyan-400"></i>
              System Health
            </h3>
            <div className="grid grid-cols-1 gap-4">
              {[
                { name: 'Neural Processing Core', status: 'Operational', color: 'bg-emerald-400', load: '12%' },
                { name: 'Humanization Engine v3.0', status: 'Optimal', color: 'bg-emerald-400', load: '08%' },
                { name: 'API Gateway', status: 'Active', color: 'bg-emerald-400', load: '42ms' },
                { name: 'User Database (Encrypted)', status: 'Connected', color: 'bg-emerald-400', load: '100%' }
              ].map((item, i) => (
                <div key={i} className="bg-white/5 p-4 rounded-2xl border border-white/10 flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className={`w-2 h-2 rounded-full ${item.color} animate-pulse`}></div>
                    <span className="text-sm font-medium text-slate-300">{item.name}</span>
                  </div>
                  <div className="flex items-center gap-4">
                    <span className="text-[10px] font-mono text-slate-500">{item.load}</span>
                    <span className="text-[10px] font-bold text-emerald-400 uppercase tracking-widest">{item.status}</span>
                  </div>
                </div>
              ))}
            </div>
            <p className="text-[10px] text-slate-500 font-mono text-center">LAST SYSTEM CHECK: JUST NOW // NODES: 2,401</p>
          </div>
        );
      case 'legal':
        return (
          <div className="space-y-6 max-h-[60vh] overflow-y-auto pr-4 custom-scrollbar">
            <h3 className="text-2xl font-bold text-white mb-4 flex items-center gap-3">
              <i className="fa-solid fa-gavel text-indigo-400"></i>
              Legal Protocol
            </h3>
            <div className="space-y-4 text-slate-400 text-sm leading-relaxed">
              <section>
                <h4 className="text-white font-bold text-xs uppercase tracking-widest mb-2">1. Acceptable Use</h4>
                <p>Ezyhumanize is a tool designed for creative and professional enhancement. Users agree not to use the service for deceptive practices that violate academic integrity or institutional policies.</p>
              </section>
              <section>
                <h4 className="text-white font-bold text-xs uppercase tracking-widest mb-2">2. Intellectual Property</h4>
                <p>All enhanced output generated through the Ezyhumanize platform belongs exclusively to the user. Ezyhumanize claims no ownership over user-provided input or AI-transformed content.</p>
              </section>
              <section>
                <h4 className="text-white font-bold text-xs uppercase tracking-widest mb-2">3. Service Limitations</h4>
                <p>While our neural engine is designed for high accuracy, we do not guarantee 100% bypass rates against all third-party detection systems as they are constantly evolving.</p>
              </section>
            </div>
          </div>
        );
      case 'privacy':
        return (
          <div className="space-y-6">
            <h3 className="text-2xl font-bold text-white mb-4 flex items-center gap-3">
              <i className="fa-solid fa-user-shield text-purple-400"></i>
              Privacy Protocol
            </h3>
            <div className="space-y-6">
              <div className="bg-indigo-500/10 border border-indigo-500/20 p-4 rounded-2xl flex items-start gap-4">
                <i className="fa-solid fa-eye-slash text-indigo-400 mt-1"></i>
                <div>
                  <h4 className="text-white font-bold text-sm mb-1">Zero-Retention Policy</h4>
                  <p className="text-xs text-slate-400">We do not store your original text or the generated humanized content on our permanent servers. Processing happens in volatile memory and is purged upon completion.</p>
                </div>
              </div>
              <div className="bg-cyan-500/10 border border-cyan-500/20 p-4 rounded-2xl flex items-start gap-4">
                <i className="fa-solid fa-lock text-cyan-400 mt-1"></i>
                <div>
                  <h4 className="text-white font-bold text-sm mb-1">End-to-End Neural Encryption</h4>
                  <p className="text-xs text-slate-400">All data transferred between your interface and our neural core is encrypted using military-grade RSA-4096 protocols.</p>
                </div>
              </div>
            </div>
          </div>
        );
      case 'contact':
        return (
          <div className="text-center space-y-6">
            <div className="w-20 h-20 bg-white/5 rounded-full flex items-center justify-center border border-white/10 mx-auto">
              <i className="fa-solid fa-paper-plane text-2xl text-cyan-400"></i>
            </div>
            <div>
              <h3 className="text-2xl font-bold text-white mb-2">Initialize Contact</h3>
              <p className="text-slate-400 text-sm">Our neural support agents are available 24/7.</p>
            </div>
            <div 
              className="bg-white/5 p-6 rounded-3xl border border-white/10 cursor-pointer group hover:border-cyan-500/50 transition-all"
              onClick={() => handleCopy('ezyhumanize@gmail.com')}
            >
              <p className="text-[10px] font-bold text-slate-500 uppercase tracking-[4px] mb-2">Direct Channel</p>
              <p className="text-xl font-bold text-cyan-400 group-hover:scale-110 transition-transform">ezyhumanize@gmail.com</p>
              {copyFeedback && <p className="text-[9px] text-emerald-400 mt-3 font-bold uppercase tracking-widest animate-pulse">Email Copied to Clipboard</p>}
            </div>
            <p className="text-[10px] text-slate-600 uppercase tracking-tighter">Response Latency: 2-4 Hours</p>
          </div>
        );
      default:
        return null;
    }
  };

  return (
    <div className="min-h-screen relative selection:bg-cyan-500/30">
      {/* Background Layers */}
      <div className="fixed inset-0 pointer-events-none z-0">
        <div className="absolute inset-0 bg-image-overlay"></div>
        <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-indigo-600/10 blur-[120px] rounded-full animate-pulse-slow"></div>
        <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-cyan-600/10 blur-[120px] rounded-full animate-pulse-slow" style={{ animationDelay: '2s' }}></div>
        <div className="absolute top-[30%] right-[10%] w-[30%] h-[30%] bg-purple-600/5 blur-[100px] rounded-full"></div>
      </div>

      {/* Shared Modal UI */}
      {activeModal && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-6 animate-fade-in">
          <div className="absolute inset-0 modal-overlay" onClick={() => activeModal !== 'login' && setActiveModal(null)}></div>
          <div className="glass max-w-xl w-full p-8 rounded-[32px] relative z-10 shadow-2xl border border-white/10 animate-slide-up futuristic-border">
            <button 
              onClick={() => setActiveModal(null)}
              className="absolute top-6 right-6 text-slate-500 hover:text-white transition-colors"
            >
              <i className="fa-solid fa-xmark text-lg"></i>
            </button>
            {renderModalContent()}
          </div>
        </div>
      )}

      {/* Header */}
      <header className="sticky top-0 z-50 glass border-b border-white/5 bg-black/40">
        <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
          <div className="flex items-center gap-3 group cursor-pointer" onClick={() => window.scrollTo(0, 0)}>
            <div className="w-10 h-10 bg-gradient-to-br from-cyan-400 to-indigo-600 rounded-xl flex items-center justify-center text-white shadow-lg shadow-cyan-500/20 group-hover:rotate-12 transition-transform">
              <i className="fa-solid fa-atom text-lg"></i>
            </div>
            <h1 className="text-2xl font-bold tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-white to-slate-400">
              Ezyhumanize<span className="text-cyan-400">.</span>
            </h1>
          </div>
          <div className="flex items-center gap-4">
            {isLoggedIn ? (
              <div className="flex items-center gap-3 px-4 py-2 bg-white/5 rounded-full border border-white/10 futuristic-border">
                <div className="w-6 h-6 rounded-full bg-gradient-to-r from-cyan-500 to-purple-500 flex items-center justify-center text-[10px] font-bold">JD</div>
                <span className="text-xs font-bold text-slate-300 uppercase tracking-widest hidden sm:inline">Neural Link Active</span>
                <button 
                  onClick={() => setIsLoggedIn(false)}
                  className="text-slate-500 hover:text-red-400 transition-colors ml-2"
                >
                  <i className="fa-solid fa-power-off text-xs"></i>
                </button>
              </div>
            ) : (
              <button 
                onClick={() => setActiveModal('login')}
                className="text-white bg-white/5 px-6 py-2.5 rounded-xl border border-white/10 hover:bg-white/10 hover:border-white/20 transition-all text-xs font-bold uppercase tracking-widest"
              >
                Access Collective
              </button>
            )}
          </div>
        </div>
      </header>

      <main className="relative z-10 max-w-7xl mx-auto px-6 pt-12 md:pt-20">
        <div className="text-center mb-16 space-y-6 animate-slide-up">
          <div className="inline-flex items-center gap-3 px-4 py-1.5 rounded-full bg-cyan-500/10 border border-cyan-500/20 text-cyan-400 text-[10px] font-bold uppercase tracking-widest mb-2">
            <span className="flex h-2 w-2 rounded-full bg-cyan-400 animate-ping"></span>
            Neural Core v3.0 // Access: Unrestricted
          </div>
          <h2 className="text-4xl md:text-7xl font-extrabold text-white tracking-tighter leading-tight max-w-4xl mx-auto">
            Advanced <span className="bg-clip-text text-transparent bg-gradient-to-r from-cyan-400 to-purple-400">Neural Synthesis</span> for Humans.
          </h2>
          <p className="text-slate-400 max-w-2xl mx-auto text-xl font-light leading-relaxed">
            Eliminate robotic artifacts. Restore human cadence. Our proprietary algorithms bridge the gap between AI generation and authentic expression—now open to all.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start mb-24">
          
          {/* Input Module */}
          <div className="space-y-6 group animate-slide-up delay-1 opacity-0 fill-mode-forwards">
            <div className="glass rounded-[40px] shadow-2xl transition-all duration-500 group-focus-within:border-cyan-500/30 group-focus-within:glow-cyan overflow-hidden futuristic-border">
              <div className="px-8 py-5 border-b border-white/5 flex items-center justify-between bg-white/5">
                <div className="flex items-center gap-3">
                  <div className="w-2.5 h-2.5 rounded-full bg-cyan-500 shadow-[0_0_10px_rgba(6,182,212,0.8)]"></div>
                  <span className="text-[11px] font-bold text-slate-300 uppercase tracking-[3px]">Input Buffer</span>
                </div>
                <span className="text-[10px] font-mono text-slate-500 tracking-widest uppercase">{state.inputText.length} BYTES RECEIVED</span>
              </div>
              <textarea
                value={state.inputText}
                onChange={(e) => setState(prev => ({ ...prev, inputText: e.target.value }))}
                placeholder="Synchronize machine prose for humanization..."
                className="w-full h-96 p-10 bg-transparent text-slate-200 resize-none focus:outline-none placeholder:text-slate-600 text-xl leading-relaxed font-light custom-scrollbar"
              />
              <div className="px-8 py-5 border-t border-white/5 flex items-center justify-between bg-black/20">
                <button 
                  onClick={handleClear}
                  className="text-[10px] font-bold text-slate-500 hover:text-cyan-400 transition-colors flex items-center gap-2 uppercase tracking-widest"
                >
                  <i className="fa-solid fa-bolt-lightning"></i> Purge Memory
                </button>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div className="glass p-6 rounded-3xl border border-white/5">
                <label className="block text-[10px] font-bold text-slate-500 uppercase tracking-widest mb-3">Tone Processor</label>
                <select 
                  value={state.selectedTone}
                  onChange={(e) => setState(prev => ({ ...prev, selectedTone: e.target.value as Tone }))}
                  className="w-full bg-white/5 border border-white/10 rounded-2xl px-5 py-4 text-slate-300 focus:outline-none focus:ring-1 focus:ring-cyan-500/50 transition-all text-sm appearance-none cursor-pointer"
                >
                  {Object.values(Tone).map(t => (
                    <option key={t} value={t} className="bg-slate-900">{t}</option>
                  ))}
                </select>
              </div>

              <div className="glass p-6 rounded-3xl border border-white/5 flex items-center justify-between">
                <div>
                  <span className="block text-[10px] font-bold text-slate-500 uppercase tracking-widest mb-1">Simplification</span>
                  <span className="text-xs text-slate-400 font-light">Reduce Syntactic Density</span>
                </div>
                <button 
                  onClick={() => setState(prev => ({ ...prev, simplificationMode: !prev.simplificationMode }))}
                  className={`w-14 h-7 rounded-full transition-all duration-300 relative border border-white/10 ${state.simplificationMode ? 'bg-cyan-500' : 'bg-white/5'}`}
                >
                  <div className={`absolute top-1 left-1 w-5 h-5 bg-white rounded-full shadow-md transition-transform duration-300 ${state.simplificationMode ? 'translate-x-7' : 'translate-x-0'}`} />
                </button>
              </div>
            </div>

            <Button 
              onClick={handleEnhance} 
              isLoading={state.isLoading}
              className="w-full h-20 text-xl tracking-[4px] shadow-cyan-500/10"
            >
              <i className="fa-solid fa-microchip"></i>
              INITIALIZE SYNTHESIS
            </Button>

            {state.error && (
              <div className="bg-red-500/10 border border-red-500/20 text-red-400 p-6 rounded-3xl flex items-center gap-4 animate-slide-up">
                <i className="fa-solid fa-triangle-exclamation text-lg"></i>
                <span className="text-xs font-bold uppercase tracking-wider">{state.error}</span>
              </div>
            )}
          </div>

          {/* Output Module */}
          <div className="space-y-6 animate-slide-up delay-2 opacity-0 fill-mode-forwards">
            <div className="glass rounded-[40px] shadow-2xl overflow-hidden min-h-[564px] flex flex-col transition-all duration-500 group hover:glow-purple border-purple-500/5 futuristic-border">
              <div className="px-8 py-5 border-b border-white/5 flex items-center justify-between bg-white/5">
                <div className="flex items-center gap-3">
                  <div className="w-2.5 h-2.5 rounded-full bg-purple-500 shadow-[0_0_10px_rgba(168,85,247,0.8)]"></div>
                  <span className="text-[11px] font-bold text-slate-300 uppercase tracking-[3px]">Synthesis Result</span>
                </div>
                {state.result && (
                  <div className="flex items-center gap-4">
                    {copyFeedback && <span className="text-[9px] font-bold text-cyan-400 uppercase tracking-widest animate-fade-in">Copied</span>}
                    <button 
                      onClick={() => handleCopy(state.result!.enhancedText)}
                      className="text-[10px] font-bold text-cyan-400 hover:text-white transition-colors flex items-center gap-2 uppercase tracking-widest"
                    >
                      <i className="fa-solid fa-copy"></i> Copy Data
                    </button>
                  </div>
                )}
              </div>
              <div className="p-10 flex-1 overflow-y-auto text-slate-300 text-xl leading-relaxed font-light whitespace-pre-wrap custom-scrollbar">
                {state.isLoading ? (
                  <div className="h-full flex flex-col items-center justify-center gap-8 animate-fade-in">
                    <div className="relative">
                      <div className="w-20 h-20 rounded-full border-2 border-white/5 border-t-cyan-400 animate-spin"></div>
                      <div className="absolute inset-0 w-20 h-20 rounded-full border-2 border-transparent border-b-purple-400 animate-spin" style={{ animationDuration: '3s' }}></div>
                      <div className="absolute inset-4 rounded-full bg-cyan-400/10 blur-xl"></div>
                    </div>
                    <div className="text-center space-y-3">
                      <p className="text-cyan-400 font-mono text-[10px] uppercase tracking-[6px] animate-pulse">OPTIMIZING NEURAL PATHS</p>
                      <p className="text-slate-500 text-[10px] uppercase font-bold tracking-tighter opacity-50">De-patterning algorithmic loops...</p>
                    </div>
                  </div>
                ) : state.result ? (
                  <div className="animate-fade-in">
                    {state.result.enhancedText}
                  </div>
                ) : (
                  <div className="h-full flex flex-col items-center justify-center text-slate-600 text-center space-y-6">
                    <div className="w-24 h-24 rounded-full bg-white/5 flex items-center justify-center border border-white/10 group-hover:border-purple-500/30 transition-all duration-700">
                      <i className="fa-solid fa-terminal text-3xl group-hover:text-purple-400/50 transition-colors"></i>
                    </div>
                    <div>
                      <p className="text-sm font-bold uppercase tracking-[4px]">Awaiting Commands</p>
                      <p className="text-[10px] text-slate-500 mt-2 font-mono">INITIATE SYNTHESIS TO VISUALIZE DATA</p>
                    </div>
                  </div>
                )}
              </div>
            </div>

            {state.result && (
              <div className="glass p-10 rounded-[40px] border border-white/10 space-y-8 relative overflow-hidden group animate-slide-up futuristic-border">
                <div className="absolute top-0 right-0 p-8 opacity-5 group-hover:opacity-10 transition-opacity">
                  <i className="fa-solid fa-dna text-9xl text-cyan-400"></i>
                </div>
                <h3 className="text-xs font-bold text-white flex items-center gap-4 uppercase tracking-[4px]">
                  <i className="fa-solid fa-wave-square text-cyan-400"></i>
                  Optimization Metrics
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {[
                    { label: 'Flow Index', value: state.result.summary.sentenceFlow, icon: 'fa-wind' },
                    { label: 'Clarity Delta', value: state.result.summary.clarityImprovement, icon: 'fa-eye' },
                    { label: 'Tone Lock', value: state.result.summary.toneAlignment, icon: 'fa-sliders' },
                    { label: 'Neural Readability', value: state.result.summary.overallReadability, icon: 'fa-check-double' }
                  ].map((stat, idx) => (
                    <div key={idx} className="bg-white/5 p-6 rounded-3xl border border-white/5 hover:border-cyan-500/20 transition-all duration-300 animate-slide-up" style={{ animationDelay: `${0.1 * idx}s` }}>
                      <div className="flex items-center gap-3 mb-3">
                        <i className={`fa-solid ${stat.icon} text-xs text-cyan-400/60`}></i>
                        <h4 className="text-[10px] font-bold text-slate-500 uppercase tracking-widest">{stat.label}</h4>
                      </div>
                      <p className="text-sm text-slate-300 leading-relaxed font-light">{stat.value}</p>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </main>

      <footer className="mt-24 py-20 border-t border-white/5 relative bg-black/60 animate-fade-in futuristic-border">
        <div className="max-w-7xl mx-auto px-8 flex flex-col md:flex-row items-center justify-between gap-12">
          <div className="flex flex-col gap-4">
            <div className="flex items-center gap-3 grayscale opacity-40 hover:grayscale-0 hover:opacity-100 transition-all cursor-pointer group" onClick={() => window.scrollTo({top: 0, behavior: 'smooth'})}>
              <div className="w-10 h-10 bg-slate-700 rounded-xl flex items-center justify-center text-white">
                <i className="fa-solid fa-atom"></i>
              </div>
              <h1 className="text-xl font-bold text-white tracking-tighter uppercase">Ezyhumanize</h1>
            </div>
            <p className="text-[10px] text-slate-600 font-mono tracking-widest uppercase">Proprietary Neural Architecture // v3.0.4</p>
          </div>
          
          <div className="flex flex-wrap justify-center gap-12">
            {[
              { id: 'status', label: 'System Status' },
              { id: 'legal', label: 'Legal Protocols' },
              { id: 'privacy', label: 'Privacy Protocols' },
              { id: 'contact', label: 'Contact Channel' }
            ].map(item => (
              <button 
                key={item.id}
                onClick={() => setActiveModal(item.id as ModalType)}
                className="text-slate-500 hover:text-cyan-400 text-[11px] font-bold uppercase tracking-[3px] transition-all relative group"
              >
                {item.label}
                <span className="absolute -bottom-2 left-0 w-0 h-[1px] bg-cyan-400 transition-all group-hover:w-full"></span>
              </button>
            ))}
          </div>
          
          <div className="text-right">
            <p className="text-slate-600 text-[10px] font-mono tracking-tighter uppercase">
              &copy; 2025 NEURAL LABS CORP // GLOBAL NODES: ONLINE
            </p>
            <div className="flex items-center justify-end gap-2 mt-2">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse"></span>
              <span className="text-[8px] text-slate-500 font-bold tracking-widest uppercase">All Systems Nominal</span>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default App;
