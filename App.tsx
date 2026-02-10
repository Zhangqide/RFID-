
import React, { useState } from 'react';
import ItemSearch from './components/ItemSearch';
import TagSelector from './components/TagSelector';
import RFIDRadar from './components/RFIDRadar';
import { ClothingItem, RFIDInstance, AppState } from './types';
import { Home, ClipboardList, User, Settings, Layers } from 'lucide-react';

const App: React.FC = () => {
  const [appState, setAppState] = useState<AppState>(AppState.IDLE);
  const [selectedItem, setSelectedItem] = useState<ClothingItem | null>(null);
  const [selectedTag, setSelectedTag] = useState<RFIDInstance | null>(null);

  const handleSelectItem = (item: ClothingItem) => {
    setSelectedItem(item);
    setAppState(AppState.SELECTING_TAG);
  };

  const handleSelectTag = (tag: RFIDInstance) => {
    setSelectedTag(tag);
    setAppState(AppState.LOCATING);
  };

  const handleCloseSubViews = () => {
    setAppState(AppState.IDLE);
    setSelectedItem(null);
    setSelectedTag(null);
  };

  return (
    <div className="flex flex-col h-screen max-w-md mx-auto bg-slate-950 relative selection:bg-cyan-500/30">
      {/* 主内容区 */}
      <div className="flex-1 overflow-hidden">
        {appState === AppState.IDLE && (
          <ItemSearch onSelectItem={handleSelectItem} />
        )}
      </div>

      {/* 标签选择全屏层 */}
      {appState === AppState.SELECTING_TAG && selectedItem && (
        <TagSelector 
          item={selectedItem} 
          onSelect={handleSelectTag}
          onCancel={handleCloseSubViews}
        />
      )}

      {/* 雷达定位全屏层 */}
      {appState === AppState.LOCATING && selectedItem && selectedTag && (
        <RFIDRadar 
          item={selectedItem} 
          targetTagId={selectedTag.tagId}
          onClose={handleCloseSubViews} 
        />
      )}

      {/* 底部导航栏 (仅在主页显示) */}
      {appState === AppState.IDLE && (
        <div className="h-20 bg-slate-900/80 backdrop-blur-xl border-t border-slate-800 flex items-center justify-around px-6 absolute bottom-0 left-0 right-0 z-10">
          <NavItem icon={<Home className="w-6 h-6" />} label="首页" active />
          <NavItem icon={<ClipboardList className="w-6 h-6" />} label="库存" />
          <div className="relative -top-6">
            <div className="absolute -inset-4 bg-cyan-500/20 blur-2xl rounded-full"></div>
            <button className="relative w-14 h-14 bg-cyan-500 rounded-2xl flex items-center justify-center text-slate-950 shadow-lg shadow-cyan-500/30 active:scale-90 transition-transform">
               <Layers className="w-7 h-7" strokeWidth={2.5} />
            </button>
          </div>
          <NavItem icon={<Settings className="w-6 h-6" />} label="工具" />
          <NavItem icon={<User className="w-6 h-6" />} label="我的" />
        </div>
      )}
    </div>
  );
};

const NavItem = ({ icon, label, active = false }: { icon: React.ReactNode, label: string, active?: boolean }) => (
  <button className={`flex flex-col items-center space-y-1 ${active ? 'text-cyan-400' : 'text-slate-500'}`}>
    {icon}
    <span className="text-[10px] font-bold uppercase tracking-wider">{label}</span>
  </button>
);

export default App;
