
import React, { useState, useEffect, useRef } from 'react';
import { Signal, Locate, CheckCircle, Volume2, VolumeX, Radio } from 'lucide-react';
import { ClothingItem } from '../types';

interface RFIDRadarProps {
  item: ClothingItem;
  targetTagId: string;
  onClose: () => void;
}

const RFIDRadar: React.FC<RFIDRadarProps> = ({ item, targetTagId, onClose }) => {
  const [signalStrength, setSignalStrength] = useState(0); 
  const [isScanning, setIsScanning] = useState(false);
  const [muted, setMuted] = useState(false);
  const audioCtxRef = useRef<AudioContext | null>(null);
  
  useEffect(() => {
    let interval: any;
    if (isScanning) {
      interval = setInterval(() => {
        setSignalStrength(prev => {
          const change = (Math.random() - 0.4) * 15;
          return Math.min(100, Math.max(0, prev + change));
        });
      }, 300);
    } else {
      setSignalStrength(0);
    }
    return () => clearInterval(interval);
  }, [isScanning]);

  useEffect(() => {
    if (isScanning && !muted && signalStrength > 5) {
      const playBeep = () => {
        if (!audioCtxRef.current) {
          audioCtxRef.current = new (window.AudioContext || (window as any).webkitAudioContext)();
        }
        const osc = audioCtxRef.current.createOscillator();
        const gain = audioCtxRef.current.createGain();
        osc.connect(gain);
        gain.connect(audioCtxRef.current.destination);
        osc.type = 'sine';
        osc.frequency.setValueAtTime(440 + (signalStrength * 10), audioCtxRef.current.currentTime);
        gain.gain.setValueAtTime(0.1, audioCtxRef.current.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.0001, audioCtxRef.current.currentTime + 0.1);
        osc.start();
        osc.stop(audioCtxRef.current.currentTime + 0.1);
      };
      const beepInterval = 1000 - (signalStrength * 9);
      const timer = setTimeout(playBeep, beepInterval);
      return () => clearTimeout(timer);
    }
  }, [isScanning, signalStrength, muted]);

  const getSignalColorClass = () => {
    if (signalStrength > 80) return 'text-cyan-400';
    if (signalStrength > 50) return 'text-emerald-400';
    if (signalStrength > 20) return 'text-amber-400';
    return 'text-rose-500';
  };

  const getSignalHexColor = () => {
    if (signalStrength > 80) return '#22d3ee';
    if (signalStrength > 50) return '#34d399';
    if (signalStrength > 20) return '#fbbf24';
    return '#f43f5e';
  };

  const getSignalMessage = () => {
    if (signalStrength > 90) return '目标近在咫尺！';
    if (signalStrength > 70) return '距离非常接近';
    if (signalStrength > 40) return '捕捉到增强信号';
    if (signalStrength > 10) return '检测到微弱信号';
    return isScanning ? '全频段搜索中...' : '';
  };

  return (
    <div className="fixed inset-0 z-50 flex flex-col bg-slate-950 overflow-hidden">
      {/* 头部 */}
      <div className="shrink-0 p-5 flex items-center justify-between border-b border-white/5">
        <button onClick={onClose} className="px-4 py-1.5 bg-slate-900 border border-slate-800 rounded-lg text-slate-500 font-bold text-xs hover:text-white transition-colors">退出</button>
        <div className="text-center">
          <div className="flex items-center justify-center space-x-1.5 mb-1">
             <Radio className="w-3 h-3 text-cyan-500 animate-pulse" />
             <h2 className="text-[10px] font-black text-slate-500 uppercase tracking-[0.2em]">正在实时追踪</h2>
          </div>
          <p className="text-sm font-mono text-cyan-400 font-black tracking-widest">{targetTagId.slice(-8)}</p>
        </div>
        <button onClick={() => setMuted(!muted)} className="p-3 rounded-xl bg-slate-900 border border-slate-800 text-slate-400 active:scale-95 transition-all">
          {muted ? <VolumeX className="w-5 h-5" /> : <Volume2 className="w-5 h-5" />}
        </button>
      </div>

      {/* 货品摘要卡 */}
      <div className="shrink-0 p-4 bg-slate-900/30 flex items-center space-x-4 border-b border-white/5">
        <div className="relative">
          <img src={item.imageUrl} className="w-14 h-14 rounded-xl object-cover border border-slate-800 shadow-2xl" alt="" />
          <div className="absolute -bottom-1 -right-1 px-1.5 py-0.5 bg-cyan-500 text-slate-950 text-[9px] font-black rounded uppercase">{item.size}</div>
        </div>
        <div className="min-w-0">
          <h3 className="font-bold text-slate-100 truncate text-base leading-tight">{item.name}</h3>
          <p className="text-[10px] font-black text-slate-500 mt-1 uppercase tracking-widest truncate">{item.location} • {item.color}</p>
        </div>
      </div>

      {/* 雷达扫描视图 */}
      <div className="flex-1 min-h-0 relative flex flex-col items-center justify-center p-6">
        {/* 背景格线 */}
        <div className="absolute inset-0 opacity-10 pointer-events-none" style={{ backgroundImage: 'radial-gradient(circle at center, #1e293b 1px, transparent 1px)', backgroundSize: '24px 24px' }}></div>
        
        <div className="relative w-56 h-56 sm:w-72 sm:h-72 flex items-center justify-center">
          {/* 雷达光环 */}
          {[1, 2, 3, 4].map((ring) => (
            <div 
              key={ring}
              className={`absolute border rounded-full transition-all duration-700 ease-out`}
              style={{
                width: `${ring * 25}%`,
                height: `${ring * 25}%`,
                opacity: isScanning ? Math.max(0.05, (signalStrength / 120)) : 0.05,
                borderColor: isScanning ? getSignalHexColor() : '#334155',
                borderWidth: signalStrength > (100 - ring * 20) ? '2px' : '1px',
                boxShadow: isScanning && signalStrength > 70 ? `0 0 ${ring * 8}px ${getSignalHexColor()}22` : 'none'
              }}
            />
          ))}
          
          {/* 中心图标 */}
          <div className={`relative z-10 p-10 rounded-full transition-transform duration-300 ${isScanning ? 'scale-110' : 'scale-100'}`}>
             <div className={`pulse-ring absolute inset-0 ${getSignalColorClass()}`} style={{ display: signalStrength > 50 ? 'block' : 'none', color: getSignalHexColor() }}></div>
             <Signal className={`w-24 h-24 sm:w-28 sm:h-28 ${getSignalColorClass()} transition-colors duration-300 drop-shadow-[0_0_15px_rgba(34,211,238,0.2)]`} />
          </div>

          {/* 扫描线动画 */}
          {isScanning && (
             <div className="absolute inset-0 rounded-full border border-cyan-500/10 animate-[spin_4s_linear_infinite]" style={{ background: `conic-gradient(from 0deg, transparent 80%, ${getSignalHexColor()}44 100%)` }}></div>
          )}
        </div>

        {/* 信号读数区域 */}
        <div className="mt-10 w-full max-w-[280px]">
          <div className="flex justify-between items-end mb-3 px-1">
            <div className="flex flex-col">
               <span className="text-[10px] font-black text-slate-500 uppercase tracking-widest mb-1">RSSI 强度指数</span>
               <div className={`text-5xl font-mono font-black tracking-tighter ${getSignalColorClass()}`}>
                 {Math.floor(signalStrength)}<span className="text-xl ml-1">%</span>
               </div>
            </div>
            <div className="flex flex-col items-end">
               <span className="text-[10px] font-black text-slate-500 uppercase tracking-widest mb-1">感应状态</span>
               <div className={`px-2 py-1 rounded border ${signalStrength > 10 ? 'border-cyan-500/50 text-cyan-400 bg-cyan-500/10' : 'border-slate-800 text-slate-600 bg-slate-900'} text-[10px] font-bold uppercase`}>
                  {signalStrength > 0 ? 'LIVE FEED' : 'STANDBY'}
               </div>
            </div>
          </div>
          
          {/* 进度条 */}
          <div className="h-3 bg-slate-900 border border-slate-800 rounded-full overflow-hidden flex p-0.5 shadow-inner">
            <div 
              className={`h-full rounded-full transition-all duration-500 ease-out shadow-[0_0_12px_rgba(34,211,238,0.4)]`}
              style={{ 
                width: `${signalStrength}%`,
                backgroundColor: getSignalHexColor()
              }}
            />
          </div>
          
          <p className={`text-center mt-8 font-black text-xl tracking-tight transition-all duration-300 ${getSignalColorClass()} min-h-[28px]`}>
            {getSignalMessage()}
          </p>
        </div>
      </div>

      {/* 底部操作面板 */}
      <div className="shrink-0 p-8 bg-slate-900/80 backdrop-blur-xl border-t border-white/5">
        <button 
          onMouseDown={() => setIsScanning(true)}
          onMouseUp={() => setIsScanning(false)}
          onTouchStart={() => setIsScanning(true)}
          onTouchEnd={() => setIsScanning(false)}
          className={`w-full py-6 rounded-2xl flex items-center justify-center space-x-4 transition-all active:scale-95 shadow-2xl relative overflow-hidden group ${
            isScanning 
            ? 'bg-rose-500 text-white shadow-rose-500/40' 
            : 'bg-cyan-500 text-slate-950 shadow-cyan-500/40'
          }`}
        >
          {isScanning && (
            <div className="absolute inset-0 bg-white/20 animate-pulse"></div>
          )}
          <Locate className={`w-8 h-8 relative z-10 ${isScanning ? 'animate-spin' : ''}`} />
          <span className="text-xl font-black uppercase tracking-[0.2em] relative z-10">
            {isScanning ? '探测中...' : '长按扳机开始定位'}
          </span>
        </button>
        
        {signalStrength > 95 && (
          <button 
            onClick={onClose}
            className="w-full mt-4 py-4 rounded-xl bg-emerald-500 text-slate-950 font-black flex items-center justify-center space-x-2 animate-in slide-in-from-bottom-4 shadow-xl shadow-emerald-500/30"
          >
            <CheckCircle className="w-6 h-6" />
            <span className="tracking-widest uppercase">标记为已找到</span>
          </button>
        )}
      </div>
    </div>
  );
};

export default RFIDRadar;
