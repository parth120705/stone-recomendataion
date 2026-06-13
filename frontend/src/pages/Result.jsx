import React from 'react';
import GemCard from '../components/GemCard';

export default function Result({ recommendations, userProfile, onReset }) {
  const { name, zodiacSign, goal, personality } = userProfile;

  return (
    <div className="max-w-6xl mx-auto px-4 py-12 md:py-20">
      {/* Result Header */}
      <div className="text-center mb-12 md:mb-16">
        <span className="text-xs font-semibold text-purple-400 bg-purple-950/60 border border-purple-800/40 px-3.5 py-1.5 rounded-full uppercase tracking-widest mb-4 inline-block">
          Your Personal Discovery
        </span>
        <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight mb-4 text-white">
          Destined Gems for <span className="bg-gradient-to-r from-purple-400 via-fuchsia-300 to-indigo-400 bg-clip-text text-transparent">{name}</span>
        </h1>
        <p className="text-base md:text-lg text-purple-200/60 max-w-2xl mx-auto">
          Based on your zodiac sign <span className="text-purple-300 font-semibold">{zodiacSign}</span>,
          your pursuit of <span className="text-purple-300 font-semibold">{goal}</span>,
          and your <span className="text-purple-300 font-semibold">{personality}</span> personality,
          these top three gemstones align best with your vibrations:
        </p>
      </div>

      {/* Cards Grid */}
      {recommendations && recommendations.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12 md:mb-16">
          {recommendations.map((gem, index) => (
            <GemCard key={gem.name} gem={gem} rank={index + 1} />
          ))}
        </div>
      ) : (
        <div className="text-center py-12 glass-morphism rounded-2xl border border-purple-500/20 max-w-lg mx-auto mb-12">
          <p className="text-slate-400 mb-4">No matching gemstones found.</p>
          <button
            onClick={onReset}
            className="px-6 py-2.5 bg-purple-600 hover:bg-purple-500 text-white rounded-lg transition-colors cursor-pointer"
          >
            Go Back
          </button>
        </div>
      )}

      {/* Profile summary & reset button */}
      <div className="flex flex-col items-center gap-6 border-t border-purple-500/10 pt-10">
        <div className="flex flex-wrap justify-center gap-4 md:gap-6 text-sm text-slate-400 bg-slate-950/40 border border-purple-950/40 px-6 py-3 rounded-full">
          <div>Zodiac: <span className="text-slate-200 font-medium">{zodiacSign}</span></div>
          <div className="w-1.5 h-1.5 bg-purple-500/30 rounded-full self-center hidden md:block"></div>
          <div>Goal: <span className="text-slate-200 font-medium">{goal}</span></div>
          <div className="w-1.5 h-1.5 bg-purple-500/30 rounded-full self-center hidden md:block"></div>
          <div>Personality: <span className="text-slate-200 font-medium">{personality}</span></div>
        </div>

        <button
          onClick={onReset}
          className="flex items-center gap-2 px-8 py-3.5 bg-slate-900 border border-purple-500/30 hover:border-purple-500/60 hover:bg-slate-800 text-purple-200 hover:text-white rounded-xl transition-all shadow-md cursor-pointer"
        >
          <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
          </svg>
          Check Another Alignment
        </button>
      </div>
    </div>
  );
}
