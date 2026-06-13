import React, { useState } from 'react';
import Home from './pages/Home';
import Result from './pages/Result';

export default function App() {
  const [page, setPage] = useState('home'); // 'home' | 'result'
  const [userProfile, setUserProfile] = useState({
    name: '',
    zodiacSign: '',
    goal: '',
    personality: ''
  });
  const [recommendations, setRecommendations] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');

  const handleFormSubmit = async (formData) => {
    setIsLoading(true);
    setError('');
    setUserProfile(formData);

    try {
      const response = await fetch('/api/recommend', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          zodiacSign: formData.zodiacSign,
          personality: formData.personality,
          goal: formData.goal
        })
      });

      if (!response.ok) {
        const errData = await response.json();
        throw new Error(errData.error || 'Failed to fetch recommendations.');
      }

      const data = await response.json();
      setRecommendations(data.recommendations);
      setPage('result');
    } catch (err) {
      console.error(err);
      setError(err.message || 'Could not connect to the recommendation server. Please make sure the backend is running.');
    } finally {
      setIsLoading(false);
    }
  };

  const handleReset = () => {
    setPage('home');
    setRecommendations([]);
    setUserProfile({
      name: '',
      zodiacSign: '',
      goal: '',
      personality: ''
    });
    setError('');
  };

  return (
    <div className="flex flex-col min-h-screen">
      {/* Top Banner Navigation */}
      <header className="w-full py-6 px-8 border-b border-purple-500/10 bg-slate-950/20 backdrop-blur-sm z-50">
        <div className="max-w-6xl mx-auto flex justify-between items-center">
          <div className="flex items-center gap-2.5 cursor-pointer" onClick={handleReset}>
            <span className="w-8 h-8 rounded-lg bg-gradient-to-tr from-purple-500 to-indigo-600 flex items-center justify-center font-bold text-white shadow-md shadow-purple-500/20">
              G
            </span>
            <span className="font-bold text-xl tracking-wide bg-gradient-to-r from-white to-purple-200 bg-clip-text text-transparent">
              GemWise
            </span>
          </div>

          <a
            href="https://github.com/parthmunjal/humarapandit"
            target="_blank"
            rel="noreferrer"
            className="text-xs font-medium text-slate-400 hover:text-purple-300 transition-colors border border-slate-800 hover:border-purple-500/30 px-3.5 py-1.5 rounded-lg bg-slate-900/50"
          >
            GitHub
          </a>
        </div>
      </header>

      {/* Main Content Area */}
      <main className="flex-grow flex items-center justify-center relative">
        {/* Error Alert Box */}
        {error && (
          <div className="fixed top-24 left-1/2 -translate-x-1/2 z-50 w-full max-w-md px-4">
            <div className="bg-red-950/80 backdrop-blur border border-red-500/40 text-red-200 px-4 py-3.5 rounded-xl shadow-2xl flex items-start gap-3">
              <svg className="w-5 h-5 text-red-400 shrink-0 mt-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
              </svg>
              <div className="text-sm flex-grow">
                <p className="font-semibold text-white">Application Error</p>
                <p className="mt-0.5 opacity-90">{error}</p>
              </div>
              <button onClick={() => setError('')} className="text-red-400 hover:text-red-200 transition-colors cursor-pointer">
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>
          </div>
        )}

        {page === 'home' ? (
          <Home onSubmit={handleFormSubmit} isLoading={isLoading} />
        ) : (
          <Result
            recommendations={recommendations}
            userProfile={userProfile}
            onReset={handleReset}
          />
        )}
      </main>

      {/* Footer */}
      <footer className="w-full py-8 border-t border-purple-500/5 bg-slate-950/40 text-center text-xs text-slate-500">
        <div className="max-w-6xl mx-auto px-4 flex flex-col sm:flex-row justify-between items-center gap-4">
          <p>© {new Date().getFullYear()} GemWise. All rights alignment.</p>
          <div className="flex gap-4">
            <span className="hover:text-purple-400 cursor-pointer">Privacy Policy</span>
            <span>•</span>
            <span className="hover:text-purple-400 cursor-pointer">Terms of Service</span>
          </div>
        </div>
      </footer>
    </div>
  );
}
