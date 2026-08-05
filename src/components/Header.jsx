import React from 'react';
import { 
  Sparkles, 
  Volume2, 
  VolumeX, 
  Flame, 
  Bookmark, 
  History, 
  PlusCircle,
  Zap,
  Microscope,
  Swords,
  Theater
} from 'lucide-react';
import { MODES } from '../data/topics';
import { soundManager } from '../utils/audioSynth';

export function Header({ 
  activeMode, 
  onSelectMode, 
  isMuted, 
  onToggleMute, 
  streakCount = 0,
  favoritesCount = 0,
  onOpenFavorites,
  onOpenHistory,
  onOpenCustomModal
}) {

  const getModeIcon = (modeId) => {
    switch(modeId) {
      case 'off_the_cuff': return <Zap className="w-4 h-4 text-emerald-400" />;
      case 'deep_research': return <Microscope className="w-4 h-4 text-blue-400" />;
      case 'debate': return <Swords className="w-4 h-4 text-amber-400" />;
      case 'storytelling': return <Theater className="w-4 h-4 text-pink-400" />;
      default: return <Sparkles className="w-4 h-4 text-emerald-400" />;
    }
  };

  return (
    <header className="w-full border-b border-emerald-900/30 bg-black/40 backdrop-blur-xl sticky top-0 z-40">
      <div className="max-w-7xl mx-auto px-4 py-3 flex flex-col md:flex-row items-center justify-between gap-4">
        
        {/* Brand & Tagline */}
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-2xl bg-gradient-to-tr from-emerald-500 to-cyan-400 p-0.5 shadow-lg shadow-emerald-500/20">
            <div className="w-full h-full bg-slate-950 rounded-[14px] flex items-center justify-center">
              <Sparkles className="w-5 h-5 text-emerald-400 animate-pulse" />
            </div>
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h1 className="text-xl md:text-2xl font-extrabold tracking-tight bg-gradient-to-r from-emerald-300 via-teal-200 to-cyan-300 bg-clip-text text-transparent">
                ללא הכנה
              </h1>
              <span className="text-[10px] uppercase font-mono px-2 py-0.5 rounded-full bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
                עברית RTL
              </span>
            </div>
            <p className="text-xs text-slate-400 font-medium">
              תרגול דיבור בשליפה, נאום ומחקר מעמיק
            </p>
          </div>
        </div>

        {/* Mode Switcher Pills */}
        <nav className="flex items-center gap-1.5 bg-slate-900/80 p-1.5 rounded-2xl border border-slate-800/80 overflow-x-auto max-w-full">
          {MODES.map((mode) => {
            const isActive = activeMode === mode.id;
            return (
              <button
                key={mode.id}
                onClick={() => {
                  soundManager.playClick();
                  onSelectMode(mode.id);
                }}
                className={`flex items-center gap-2 px-3.5 py-1.5 rounded-xl text-xs md:text-sm font-semibold transition-all whitespace-nowrap ${
                  isActive
                    ? 'bg-slate-800 text-white shadow-md border border-slate-700/80'
                    : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/40'
                }`}
                title={mode.desc}
              >
                {getModeIcon(mode.id)}
                <span>{mode.title}</span>
              </button>
            );
          })}
        </nav>

        {/* Action Controls & Stats */}
        <div className="flex items-center gap-2">
          {/* Practice Streak Badge */}
          <div 
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-amber-500/10 border border-amber-500/20 text-amber-400 text-xs font-bold"
            title="רצף ימי תרגול פעילים"
          >
            <Flame className="w-4 h-4 fill-amber-400/20" />
            <span>{streakCount} ימי רצף</span>
          </div>

          {/* Favorites Button */}
          <button
            onClick={() => {
              soundManager.playClick();
              onOpenFavorites();
            }}
            className="relative p-2 rounded-xl bg-slate-900/80 border border-slate-800 hover:border-slate-700 text-slate-300 hover:text-white transition-all"
            title="נושאים שמורים"
          >
            <Bookmark className="w-4 h-4" />
            {favoritesCount > 0 && (
              <span className="absolute -top-1 -right-1 w-4 h-4 bg-emerald-500 text-slate-950 rounded-full text-[10px] font-extrabold flex items-center justify-center">
                {favoritesCount}
              </span>
            )}
          </button>

          {/* History Button */}
          <button
            onClick={() => {
              soundManager.playClick();
              onOpenHistory();
            }}
            className="p-2 rounded-xl bg-slate-900/80 border border-slate-800 hover:border-slate-700 text-slate-300 hover:text-white transition-all"
            title="היסטוריית אימונים"
          >
            <History className="w-4 h-4" />
          </button>

          {/* Add Custom Subject Button */}
          <button
            onClick={() => {
              soundManager.playClick();
              onOpenCustomModal();
            }}
            className="p-2 rounded-xl bg-slate-900/80 border border-slate-800 hover:border-slate-700 text-slate-300 hover:text-emerald-400 transition-all"
            title="הוסף נושא משלך"
          >
            <PlusCircle className="w-4 h-4" />
          </button>

          {/* Sound Toggle */}
          <button
            onClick={() => {
              onToggleMute();
            }}
            className={`p-2 rounded-xl border transition-all ${
              isMuted
                ? 'bg-slate-900/50 border-slate-800 text-slate-500'
                : 'bg-emerald-500/10 border-emerald-500/30 text-emerald-400'
            }`}
            title={isMuted ? 'הפעל צלילים' : 'השתק צלילים'}
          >
            {isMuted ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4" />}
          </button>
        </div>

      </div>
    </header>
  );
}
