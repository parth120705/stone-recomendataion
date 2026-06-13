import React from 'react';
import Form from '../components/Form';

export default function Home({ onSubmit, isLoading }) {
  return (
    <div className="max-w-4xl mx-auto px-4 py-12 md:py-20 flex flex-col items-center">
      {/* GemWise Logo / Branding Header */}
      <div className="text-center mb-12">
        <div className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-gradient-to-tr from-purple-600/30 to-indigo-600/30 border border-purple-500/30 mb-6 relative group">
          {/* Glowing background */}
          <div className="absolute inset-0 rounded-full bg-purple-500/20 blur-xl opacity-75 group-hover:opacity-100 transition-opacity"></div>
          {/* Crystal Icon */}
          <svg className="w-10 h-10 text-purple-400 group-hover:scale-110 transition-transform duration-300 relative z-10" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" />
          </svg>
        </div>

        <h1 className="text-5xl md:text-6xl font-extrabold tracking-tight mb-4">
          <span className="bg-gradient-to-r from-purple-400 via-fuchsia-300 to-indigo-400 bg-clip-text text-transparent">
            GemWise
          </span>
        </h1>
        <p className="text-lg md:text-xl text-purple-200/70 max-w-2xl mx-auto leading-relaxed">
          Unlock cosmic alignment. Answer a few questions about your zodiac, goals, and personality to discover the gemstones that match your energy.
        </p>
      </div>

      {/* Form Card Container */}
      <div className="w-full glass-morphism rounded-3xl p-6 md:p-10 shadow-2xl relative overflow-hidden border border-purple-500/15">
        {/* Subtle decorative background lights */}
        <div className="absolute top-0 right-0 w-64 h-64 bg-purple-600/10 rounded-full blur-3xl pointer-events-none"></div>
        <div className="absolute bottom-0 left-0 w-64 h-64 bg-indigo-600/10 rounded-full blur-3xl pointer-events-none"></div>

        <div className="relative z-10">
          <div className="mb-8 border-b border-purple-500/10 pb-6">
            <h2 className="text-2xl font-bold text-white mb-2">Gemstone Matcher</h2>
            <p className="text-sm text-slate-400">Fill in your information to receive a personalized recommendation report.</p>
          </div>
          <Form onSubmit={onSubmit} isLoading={isLoading} />
        </div>
      </div>
    </div>
  );
}
