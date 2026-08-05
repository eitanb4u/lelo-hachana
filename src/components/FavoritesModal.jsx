import React, { useState } from 'react';
import { Bookmark, X, Play, Trash2, Search, Sparkles } from 'lucide-react';
import { soundManager } from '../utils/audioSynth';

export function FavoritesModal({
  favorites,
  onClose,
  onSelectTopic,
  onRemoveFavorite
}) {
  const [search, setSearch] = useState('');

  const filtered = favorites.filter(t => 
    t.title.toLowerCase().includes(search.toLowerCase()) ||
    (t.subtitle && t.subtitle.toLowerCase().includes(search.toLowerCase()))
  );

  return (
    <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-xl flex items-center justify-center p-4">
      <div className="w-full max-w-2xl glass-panel p-6 md:p-8 relative max-h-[85vh] flex flex-col">
        
        {/* Header */}
        <div className="flex items-center justify-between border-b border-slate-800 pb-4 mb-4">
          <div className="flex items-center gap-2 text-amber-400 font-bold text-lg">
            <Bookmark className="w-5 h-5 fill-amber-400" />
            <h3>נושאים שמורים ({favorites.length})</h3>
          </div>
          <button
            onClick={onClose}
            className="p-2 rounded-xl bg-slate-900 border border-slate-800 hover:border-slate-700 text-slate-400 hover:text-white"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Search bar */}
        {favorites.length > 0 && (
          <div className="relative mb-4">
            <Search className="w-4 h-4 text-slate-400 absolute right-3.5 top-3" />
            <input
              type="text"
              placeholder="חפש במועדפים..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full bg-slate-950/80 border border-slate-800 rounded-xl pr-10 pl-4 py-2 text-xs md:text-sm text-slate-200 focus:outline-none focus:border-emerald-500"
            />
          </div>
        )}

        {/* List of Favorites */}
        <div className="flex-1 overflow-y-auto space-y-3 pr-1">
          {favorites.length === 0 ? (
            <div className="text-center py-12 text-slate-500">
              <Bookmark className="w-12 h-12 stroke-1 mx-auto mb-3 opacity-40" />
              <p className="text-sm font-medium">עדיין לא שמרת נושאים במועדפים.</p>
              <p className="text-xs text-slate-600 mt-1">לחץ על סמל הסימניה בכל נושא כדי לשמור אותו להמשך.</p>
            </div>
          ) : (
            filtered.map((topic) => (
              <div
                key={topic.id}
                className="p-4 rounded-2xl bg-slate-950/60 border border-slate-800/80 hover:border-emerald-500/30 transition-all flex items-start justify-between gap-4 group"
              >
                <div className="flex-1">
                  <h4 className="text-sm md:text-base font-bold text-slate-100 mb-1 group-hover:text-emerald-300">
                    {topic.title}
                  </h4>
                  {topic.subtitle && (
                    <p className="text-xs text-slate-400 line-clamp-1">{topic.subtitle}</p>
                  )}
                </div>

                <div className="flex items-center gap-2 shrink-0">
                  <button
                    onClick={() => {
                      soundManager.playClick();
                      onSelectTopic(topic);
                      onClose();
                    }}
                    className="p-2 rounded-xl bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 hover:bg-emerald-500/20 text-xs font-bold flex items-center gap-1"
                    title="בחר נושא זה"
                  >
                    <Play className="w-3.5 h-3.5 fill-emerald-400" />
                    <span>תרגל</span>
                  </button>

                  <button
                    onClick={() => {
                      soundManager.playClick();
                      onRemoveFavorite(topic.id);
                    }}
                    className="p-2 rounded-xl bg-slate-900 text-slate-500 hover:text-rose-400 hover:bg-rose-500/10"
                    title="הסר ממועדפים"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            ))
          )}
        </div>

      </div>
    </div>
  );
}
