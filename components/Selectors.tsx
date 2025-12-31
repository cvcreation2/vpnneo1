
import React from 'react';
import { ServerLocation, NetworkPayload } from '../types';
import { MapPin, Globe, ChevronDown, Radio, Wifi, ChevronRight } from 'lucide-react';

interface SelectorsProps {
  selectedServer: ServerLocation;
  selectedPayload: NetworkPayload;
  onOpenServerSelector: () => void;
  onOpenPayloadSelector: () => void;
  disabled: boolean;
}

const Selectors: React.FC<SelectorsProps> = ({
  selectedServer,
  selectedPayload,
  onOpenServerSelector,
  onOpenPayloadSelector,
  disabled
}) => {
  return (
    <div className="grid grid-cols-1 gap-4 w-full mb-6">
      {/* Server Selector */}
      <div className="glass-panel p-1 rounded-2xl relative group overflow-hidden">
        <button
            onClick={onOpenServerSelector}
            disabled={disabled}
            className="w-full flex items-center p-3 text-left hover:bg-slate-800/30 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
        >
            <div className="w-12 h-12 rounded-full bg-slate-800 flex items-center justify-center text-2xl shadow-inner border border-slate-700 flex-shrink-0">
                {selectedServer.flag}
            </div>
            
            <div className="ml-3 flex-1 min-w-0">
                <div className="text-[10px] text-slate-400 font-bold uppercase tracking-wider mb-0.5 flex items-center gap-1">
                    <MapPin size={10} /> Selected Server
                </div>
                <div className="text-sm font-bold text-white truncate pr-2">
                    {selectedServer.name}
                </div>
                <div className="flex items-center gap-2 mt-0.5">
                    <span className="text-[10px] text-violet-300 bg-violet-500/10 px-1.5 py-0.5 rounded border border-violet-500/20">
                        {selectedServer.protocol}
                    </span>
                    <span className="text-[10px] text-emerald-400">
                        {selectedServer.ping}ms
                    </span>
                </div>
            </div>

            <div className="p-2 text-slate-500 bg-slate-800/50 rounded-lg">
                <ChevronRight size={18} />
            </div>
        </button>
      </div>

      {/* Payload Selector */}
      <div className="glass-panel p-1 rounded-2xl relative group overflow-hidden">
        <button
            onClick={onOpenPayloadSelector}
            disabled={disabled}
            className="w-full flex items-center p-3 text-left hover:bg-slate-800/30 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
        >
            <div className="w-12 h-12 rounded-full bg-slate-800 flex items-center justify-center text-xl shadow-inner border border-slate-700 flex-shrink-0">
                {selectedPayload.icon}
            </div>
            
            <div className="ml-3 flex-1 min-w-0">
                <div className="text-[10px] text-slate-400 font-bold uppercase tracking-wider mb-0.5 flex items-center gap-1">
                    <Radio size={10} /> Network Payload
                </div>
                <div className="text-sm font-bold text-white truncate pr-2">
                    {selectedPayload.name}
                </div>
                <div className="flex flex-wrap gap-1 mt-1">
                    {selectedPayload.tags.slice(0, 3).map(tag => (
                        <span key={tag} className="text-[9px] text-pink-300 bg-pink-500/10 px-1.5 py-0.5 rounded border border-pink-500/20">
                            {tag}
                        </span>
                    ))}
                </div>
            </div>

             <div className="p-2 text-slate-500 bg-slate-800/50 rounded-lg">
                <ChevronRight size={18} />
            </div>
        </button>
      </div>
    </div>
  );
};

export default Selectors;
