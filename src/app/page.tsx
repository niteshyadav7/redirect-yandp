"use client";

import { useState, useEffect } from "react";
import { ArrowRight, RefreshCcw, ExternalLink, ShieldCheck, Zap } from "lucide-react";

export default function RedirectDashboard() {
  const [state, setState] = useState<{ productUrls: string[]; nextIndex: number } | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [isResetting, setIsResetting] = useState(false);

  useEffect(() => {
    fetchState();
  }, []);

  const fetchState = async () => {
    setIsLoading(true);
    try {
      const res = await fetch("/api/state");
      const data = await res.json();
      setState(data);
    } catch (err) {
      console.error("Failed to fetch state:", err);
    } finally {
      setIsLoading(false);
    }
  };

  const handleReset = async () => {
    setIsResetting(true);
    try {
      const res = await fetch("/api/reset", { method: "POST" });
      const data = await res.json();
      setState(data);
    } catch (err) {
      console.error("Failed to reset:", err);
    } finally {
      setIsResetting(false);
    }
  };

  const handleRedirect = () => {
    // Open the redirect in a new tab for speed
    window.open("/api/redirect", "_blank");
    
    // Immediately refresh the state after a short delay to show the next item
    setTimeout(() => {
      fetchState();
    }, 100);
  };

  if (isLoading && !state) {
    return (
      <div className="min-h-screen bg-slate-50 flex items-center justify-center">
        <div className="animate-spin rounded-full h-10 w-10 border-t-2 border-blue-600"></div>
      </div>
    );
  }

  const activeUrl = state?.productUrls[state.nextIndex] || "";
  const productName = activeUrl.split('/').filter(Boolean).pop()?.replace(/-/g, ' ') || "Destination";

  return (
    <main className="min-h-screen bg-[#f8fafc] text-slate-900 font-sans selection:bg-blue-100 overflow-x-hidden">
      <div className="max-w-[1440px] mx-auto px-4 md:px-8 py-8 md:py-12 flex flex-col h-full min-h-screen">
        
        {/* Header Bar */}
        <div className="flex items-center justify-between mb-8 border-b border-slate-200 pb-6">
          <div className="flex items-center gap-3 font-bold text-xl tracking-tight text-slate-900">
            <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center text-white shadow-lg shadow-blue-200">
              <Zap className="w-5 h-5 fill-current" />
            </div>
            <span>SmartRouter <span className="text-slate-300 font-medium">Dashboard</span></span>
          </div>
          <div className="flex items-center gap-3">
             <div className="hidden md:flex items-center gap-1.5 px-3 py-1 bg-slate-100 rounded-full text-[10px] font-bold text-slate-500 uppercase tracking-wider">
               <ShieldCheck className="w-3.5 h-3.5" />
               Vercel KV Connected
             </div>
             <div className="text-[10px] font-bold px-2 py-1 bg-green-100 text-green-700 rounded uppercase tracking-wider">
               System Live
             </div>
          </div>
        </div>

        {/* Expansive Grid Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-[1fr_380px] gap-8 flex-1">
          
          {/* Main Area: Active Destination */}
          <div className="space-y-6">
            <div className="bg-white border border-slate-200 rounded-[32px] shadow-sm overflow-hidden h-full min-h-[400px] flex flex-col">
              <div className="p-8 md:p-12 flex flex-col justify-center flex-1">
                <div className="flex items-center justify-between mb-10">
                  <span className="text-[10px] font-bold uppercase tracking-[0.3em] text-slate-400">Target Environment</span>
                  <div className="flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-blue-600 animate-pulse" />
                    <span className="text-xs font-black text-blue-600 uppercase tracking-tighter">Queue Active</span>
                  </div>
                </div>

                <div className="space-y-4">
                  <h2 className="text-5xl md:text-7xl font-black text-slate-900 capitalize tracking-tight leading-none">
                    {productName}
                  </h2>
                  <div className="inline-flex items-center gap-2 px-4 py-2 bg-slate-50 rounded-2xl border border-slate-100 group">
                    <span className="text-slate-400 font-mono text-sm break-all">
                      {activeUrl}
                    </span>
                  </div>
                </div>

                <div className="mt-12 flex flex-col sm:flex-row gap-4 max-w-2xl">
                  <button
                    onClick={handleRedirect}
                    className="flex-[2] inline-flex items-center justify-center gap-3 px-10 py-6 bg-blue-600 text-white font-black text-xl rounded-2xl hover:bg-blue-700 hover:shadow-2xl hover:shadow-blue-200 transition-all active:scale-[0.98]"
                  >
                    Trigger Redirect
                    <ArrowRight className="w-6 h-6" />
                  </button>
                  <button
                    onClick={handleReset}
                    disabled={isResetting}
                    className="flex-1 inline-flex items-center justify-center gap-3 px-8 py-6 bg-white border border-slate-200 text-slate-500 font-bold rounded-2xl hover:bg-slate-50 hover:text-slate-900 transition-all disabled:opacity-50"
                  >
                    <RefreshCcw className={`w-5 h-5 ${isResetting ? 'animate-spin' : ''}`} />
                    Reset
                  </button>
                </div>
              </div>
              
              {/* Bottom Info Bar inside Card */}
              <div className="bg-slate-50/50 border-t border-slate-100 px-8 py-4 flex items-center justify-between text-[10px] font-bold text-slate-400 uppercase tracking-widest">
                <span>Total Destinations: {state?.productUrls.length}</span>
                <span>Current Slot: {state?.nextIndex! + 1}</span>
              </div>
            </div>
          </div>

          {/* Sidebar Area: Pipeline */}
          <div className="space-y-4">
            <div className="bg-white border border-slate-200 rounded-[32px] p-6 shadow-sm h-full flex flex-col">
              <div className="flex items-center justify-between mb-6 px-2">
                <h4 className="font-bold text-slate-400 uppercase tracking-widest text-[10px]">Rotation Pipeline</h4>
                <div className="w-5 h-5 rounded-full bg-slate-50 flex items-center justify-center text-slate-400">
                   <ShieldCheck className="w-3 h-3" />
                </div>
              </div>

              <div className="space-y-2 flex-1">
                {state?.productUrls.map((url, index) => (
                  <div
                    key={index}
                    className={`group relative p-4 rounded-2xl border transition-all duration-300 ${
                      index === state.nextIndex
                        ? 'bg-blue-50/50 border-blue-200 shadow-sm'
                        : 'bg-white border-slate-100 text-slate-400 hover:border-slate-200'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-4">
                      <div className="flex items-center gap-3 overflow-hidden">
                        <div className={`w-7 h-7 rounded flex items-center justify-center font-black text-[10px] shrink-0 ${
                          index === state.nextIndex ? 'bg-blue-600 text-white shadow-md shadow-blue-100' : 'bg-slate-100 text-slate-400'
                        }`}>
                          {index + 1}
                        </div>
                        <div className="overflow-hidden">
                          <p className={`text-xs font-bold truncate ${index === state.nextIndex ? 'text-slate-900' : 'text-slate-400'}`}>
                            {url.split('/').filter(Boolean).pop()?.replace(/-/g, ' ')}
                          </p>
                        </div>
                      </div>
                      
                      <div className="flex items-center gap-2">
                        {index === state.nextIndex && (
                          <div className="w-2 h-2 rounded-full bg-blue-600 animate-pulse" />
                        )}
                        <a href={url} target="_blank" rel="noreferrer" className="shrink-0 opacity-0 group-hover:opacity-100 transition-opacity p-2 bg-slate-50 hover:bg-slate-100 rounded-lg text-slate-400 hover:text-blue-600">
                          <ExternalLink className="w-3.5 h-3.5" />
                        </a>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              <div className="mt-8 p-4 bg-slate-50 rounded-2xl text-center">
                 <p className="text-[9px] font-bold text-slate-400 uppercase tracking-widest">
                   System Build v2.4.0
                 </p>
              </div>
            </div>
          </div>

        </div>

      </div>
    </main>
  );
}
