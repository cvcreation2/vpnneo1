import React from 'react';
import { ConnectionState } from '../types';
import { RefreshCw, Power, Globe, Activity, ShieldCheck } from 'lucide-react';

interface ConnectionRingProps {
  status: ConnectionState;
  duration: number;
  onToggle: () => void;
  ipAddress?: string;
  ping?: number;
  locationName?: string;
}

const ConnectionRing: React.FC<ConnectionRingProps> = ({ 
  status, 
  duration, 
  onToggle, 
  ipAddress = '192.168.254.102', 
  ping = 0,
  locationName = 'Auto Selection'
}) => {
  const getRingColor = () => {
    switch (status) {
      case 'connected': return 'stroke-emerald-500 shadow-[0_0_40px_rgba(16,185,129,0.5)]';
      case 'connecting': return 'stroke-amber-400';
      case 'disconnecting': return 'stroke-red-400';
      default: return 'stroke-slate-700';
    }
  };

  const getButtonGradient = () => {
    switch (status) {
      case 'connected': return 'bg-gradient-to-b from-emerald-400 to-emerald-600 hover:from-emerald-300 hover:to-emerald-500 shadow-emerald-500/40 scale-105';
      case 'connecting': return 'bg-gradient-to-b from-amber-400 to-amber-600 cursor-wait';
      case 'disconnecting': return 'bg-gradient-to-b from-red-400 to-red-600 cursor-wait';
      default: return 'bg-gradient-to-b from-slate-700 to-slate-800 hover:from-slate-600 hover:to-slate-700 active:scale-95';
    }
  };

  const isConnected = status === 'connected';

  return (
    <div className="relative flex flex-col items-center justify-center my-6">
      {/* Outer Glow Ring Background */}
      <div className={`absolute w-72 h-72 rounded-full transition-all duration-1000 opacity-20 blur-[80px] ${
        status === 'connected' ? 'bg-emerald-500 scale-110' : 
        status === 'connecting' ? 'bg-amber-500 animate-pulse' : 'bg-transparent'
      }`} />

      {/* SVG Connection Ring */}
      <div className="relative w-64 h-64 z-10">
        <svg className="w-full h-full transform -rotate-90 filter drop-shadow-2xl">
          <circle
            cx="128"
            cy="128"
            r="120"
            stroke="currentColor"
            strokeWidth="6"
            fill="transparent"
            className="text-slate-900/50"
          />
          <circle
            cx="128"
            cy="128"
            r="120"
            stroke="currentColor"
            strokeWidth="6"
            fill="transparent"
            strokeDasharray={753}
            strokeDashoffset={status === 'connected' ? 0 : 753}
            strokeLinecap="round"
            className={`transition-all duration-[1500ms] ease-out ${getRingColor()}`}
          />
        </svg>

        {/* Center Toggle Button */}
        <div className="absolute inset-0 flex items-center justify-center">
          <button
            onClick={onToggle}
            disabled={status === 'connecting' || status === 'disconnecting'}
            className={`w-40 h-40 rounded-full flex items-center justify-center transition-all duration-500 shadow-2xl border-4 border-slate-950/40 z-20 ${getButtonGradient()}`}
          >
            <div className="text-white drop-shadow-lg">
              {status === 'connecting' || status === 'disconnecting' ? (
                <RefreshCw size={64} className="animate-spin opacity-80" />
              ) : (
                <Power size={64} className={`${isConnected ? 'text-white' : 'text-slate-300'}`} />
              )}
            </div>
          </button>
        </div>
      </div>

      {/* Status Indicators Area */}
      <div className="mt-8 text-center z-10 w-full max-w-[320px] page-transition">
        <div className="flex items-center justify-center gap-2 mb-1">
          {isConnected && <ShieldCheck size={16} className="text-emerald-400" />}
          <h2 className={`text-2xl font-black tracking-tight transition-colors duration-500 ${
            status === 'connected' ? 'text-emerald-400' : 
            status === 'connecting' ? 'text-amber-400' : 
            status === 'disconnecting' ? 'text-red-400' : 'text-slate-500'
          }`}>
            {status === 'connected' ? 'PROTECTED' : 
             status === 'connecting' ? 'CONNECTING...' : 
             status === 'disconnecting' ? 'CLOSING...' : 'DISCONNECTED'}
          </h2>
        </div>
        
        <div className="text-slate-200 font-mono text-2xl font-black mb-6 tracking-tighter opacity-90">
           {duration > 0 ? new Date(duration * 1000).toISOString().substr(11, 8) : '00:00:00'}
        </div>

        {/* Dynamic Detailed Stats Cards */}
        <div className={`grid grid-cols-2 gap-3 transition-all duration-700 transform ${isConnected ? 'opacity-100 translate-y-0' : 'opacity-30 translate-y-2'}`}>
            <div className="glass-panel bg-slate-800/20 rounded-2xl p-3 flex flex-col items-center border-slate-700/30">
                <div className="flex items-center gap-1.5 text-[10px] text-slate-500 font-black uppercase tracking-widest mb-1.5">
                    <Globe size={12} className="text-violet-500" />
                    Public IP
                </div>
                <div className="text-[12px] font-mono font-bold text-slate-100">
                    {isConnected ? ipAddress : '---.---.---.---'}
                </div>
            </div>
            <div className="glass-panel bg-slate-800/20 rounded-2xl p-3 flex flex-col items-center border-slate-700/30">
                <div className="flex items-center gap-1.5 text-[10px] text-slate-500 font-black uppercase tracking-widest mb-1.5">
                    <Activity size={12} className="text-emerald-500" />
                    Latency
                </div>
                <div className="text-[12px] font-mono font-bold text-slate-100">
                    {isConnected ? `${ping} ms` : '-- ms'}
                </div>
            </div>
        </div>

        <div className="text-[10px] text-slate-500 mt-6 font-bold tracking-widest uppercase flex items-center justify-center gap-3">
          <div className="w-1.5 h-1.5 rounded-full bg-slate-800"></div>
          LOCATION: <span className="text-slate-300">{isConnected ? locationName.toUpperCase() : 'SEARCHING...'}</span>
          <div className="w-1.5 h-1.5 rounded-full bg-slate-800"></div>
        </div>
      </div>
    </div>
  );
};

export default ConnectionRing;