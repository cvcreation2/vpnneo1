
import React from 'react';
import { ArrowUp, ArrowDown, Database } from 'lucide-react';
import { formatBytes } from '../utils/formatters';

interface StatsStripProps {
  upload: number; // KB/s
  download: number; // KB/s
  totalUpload: number; // KB
  totalDownload: number; // KB
  isConnected: boolean;
}

const StatsStrip: React.FC<StatsStripProps> = ({ upload, download, totalUpload, totalDownload, isConnected }) => {
  return (
    <div className="space-y-4 mb-4">
      {/* Real-time Speed */}
      <div className="grid grid-cols-2 gap-4">
        <div className="glass-panel p-4 rounded-xl flex items-center justify-between group hover:bg-slate-800/50 transition-colors">
          <div className="flex items-center gap-3">
              <div className={`p-2 rounded-lg ${isConnected ? 'bg-violet-500/20 text-violet-400' : 'bg-slate-700/50 text-slate-500'}`}>
                  <ArrowUp size={20} />
              </div>
              <div>
                  <div className="text-[10px] text-slate-400 uppercase font-bold tracking-wider">Upload</div>
                  <div className="text-lg font-mono font-medium text-white">
                      {isConnected ? formatBytes(upload * 1024) : '0 B'}/s
                  </div>
              </div>
          </div>
        </div>

        <div className="glass-panel p-4 rounded-xl flex items-center justify-between group hover:bg-slate-800/50 transition-colors">
          <div className="flex items-center gap-3">
              <div className={`p-2 rounded-lg ${isConnected ? 'bg-emerald-500/20 text-emerald-400' : 'bg-slate-700/50 text-slate-500'}`}>
                  <ArrowDown size={20} />
              </div>
              <div>
                  <div className="text-[10px] text-slate-400 uppercase font-bold tracking-wider">Download</div>
                  <div className="text-lg font-mono font-medium text-white">
                       {isConnected ? formatBytes(download * 1024) : '0 B'}/s
                  </div>
              </div>
          </div>
        </div>
      </div>

      {/* Total Session Data */}
      <div className="glass-panel px-4 py-2.5 rounded-xl flex items-center justify-between bg-slate-900/40 border-slate-800/50">
        <div className="flex items-center gap-2">
          <Database size={14} className="text-violet-400" />
          <span className="text-[10px] text-slate-500 font-bold uppercase tracking-widest">Session Usage</span>
        </div>
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-1.5">
            <div className="w-1.5 h-1.5 rounded-full bg-violet-500"></div>
            <span className="text-xs font-mono text-slate-300">{formatBytes(totalUpload * 1024)}</span>
          </div>
          <div className="flex items-center gap-1.5">
            <div className="w-1.5 h-1.5 rounded-full bg-emerald-500"></div>
            <span className="text-xs font-mono text-slate-300">{formatBytes(totalDownload * 1024)}</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default StatsStrip;
