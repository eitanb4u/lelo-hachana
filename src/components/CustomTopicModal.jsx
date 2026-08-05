import React, { useState } from 'react';
import { PlusCircle, X, Sparkles } from 'lucide-react';
import { CATEGORIES } from '../data/topics';
import { soundManager } from '../utils/audioSynth';

export function CustomTopicModal({
  onClose,
  onAddCustomTopic
}) {
  const [title, setTitle] = useState('');
  const [subtitle, setSubtitle] = useState('');
  const [category, setCategory] = useState('tech');
  const [difficulty, setDifficulty] = useState('medium');
  const [prepPoint, setPrepPoint] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!title.trim()) return;

    soundManager.playLandingChime();
    
    const newTopic = {
      id: `custom_${Date.now()}`,
      title: title.trim(),
      subtitle: subtitle.trim() || undefined,
      category,
      mode: 'off_the_cuff',
      difficulty,
      isCustom: true,
      prepGuide: prepPoint.trim() ? {
        point: prepPoint.trim(),
        reason: 'נימוק מותאם אישית שנוסף על ידי המשתמש.',
        example: 'דוגמה מעשית.',
        summary: 'סיכום ומסקנה.'
      } : undefined,
      keyQuestions: [
        'מה הטיעון החזק ביותר שתוכל להציג בנושא זה?',
        'איך היית מסביר את הרעיון למישהו ששומע עליו לראשונה?'
      ]
    };

    onAddCustomTopic(newTopic);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-xl flex items-center justify-center p-4">
      <div className="w-full max-w-xl glass-panel p-6 md:p-8 relative">
        
        {/* Header */}
        <div className="flex items-center justify-between border-b border-slate-800 pb-4 mb-6">
          <div className="flex items-center gap-2 text-emerald-400 font-bold text-lg">
            <PlusCircle className="w-5 h-5" />
            <h3>הוסף נושא מותאם אישית</h3>
          </div>
          <button
            onClick={onClose}
            className="p-2 rounded-xl bg-slate-900 border border-slate-800 hover:border-slate-700 text-slate-400 hover:text-white"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="text-xs font-bold text-slate-300 block mb-1.5">
              כותרת / נושא הנאום *
            </label>
            <input
              type="text"
              required
              placeholder="למשל: האם עלינו לאמץ שבוע עבודה של 4 ימים בלבד?"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              className="w-full bg-slate-950/80 border border-slate-800 rounded-xl px-4 py-2.5 text-sm text-slate-100 focus:outline-none focus:border-emerald-500"
            />
          </div>

          <div>
            <label className="text-xs font-bold text-slate-300 block mb-1.5">
              כותרת משנה / הקשר (רשות)
            </label>
            <input
              type="text"
              placeholder="למשל: השפעה על פרודוקטיביות מול בריאות הנפש של עובדים"
              value={subtitle}
              onChange={(e) => setSubtitle(e.target.value)}
              className="w-full bg-slate-950/80 border border-slate-800 rounded-xl px-4 py-2.5 text-sm text-slate-100 focus:outline-none focus:border-emerald-500"
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="text-xs font-bold text-slate-300 block mb-1.5">קטגוריה</label>
              <select
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                className="w-full bg-slate-950/80 border border-slate-800 rounded-xl px-3 py-2.5 text-xs text-slate-200 focus:outline-none focus:border-emerald-500"
              >
                {CATEGORIES.filter(c => c.id !== 'all').map(c => (
                  <option key={c.id} value={c.id}>{c.label}</option>
                ))}
              </select>
            </div>

            <div>
              <label className="text-xs font-bold text-slate-300 block mb-1.5">רמת קושי</label>
              <select
                value={difficulty}
                onChange={(e) => setDifficulty(e.target.value)}
                className="w-full bg-slate-950/80 border border-slate-800 rounded-xl px-3 py-2.5 text-xs text-slate-200 focus:outline-none focus:border-emerald-500"
              >
                <option value="easy">🟢 קל</option>
                <option value="medium">🟡 בינוני</option>
                <option value="hard">🔴 מתקדם</option>
              </select>
            </div>
          </div>

          <div>
            <label className="text-xs font-bold text-slate-300 block mb-1.5">
              טענה מרכזית (רמז לדיבור - רשות)
            </label>
            <textarea
              rows={2}
              placeholder="רשום בקצרה נקודת אחיזה לפתח ממנה את הנאום..."
              value={prepPoint}
              onChange={(e) => setPrepPoint(e.target.value)}
              className="w-full bg-slate-950/80 border border-slate-800 rounded-xl px-4 py-2 text-xs text-slate-100 focus:outline-none focus:border-emerald-500"
            />
          </div>

          <div className="pt-4 border-t border-slate-800 flex justify-end gap-3">
            <button
              type="button"
              onClick={onClose}
              className="btn-secondary py-2 px-4 text-xs"
            >
              ביטול
            </button>
            <button
              type="submit"
              className="btn-primary py-2 px-6 text-xs shadow-emerald-500/20"
            >
              <Sparkles className="w-4 h-4 text-slate-950" />
              <span>הוסף למאגר הנושאים</span>
            </button>
          </div>
        </form>

      </div>
    </div>
  );
}
