
import React, { useState } from 'react';
import { Search, Package, Sparkles, Cpu } from 'lucide-react';
import { ClothingItem } from '../types';
import { MOCK_ITEMS } from '../constants';
import { getSearchAssistance } from '../services/gemini';

interface ItemSearchProps {
  onSelectItem: (item: ClothingItem) => void;
}

const ItemSearch: React.FC<ItemSearchProps> = ({ onSelectItem }) => {
  const [query, setQuery] = useState('');
  const [aiAdvice, setAiAdvice] = useState('');
  const [isAiLoading, setIsAiLoading] = useState(false);

  const filteredItems = MOCK_ITEMS.filter(item => 
    item.name.toLowerCase().includes(query.toLowerCase()) || 
    item.sku.toLowerCase().includes(query.toLowerCase()) ||
    item.rfidTag.toLowerCase().includes(query.toLowerCase())
  );

  const handleAiAsk = async () => {
    if (!query) return;
    setIsAiLoading(true);
    const advice = await getSearchAssistance(query, MOCK_ITEMS);
    setAiAdvice(advice);
    setIsAiLoading(false);
  };

  return (
    <div className="flex flex-col h-full bg-slate-950">
      {/* 工具栏 */}
      <div className="p-6 pt-8 space-y-5">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <div className="w-2 h-6 bg-cyan-500 rounded-full shadow-[0_0_12px_rgba(6,182,212,0.5)]"></div>
            <h1 className="text-2xl font-black text-white tracking-tighter">货品查询 <span className="text-cyan-500 font-mono text-xs ml-1 px-1.5 py-0.5 border border-cyan-500/30 rounded">PRO</span></h1>
          </div>
        </div>

        {/* 搜索栏 */}
        <div className="relative group">
          <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
            <Search className="h-5 w-5 text-slate-500 group-focus-within:text-cyan-400 transition-colors" />
          </div>
          <input
            type="text"
            className="block w-full pl-11 pr-14 py-4 bg-slate-900 border border-slate-800 rounded-2xl text-white placeholder-slate-600 focus:outline-none focus:ring-1 focus:ring-cyan-500/50 focus:border-cyan-500/50 transition-all shadow-2xl"
            placeholder="输入 SKU、货号 or RFID..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
          <button 
            onClick={handleAiAsk}
            disabled={isAiLoading || !query}
            className="absolute inset-y-2.5 right-2.5 w-10 h-10 flex items-center justify-center bg-cyan-500 rounded-xl hover:bg-cyan-400 active:scale-95 transition-all disabled:opacity-30 text-slate-950 shadow-lg shadow-cyan-500/20"
          >
            <Cpu className={`w-5 h-5 ${isAiLoading ? 'animate-spin' : ''}`} />
          </button>
        </div>

        {/* AI 建议框 */}
        {aiAdvice && (
          <div className="p-4 bg-cyan-500/5 border border-cyan-500/20 rounded-2xl flex items-start space-x-3 animate-in fade-in slide-in-from-top-2 duration-300">
            <Sparkles className="w-5 h-5 text-cyan-400 shrink-0 mt-0.5" />
            <p className="text-sm text-cyan-100/80 leading-relaxed font-medium">{aiAdvice}</p>
          </div>
        )}
      </div>

      {/* 结果列表 */}
      <div className="flex-1 overflow-y-auto px-6 pb-28">
        <div className="flex items-center justify-between mb-4 mt-2 px-1">
          <h3 className="text-[10px] font-black text-slate-500 uppercase tracking-[0.2em]">匹配结果 ({filteredItems.length})</h3>
        </div>
        
        <div className="space-y-4">
          {filteredItems.map((item) => (
            <div 
              key={item.id}
              onClick={() => onSelectItem(item)}
              className="p-4 bg-slate-900/50 border border-slate-800 rounded-2xl hover:border-cyan-500/30 active:bg-slate-800 transition-all cursor-pointer flex items-center space-x-4 group"
            >
              <div className="relative shrink-0">
                <img src={item.imageUrl} className="w-16 h-16 rounded-xl object-cover bg-slate-800 border border-slate-800 group-hover:border-cyan-500/30 transition-colors" alt="" />
                <div className="absolute -top-1 -right-1 w-4 h-4 bg-cyan-500 border-2 border-slate-900 rounded-full shadow-[0_0_8px_rgba(6,182,212,0.6)]"></div>
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex justify-between items-start">
                  <h4 className="font-bold text-slate-100 truncate group-hover:text-cyan-400 transition-colors">{item.name}</h4>
                  <span className="text-cyan-400 font-mono font-bold text-sm">¥{item.price}</span>
                </div>
                <p className="text-[10px] font-mono text-slate-500 mt-1 uppercase tracking-wider">SKU: {item.sku}</p>
                <div className="flex items-center mt-3 space-x-3">
                  <span className="px-2 py-0.5 bg-slate-800 border border-slate-700 rounded text-[10px] font-bold text-slate-400 uppercase">{item.size}</span>
                  <div className="flex items-center space-x-1.5">
                    <Package className="w-3.5 h-3.5 text-cyan-500/70" />
                    <span className="text-xs text-slate-300 font-medium">库存: {item.stockLevel}</span>
                  </div>
                </div>
              </div>
            </div>
          ))}

          {filteredItems.length === 0 && (
            <div className="text-center py-24">
              <div className="w-20 h-20 bg-slate-900 rounded-full flex items-center justify-center mx-auto mb-4 border border-slate-800">
                <Package className="w-10 h-10 text-slate-700" />
              </div>
              <p className="text-slate-600 font-medium text-sm">未找到匹配货品</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default ItemSearch;
