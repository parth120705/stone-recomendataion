import React from 'react';

export default function GemCard({ gem, rank }) {
  const maxScore = 8;
  const matchPercentage = Math.round((gem.score / maxScore) * 100);

  // Helper to color rank badge
  const getRankBadgeColor = (r) => {
    if (r === 1) return 'from-amber-400 to-yellow-500 text-slate-950 font-bold';
    if (r === 2) return 'from-slate-300 to-slate-400 text-slate-950 font-bold';
    return 'from-amber-600 to-amber-700 text-white font-bold';
  };

  return (
    <div className="glass-morphism-interactive rounded-2xl overflow-hidden flex flex-col h-full group relative">
      {/* Top Rank Badge */}
      <span className={`absolute top-4 left-4 z-10 bg-gradient-to-r ${getRankBadgeColor(rank)} px-3.5 py-1 rounded-full text-xs shadow-md uppercase tracking-wider`}>
        #{rank} Match
      </span>

      {/* Gemstone Image Container */}
      <div className="relative h-56 overflow-hidden bg-slate-950/80">
        <img
          src={gem.image}
          alt={gem.name}
          className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-110"
          onError={(e) => {
            // fallback if image fails to load
            e.target.src = 'https://images.unsplash.com/photo-1599707367072-cd6ada2bc375?auto=format&fit=crop&q=80&w=600';
          }}
        />
        {/* Shadow overlay to fade the image bottom */}
        <div className="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-transparent to-transparent"></div>
      </div>

      {/* Gemstone Details */}
      <div className="p-6 flex flex-col flex-grow">
        {/* Name and Color Tag */}
        <div className="flex justify-between items-start gap-4 mb-3">
          <h3 className="text-2xl font-bold text-white group-hover:text-purple-300 transition-colors">
            {gem.name}
          </h3>
          <span className="bg-purple-900/40 text-purple-200 border border-purple-800/40 px-2.5 py-0.5 rounded-full text-xs font-medium">
            {gem.color}
          </span>
        </div>

        {/* Match Score Indicator */}
        <div className="mb-4">
          <div className="flex justify-between items-center text-xs text-purple-300/80 mb-1.5 font-medium">
            <span>Compatibility Score</span>
            <span className="text-purple-300">{gem.score}/{maxScore} ({matchPercentage}%)</span>
          </div>
          {/* Progress Bar */}
          <div className="w-full h-2 bg-slate-900 rounded-full overflow-hidden border border-purple-900/20">
            <div
              className="h-full bg-gradient-to-r from-purple-500 to-indigo-500 rounded-full transition-all duration-1000 ease-out"
              style={{ width: `${matchPercentage}%` }}
            ></div>
          </div>
        </div>

        {/* Benefits text */}
        <p className="text-slate-300 text-sm leading-relaxed mb-6 flex-grow">
          {gem.benefits}
        </p>

        {/* Matching Meta Info (Zodiac and Personality) */}
        <div className="border-t border-purple-500/10 pt-4 mt-auto space-y-2.5">
          <div className="flex items-center gap-2">
            <span className="text-xs text-slate-500 min-w-[56px] uppercase font-semibold tracking-wider">Zodiac:</span>
            <div className="flex flex-wrap gap-1">
              {gem.zodiacSigns.slice(0, 3).map((z) => (
                <span key={z} className="bg-slate-900/60 text-slate-300 px-2 py-0.5 rounded text-[11px] border border-slate-800">
                  {z}
                </span>
              ))}
              {gem.zodiacSigns.length > 3 && (
                <span className="text-[10px] text-slate-500 self-center">+{gem.zodiacSigns.length - 3} more</span>
              )}
            </div>
          </div>

          <div className="flex items-center gap-2">
            <span className="text-xs text-slate-500 min-w-[56px] uppercase font-semibold tracking-wider">Traits:</span>
            <div className="flex flex-wrap gap-1">
              {gem.personalityTraits.map((t) => (
                <span key={t} className="bg-slate-900/60 text-slate-300 px-2 py-0.5 rounded text-[11px] border border-slate-800">
                  {t}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
