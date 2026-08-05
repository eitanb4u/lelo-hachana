import React from 'react';
import { CATEGORIES, DIFFICULTIES } from '../data/topics';
import { soundManager } from '../utils/audioSynth';
import { 
  Sparkles, 
  Cpu, 
  Compass, 
  Briefcase, 
  Leaf, 
  Globe, 
  Brain, 
  Flame 
} from 'lucide-react';

export function CategoryFilter({
  selectedCategory,
  onSelectCategory,
  selectedDifficulty,
  onSelectDifficulty,
  totalCount
}) {
  const getCategoryIcon = (iconName) => {
    switch (iconName) {
      case 'Cpu': return <Cpu className="w-4 h-4" />;
      case 'Compass': return <Compass className="w-4 h-4" />;
      case 'Briefcase': return <Briefcase className="w-4 h-4" />;
      case 'Leaf': return <Leaf className="w-4 h-4" />;
      case 'Globe': return <Globe className="w-4 h-4" />;
      case 'Brain': return <Brain className="w-4 h-4" />;
      case 'Flame': return <Flame className="w-4 h-4" />;
      default: return <Sparkles className="w-4 h-4" />;
    }
  };

  return (
    <div className="w-full flex flex-col md:flex-row items-center justify-between gap-4 my-4 px-2">
      
      {/* Category Pills */}
      <div className="flex items-center gap-2 overflow-x-auto max-w-full pb-2 md:pb-0 scrollbar-none">
        {CATEGORIES.map((cat) => {
          const isActive = selectedCategory === cat.id;
          return (
            <button
              key={cat.id}
              onClick={() => {
                soundManager.playClick();
                onSelectCategory(cat.id);
              }}
              className={`flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-semibold whitespace-nowrap transition-all border ${
                isActive
                  ? 'bg-emerald-500/20 text-emerald-300 border-emerald-500/40 shadow-sm'
                  : 'bg-slate-900/60 text-slate-400 border-slate-800 hover:border-slate-700 hover:text-slate-200'
              }`}
            >
              {getCategoryIcon(cat.icon)}
              <span>{cat.label}</span>
            </button>
          );
        })}
      </div>

      {/* Difficulty Select & Total count */}
      <div className="flex items-center gap-3 shrink-0">
        <span className="text-xs text-slate-400 font-mono">
          {totalCount} נושאים זמינים
        </span>

        <div className="flex items-center gap-1 bg-slate-900/80 p-1 rounded-xl border border-slate-800">
          {DIFFICULTIES.map((diff) => {
            const isActive = selectedDifficulty === diff.id;
            return (
              <button
                key={diff.id}
                onClick={() => {
                  soundManager.playClick();
                  onSelectDifficulty(diff.id);
                }}
                className={`px-2.5 py-1 rounded-lg text-xs font-medium transition-all ${
                  isActive
                    ? 'bg-slate-800 text-white shadow-sm font-bold'
                    : 'text-slate-400 hover:text-slate-200'
                }`}
              >
                {diff.label}
              </button>
            );
          })}
        </div>
      </div>

    </div>
  );
}
