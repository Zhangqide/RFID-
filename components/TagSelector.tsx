
import React from 'react';
import { X, ChevronRight, Tag, MapPin } from 'lucide-react';
import { ClothingItem, RFIDInstance } from '../types';

interface TagSelectorProps {
  item: ClothingItem;
  onSelect: (tag: RFIDInstance) => void;
  onCancel: () => void;
}

const TagSelector: React.FC<TagSelectorProps> = ({ item, onSelect, onCancel }) => {
  const instances = item.instances || [{ tagId: item.rfidTag, status: 'In Stock' }];

  return (
    <div className="fixed inset-0 z-50 flex flex-col bg-slate-950/95 backdrop-blur-2xl">
      <div className="p-5 flex justify-between items-center border-b border-slate-800">
        <h2 className="text-lg font-black text-white tracking-tight flex items-center">
           <div className="w-1.5 h-5 bg-cyan-500 rounded-full mr-2.5 shadow-[0_0_8px_rgba(6,182,212,0.4)]"></div>
           定位目标选择
        </h2>
        <button onClick={onCancel} className="p-2 text-slate-500 hover:text-white transition-colors bg-slate-900 rounded-xl border border-slate-800">
          <X className="w-6 h-6" />
        </button>
      </div>

      <div className="p-5 bg-slate-900/40 flex items-center space-x-4 border-b border-slate-800">
        <img src={item.imageUrl} className="w-16 h-16 rounded-xl object-cover border border-slate-700 shadow-xl" alt="" />
        <div className="min-w-0">
          <h3 className="font-bold text-sm text-slate-100 leading-tight truncate">{item.name}</h3>
          <p className="text-xs text-slate-500 mt-1.5 font-mono uppercase tracking-widest">{item.sku}</p>
          <div className="flex items-center space-x-2 mt-2">
             <span className="px-1.5 py-0.5 bg-slate-800 text-[10px] text-slate-400 font-bold rounded border border-slate-700">{item.color}</span>
             <span className="px-1.5 py-0.5 bg-slate-800 text-[10px] text-slate-400 font-bold rounded border border-slate-700">{item.size}</span>
          </div>
        </div>
      </div>

      <div className="flex-1 overflow-y-auto p-5 space-y-4">
        <p className="text-[10px] font-black text-slate-500 uppercase tracking-[0.2em] px-1">
          待追踪单元 ({instances.length})
        </p>
        
        {instances.map((instance) => (
          <button
            key={instance.tagId}
            onClick={() => onSelect(instance)}
            className="w-full text-left p-5 bg-slate-900/60 border border-slate-800 rounded-2xl active:bg-slate-800 active:border-cyan-500/50 transition-all flex items-center justify-between group"
          >
            <div className="flex items-center space-x-5">
              <div className="p-3 bg-slate-950 border border-slate-800 rounded-xl group-hover:border-cyan-500/30 transition-colors">
                <Tag className="w-6 h-6 text-cyan-400" />
              </div>
              <div className="min-w-0">
                <p className="font-mono text-sm font-bold text-slate-100 tracking-wider">
                  {instance.tagId}
                </p>
                <div className="flex items-center space-x-4 mt-2">
                   <div className="flex items-center space-x-1.5 text-[10px] text-slate-400 font-bold uppercase tracking-wider">
                      <MapPin className="w-3.5 h-3.5 text-cyan-500" />
                      <span>{item.location}</span>
                   </div>
                </div>
              </div>
            </div>
            <div className="w-8 h-8 rounded-full bg-slate-950 border border-slate-800 flex items-center justify-center group-active:translate-x-1 transition-all">
              <ChevronRight className="w-5 h-5 text-slate-600 group-hover:text-cyan-400" />
            </div>
          </button>
        ))}
      </div>
      
      <div className="p-8 text-center">
        <div className="inline-flex items-center px-4 py-2 bg-slate-900 border border-slate-800 rounded-full">
           <div className="w-1.5 h-1.5 bg-cyan-500 rounded-full animate-pulse mr-2"></div>
           <p className="text-[10px] text-slate-500 font-black uppercase tracking-widest">
             RFID 手柄已连接并就绪
           </p>
        </div>
      </div>
    </div>
  );
};

export default TagSelector;
