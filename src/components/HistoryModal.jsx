import React from 'react';
import { History, X, Clock, Flame, Mic, Trash2, Award, Play } from 'lucide-react';
import { soundManager } from '../utils/audioSynth';

export function HistoryModal({
  history,
  streakCount,
  onClose,
  onClearHistory
}) {
  const totalSecondsSpoken = history.reduce((acc, curr) => acc + (curr.durationSpoken || 0), 0);
  const totalMinutes = Math.round(totalSecondsSpoken / 60);

  const formatDate = (isoStr) => {
    try {
      const d = new Date(isoStr);
      return d.toLocaleDateString('he-IL', {
        day: 'numeric',
        month: 'numeric',
        year: '2-digit',
        hour: '2-digit',
        minute: '2-digit'
      });
    } catch {
      return '';
    }
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-xl flex items-center justify-center p-4">
      <div className="w-full max-w-2xl glass-panel p-6 md:p-8 relative max-h-[85vh] flex flex-col">
        
        {/* Header */}
        <div className="flex items-center justify-between border-b border-slate-800 pb-4 mb-6">
          <div className="flex items-center gap-2 text-cyan-400 font-bold text-lg">
            <History className="w-5 h-5" />
            <h3>היסטוריית אימונים וסטטיסטיקה</h3>
          </div>
          <button
            onClick={onClose}
            className="p-2 rounded-xl bg-slate-900 border border-slate-800 hover:border-slate-700 text-slate-400 hover:text-white"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Stats Bar Cards */}
        <div className="grid grid-cols-3 gap-3 mb-6">
          <div className="p-3 md:p-4 rounded-2xl bg-slate-950/80 border border-slate-800 text-center">
            <Award className="w-5 h-5 text-emerald-400 mx-auto mb-1" />
            <span className="text-xl md:text-2xl font-black text-white block">{history.length}</span>
            <span className="text-[11px] text-slate-400 font-medium">אימונים הושלמו</span>
          </div>

          <div className="p-3 md:p-4 rounded-2xl bg-slate-950/80 border border-slate-800 text-center">
            <Clock className="w-5 h-5 text-cyan-400 mx-auto mb-1" />
            <span className="text-xl md:text-2xl font-black text-white block">{totalMinutes}</span>
            <span className="text-[11px] text-slate-400 font-medium">דקות דיבור כרצונך</span>
          </div>

          <div className="p-3 md:p-4 rounded-2xl bg-slate-950/80 border border-slate-800 text-center">
            <Flame className="w-5 h-5 text-amber-400 mx-auto mb-1" />
            <span className="text-xl md:text-2xl font-black text-white block">{streakCount}</span>
            <span className="text-[11px] text-slate-400 font-medium">ימי רצף פעילים</span>
          </div>
        </div>

        {/* Practice Sessions List */}
        <div className="flex-1 overflow-y-auto space-y-3 pr-1">
          {history.length === 0 ? (
            <div className="text-center py-12 text-slate-500">
              <History className="w-12 h-12 stroke-1 mx-auto mb-3 opacity-40" />
              <p className="text-sm font-medium">עדיין לא ביצעת אימונים באולפן.</p>
              <p className="text-xs text-slate-600 mt-1">בחר נושא, לחץ על "התחל אולפן תרגול" והתחל לפתח את הדיבור בשליפה שלך!</p>
            </div>
          ) : (
            history.map((session, idx) => (
              <div
                key={idx}
                className="p-4 rounded-2xl bg-slate-950/60 border border-slate-800/80 space-y-2"
              >
                <div className="flex items-center justify-between text-xs text-slate-400">
                  <span>{formatDate(session.date)}</span>
                  <span className="text-emerald-400 font-mono font-bold">
                    {Math.floor(session.durationSpoken / 60)} מ׳ {session.durationSpoken % 60} שנ׳ דיבור
                  </span>
                </div>
                <h4 className="text-sm font-bold text-slate-100">{session.topicTitle}</h4>

                {session.audioUrl && (
                  <div className="pt-2 flex items-center gap-2">
                    <Mic className="w-3.5 h-3.5 text-rose-400" />
                    <audio controls src={session.audioUrl} className="w-full h-8 rounded" />
                  </div>
                )}
              </div>
            ))
          )}
        </div>

        {/* Clear History Footer */}
        {history.length > 0 && (
          <div className="pt-4 mt-4 border-t border-slate-800 flex justify-end">
            <button
              onClick={() => {
                soundManager.playClick();
                onClearHistory();
              }}
              className="text-xs text-rose-400 hover:text-rose-300 flex items-center gap-1.5"
            >
              <Trash2 className="w-3.5 h-3.5" />
              <span>נקה היסטוריה</span>
            </button>
          </div>
        )}

      </div>
    </div>
  );
}
