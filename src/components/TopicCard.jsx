import React, { useState } from 'react';
import { 
  Bookmark, 
  BookmarkCheck, 
  Copy, 
  Check, 
  HelpCircle, 
  Play, 
  Lightbulb, 
  Layers, 
  Swords, 
  Search,
  Sparkles,
  ChevronDown,
  ChevronUp
} from 'lucide-react';
import { soundManager } from '../utils/audioSynth';

export function TopicCard({
  topic,
  isFavorite,
  onToggleFavorite,
  onStartPractice
}) {
  const [copied, setCopied] = useState(false);
  const [showPrep, setShowPrep] = useState(false);
  const [showQuestions, setShowQuestions] = useState(true);

  if (!topic) return null;

  const handleCopy = () => {
    soundManager.playClick();
    navigator.clipboard.writeText(topic.title);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const getDifficultyBadge = (difficulty) => {
    switch (difficulty) {
      case 'easy':
        return <span className="px-2.5 py-0.5 rounded-full text-xs font-bold bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">🟢 קל</span>;
      case 'medium':
        return <span className="px-2.5 py-0.5 rounded-full text-xs font-bold bg-amber-500/10 text-amber-400 border border-amber-500/20">🟡 בינוני</span>;
      case 'hard':
        return <span className="px-2.5 py-0.5 rounded-full text-xs font-bold bg-rose-500/10 text-rose-400 border border-rose-500/20">🔴 מתקדם</span>;
      default:
        return null;
    }
  };

  return (
    <div className="w-full max-w-4xl mx-auto my-6">
      <div className="glass-panel p-6 md:p-10 relative shimmer-effect">
        
        {/* Top Meta Bar */}
        <div className="flex items-center justify-between gap-4 mb-6">
          <div className="flex items-center gap-2">
            {getDifficultyBadge(topic.difficulty)}
            <span className="px-3 py-1 rounded-full text-xs font-semibold bg-slate-800 text-slate-300 border border-slate-700/60">
              {topic.category === 'tech' && '🚀 טכנולוגיה ועתיד'}
              {topic.category === 'philosophy' && '🎭 פילוסופיה ואתיקה'}
              {topic.category === 'career' && '💼 קריירה ומנהיגות'}
              {topic.category === 'science' && '🌿 סביבה ומדע'}
              {topic.category === 'culture' && '🎨 תרבות וחברה'}
              {topic.category === 'psychology' && '🧠 פסיכולוגיה והתפתחות'}
              {topic.category === 'dilemma' && '⚡ דילמות ודיבייט'}
            </span>
          </div>

          {/* Action Icons */}
          <div className="flex items-center gap-2">
            {/* Copy Button */}
            <button
              onClick={handleCopy}
              className="p-2 rounded-xl bg-slate-900/60 border border-slate-800 hover:border-slate-700 text-slate-400 hover:text-white transition-all"
              title="העתק נושא"
            >
              {copied ? <Check className="w-4 h-4 text-emerald-400" /> : <Copy className="w-4 h-4" />}
            </button>

            {/* Favorite Button */}
            <button
              onClick={() => {
                soundManager.playClick();
                onToggleFavorite(topic);
              }}
              className={`p-2 rounded-xl border transition-all ${
                isFavorite
                  ? 'bg-amber-500/10 border-amber-500/40 text-amber-400'
                  : 'bg-slate-900/60 border-slate-800 text-slate-400 hover:text-white'
              }`}
              title={isFavorite ? 'הסר ממועדפים' : 'שמור במועדפים'}
            >
              {isFavorite ? <BookmarkCheck className="w-4 h-4 fill-amber-400" /> : <Bookmark className="w-4 h-4" />}
            </button>
          </div>
        </div>

        {/* Main Prompt Title */}
        <h2 className="text-2xl md:text-4xl font-black leading-tight text-white tracking-tight mb-4 text-right">
          {topic.title}
        </h2>

        {/* Subtitle / Tagline */}
        {topic.subtitle && (
          <p className="text-sm md:text-lg text-slate-300 font-medium mb-8 leading-relaxed text-right border-r-2 border-emerald-500 pr-3">
            {topic.subtitle}
          </p>
        )}

        {/* Debate Pros and Cons if available */}
        {topic.prosAndCons && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-8">
            <div className="p-4 rounded-2xl bg-emerald-500/5 border border-emerald-500/20">
              <div className="flex items-center gap-2 text-emerald-400 font-bold text-sm mb-2">
                <Swords className="w-4 h-4" />
                <span>טיעוני בעד (Pros)</span>
              </div>
              <ul className="text-xs md:text-sm text-slate-300 space-y-1.5 list-disc list-inside">
                {topic.prosAndCons.pros.map((item, idx) => (
                  <li key={idx}>{item}</li>
                ))}
              </ul>
            </div>

            <div className="p-4 rounded-2xl bg-rose-500/5 border border-rose-500/20">
              <div className="flex items-center gap-2 text-rose-400 font-bold text-sm mb-2">
                <Swords className="w-4 h-4" />
                <span>טיעוני נגד (Cons)</span>
              </div>
              <ul className="text-xs md:text-sm text-slate-300 space-y-1.5 list-disc list-inside">
                {topic.prosAndCons.cons.map((item, idx) => (
                  <li key={idx}>{item}</li>
                ))}
              </ul>
            </div>
          </div>
        )}

        {/* Deep Research Pointers if available */}
        {topic.researchPointers && (
          <div className="p-4 rounded-2xl bg-blue-500/5 border border-blue-500/20 mb-8">
            <div className="flex items-center gap-2 text-blue-400 font-bold text-sm mb-2">
              <Search className="w-4 h-4" />
              <span>כיווני מחקר מומלצים</span>
            </div>
            <ul className="text-xs md:text-sm text-slate-300 space-y-1.5 list-disc list-inside">
              {topic.researchPointers.map((pointer, idx) => (
                <li key={idx}>{pointer}</li>
              ))}
            </ul>
          </div>
        )}

        {/* Toggleable Sections */}
        <div className="space-y-3 mb-8">
          
          {/* Key Questions Toggle */}
          {topic.keyQuestions && topic.keyQuestions.length > 0 && (
            <div className="rounded-2xl bg-slate-900/60 border border-slate-800 overflow-hidden">
              <button
                onClick={() => {
                  soundManager.playClick();
                  setShowQuestions(!showQuestions);
                }}
                className="w-full p-4 flex items-center justify-between text-right text-xs md:text-sm font-bold text-slate-300 hover:text-white transition-all"
              >
                <div className="flex items-center gap-2">
                  <HelpCircle className="w-4 h-4 text-emerald-400" />
                  <span>שאלות מעוררות מחשבה (Key Questions)</span>
                </div>
                {showQuestions ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
              </button>

              {showQuestions && (
                <div className="p-4 pt-0 border-t border-slate-800/60">
                  <ul className="space-y-2 text-xs md:text-sm text-slate-300">
                    {topic.keyQuestions.map((q, idx) => (
                      <li key={idx} className="flex items-start gap-2">
                        <span className="text-emerald-400 font-bold">.</span>
                        <span>{q}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          )}

          {/* PREP Structure Framework Toggle */}
          {topic.prepGuide && (
            <div className="rounded-2xl bg-slate-900/60 border border-slate-800 overflow-hidden">
              <button
                onClick={() => {
                  soundManager.playClick();
                  setShowPrep(!showPrep);
                }}
                className="w-full p-4 flex items-center justify-between text-right text-xs md:text-sm font-bold text-slate-300 hover:text-white transition-all"
              >
                <div className="flex items-center gap-2">
                  <Layers className="w-4 h-4 text-cyan-400" />
                  <span>עזר מבנה נאום — שיטת PREP (Point, Reason, Example, Point)</span>
                </div>
                {showPrep ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
              </button>

              {showPrep && (
                <div className="p-4 pt-0 border-t border-slate-800/60 grid grid-cols-1 md:grid-cols-2 gap-3 mt-3">
                  <div className="p-3 rounded-xl bg-slate-950/60 border border-slate-800">
                    <span className="text-xs font-bold text-emerald-400 block mb-1">P - Point (טענה מרכזית):</span>
                    <p className="text-xs text-slate-300">{topic.prepGuide.point}</p>
                  </div>
                  <div className="p-3 rounded-xl bg-slate-950/60 border border-slate-800">
                    <span className="text-xs font-bold text-cyan-400 block mb-1">R - Reason (נימוק והסבר):</span>
                    <p className="text-xs text-slate-300">{topic.prepGuide.reason}</p>
                  </div>
                  <div className="p-3 rounded-xl bg-slate-950/60 border border-slate-800">
                    <span className="text-xs font-bold text-amber-400 block mb-1">E - Example (דוגמה מעשית):</span>
                    <p className="text-xs text-slate-300">{topic.prepGuide.example}</p>
                  </div>
                  <div className="p-3 rounded-xl bg-slate-950/60 border border-slate-800">
                    <span className="text-xs font-bold text-pink-400 block mb-1">P - Point (סיכום ומסקנה):</span>
                    <p className="text-xs text-slate-300">{topic.prepGuide.summary}</p>
                  </div>
                </div>
              )}
            </div>
          )}

        </div>

        {/* Main Launch Practice Studio Button */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-4 border-t border-slate-800">
          <div className="flex items-center gap-2 text-xs text-slate-400">
            <Sparkles className="w-4 h-4 text-emerald-400" />
            <span>מוכן לדבר? הפעל טיימר והקלטה באולפן התרגול</span>
          </div>

          <button
            onClick={() => {
              soundManager.playClick();
              onStartPractice(topic);
            }}
            className="w-full sm:w-auto btn-primary py-3 px-8 text-base shadow-emerald-500/30"
          >
            <Play className="w-5 h-5 fill-slate-950" />
            <span>התחל אולפן תרגול (טיימר + מיקרופון)</span>
          </button>
        </div>

      </div>
    </div>
  );
}
