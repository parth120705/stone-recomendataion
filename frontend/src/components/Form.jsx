import React, { useState } from 'react';

const ZODIAC_SIGNS = [
  'Aries', 'Taurus', 'Gemini', 'Cancer', 'Leo', 'Virgo',
  'Libra', 'Scorpio', 'Sagittarius', 'Capricorn', 'Aquarius', 'Pisces'
];

const GOALS = ['Career', 'Wealth', 'Health', 'Love', 'Peace'];

const PERSONALITY_TYPES = ['Creative', 'Calm', 'Ambitious', 'Spiritual'];

export default function Form({ onSubmit, isLoading }) {
  const [formData, setFormData] = useState({
    name: '',
    zodiacSign: '',
    goal: '',
    personality: ''
  });
  const [errors, setErrors] = useState({});

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: '' }));
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    // Simple Validation
    const newErrors = {};
    if (!formData.name.trim()) newErrors.name = 'Please enter your name';
    if (!formData.zodiacSign) newErrors.zodiacSign = 'Please select your Zodiac Sign';
    if (!formData.goal) newErrors.goal = 'Please select your current focus goal';
    if (!formData.personality) newErrors.personality = 'Please select your personality type';

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    onSubmit(formData);
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      {/* Name Input */}
      <div>
        <label htmlFor="name" className="block text-sm font-medium text-purple-200 mb-2">
          What is your name?
        </label>
        <input
          type="text"
          id="name"
          name="name"
          value={formData.name}
          onChange={handleChange}
          placeholder="Enter your name"
          className={`w-full px-4 py-3 bg-slate-900/60 border ${
            errors.name ? 'border-red-500 focus:border-red-500' : 'border-purple-500/30 focus:border-purple-500'
          } rounded-xl text-slate-100 placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-purple-500/20 transition-all`}
        />
        {errors.name && <p className="text-red-400 text-xs mt-1.5 ml-1">{errors.name}</p>}
      </div>

      {/* Grid for Selects */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* Zodiac Sign Select */}
        <div>
          <label htmlFor="zodiacSign" className="block text-sm font-medium text-purple-200 mb-2">
            Zodiac Sign
          </label>
          <div className="relative">
            <select
              id="zodiacSign"
              name="zodiacSign"
              value={formData.zodiacSign}
              onChange={handleChange}
              className={`w-full px-4 py-3 bg-slate-900/60 border ${
                errors.zodiacSign ? 'border-red-500 focus:border-red-500' : 'border-purple-500/30 focus:border-purple-500'
              } rounded-xl text-slate-100 focus:outline-none focus:ring-2 focus:ring-purple-500/20 transition-all appearance-none cursor-pointer`}
            >
              <option value="" disabled className="bg-slate-950 text-slate-400">Select sign</option>
              {ZODIAC_SIGNS.map((sign) => (
                <option key={sign} value={sign} className="bg-slate-950 text-slate-100">
                  {sign}
                </option>
              ))}
            </select>
            <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-4 text-purple-400">
              <svg className="fill-current h-4 w-4" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20">
                <path d="M9.293 12.95l.707.707L15.657 8l-1.414-1.414L10 10.828 5.757 6.586 4.343 8z" />
              </svg>
            </div>
          </div>
          {errors.zodiacSign && <p className="text-red-400 text-xs mt-1.5 ml-1">{errors.zodiacSign}</p>}
        </div>

        {/* Goal Select */}
        <div>
          <label htmlFor="goal" className="block text-sm font-medium text-purple-200 mb-2">
            Primary Goal
          </label>
          <div className="relative">
            <select
              id="goal"
              name="goal"
              value={formData.goal}
              onChange={handleChange}
              className={`w-full px-4 py-3 bg-slate-900/60 border ${
                errors.goal ? 'border-red-500 focus:border-red-500' : 'border-purple-500/30 focus:border-purple-500'
              } rounded-xl text-slate-100 focus:outline-none focus:ring-2 focus:ring-purple-500/20 transition-all appearance-none cursor-pointer`}
            >
              <option value="" disabled className="bg-slate-950 text-slate-400">Select goal</option>
              {GOALS.map((goal) => (
                <option key={goal} value={goal} className="bg-slate-950 text-slate-100">
                  {goal}
                </option>
              ))}
            </select>
            <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-4 text-purple-400">
              <svg className="fill-current h-4 w-4" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20">
                <path d="M9.293 12.95l.707.707L15.657 8l-1.414-1.414L10 10.828 5.757 6.586 4.343 8z" />
              </svg>
            </div>
          </div>
          {errors.goal && <p className="text-red-400 text-xs mt-1.5 ml-1">{errors.goal}</p>}
        </div>

        {/* Personality Select */}
        <div>
          <label htmlFor="personality" className="block text-sm font-medium text-purple-200 mb-2">
            Personality Type
          </label>
          <div className="relative">
            <select
              id="personality"
              name="personality"
              value={formData.personality}
              onChange={handleChange}
              className={`w-full px-4 py-3 bg-slate-900/60 border ${
                errors.personality ? 'border-red-500 focus:border-red-500' : 'border-purple-500/30 focus:border-purple-500'
              } rounded-xl text-slate-100 focus:outline-none focus:ring-2 focus:ring-purple-500/20 transition-all appearance-none cursor-pointer`}
            >
              <option value="" disabled className="bg-slate-950 text-slate-400">Select type</option>
              {PERSONALITY_TYPES.map((type) => (
                <option key={type} value={type} className="bg-slate-950 text-slate-100">
                  {type}
                </option>
              ))}
            </select>
            <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-4 text-purple-400">
              <svg className="fill-current h-4 w-4" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20">
                <path d="M9.293 12.95l.707.707L15.657 8l-1.414-1.414L10 10.828 5.757 6.586 4.343 8z" />
              </svg>
            </div>
          </div>
          {errors.personality && <p className="text-red-400 text-xs mt-1.5 ml-1">{errors.personality}</p>}
        </div>
      </div>

      {/* Submit Button */}
      <div className="pt-4 text-center">
        <button
          type="submit"
          disabled={isLoading}
          className="px-8 py-4 bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-500 hover:to-indigo-500 text-white font-semibold rounded-xl transition-all shadow-lg hover:shadow-purple-500/25 active:scale-98 disabled:opacity-50 disabled:pointer-events-none cursor-pointer"
        >
          {isLoading ? (
            <div className="flex items-center gap-2">
              <svg className="animate-spin h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
              </svg>
              Finding Gems...
            </div>
          ) : (
            'Reveal My Gemstones'
          )}
        </button>
      </div>
    </form>
  );
}
