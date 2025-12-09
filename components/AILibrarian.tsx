import React, { useState } from 'react';
import { Sparkles, Send, Loader2, Bot } from 'lucide-react';
import { getAIRecommendation } from '../services/geminiService';

export const AILibrarian: React.FC = () => {
  const [query, setQuery] = useState('');
  const [response, setResponse] = useState('');
  const [loading, setLoading] = useState(false);

  const handleAsk = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!query.trim()) return;

    setLoading(true);
    setResponse('');
    
    // Simulate thinking time for UX if API is too fast, but real wait depends on API
    const result = await getAIRecommendation(query);
    setResponse(result);
    setLoading(false);
  };

  return (
    <div className="w-full max-w-4xl mx-auto my-16 px-4">
      <div className="relative overflow-hidden bg-gradient-to-br from-indigo-900 via-purple-900 to-slate-900 rounded-2xl shadow-2xl p-8 md:p-12 text-center">
        {/* Background Decorations */}
        <div className="absolute top-0 left-0 w-64 h-64 bg-white opacity-5 rounded-full -translate-x-1/2 -translate-y-1/2 blur-3xl"></div>
        <div className="absolute bottom-0 right-0 w-64 h-64 bg-primary-500 opacity-10 rounded-full translate-x-1/2 translate-y-1/2 blur-3xl"></div>

        <div className="relative z-10">
          <div className="inline-flex items-center gap-2 bg-white/10 text-primary-100 px-4 py-1 rounded-full text-sm font-medium mb-6 backdrop-blur-sm border border-white/10">
            <Sparkles size={16} />
            Powered by Google Gemini
          </div>
          
          <h2 className="text-3xl md:text-4xl font-serif font-bold text-white mb-4">
            Bingung Mau Baca Apa?
          </h2>
          <p className="text-indigo-200 mb-8 max-w-2xl mx-auto text-lg">
            Tanya AI Librarian kami. Ceritakan suasana hati Anda, genre yang disukai, atau buku terakhir yang Anda baca.
          </p>

          <form onSubmit={handleAsk} className="relative max-w-xl mx-auto">
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Contoh: Saya lagi sedih, butuh novel yang bikin semangat..."
              className="w-full pl-6 pr-14 py-4 rounded-full bg-white/10 backdrop-blur-md border border-white/20 text-white placeholder-indigo-300 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:bg-white/20 transition-all shadow-lg"
            />
            <button 
              type="submit"
              disabled={loading || !query}
              className="absolute right-2 top-2 bottom-2 aspect-square bg-primary-500 hover:bg-primary-600 text-white rounded-full flex items-center justify-center transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {loading ? <Loader2 size={20} className="animate-spin" /> : <Send size={20} />}
            </button>
          </form>

          {response && (
            <div className="mt-8 bg-white/10 backdrop-blur-md rounded-xl p-6 border border-white/10 text-left animate-fade-in-up">
              <div className="flex items-start gap-4">
                <div className="bg-indigo-500/20 p-2 rounded-lg text-indigo-300">
                  <Bot size={24} />
                </div>
                <div>
                  <h4 className="text-white font-semibold mb-1">Rekomendasi Pustakawan:</h4>
                  <p className="text-indigo-100 leading-relaxed">
                    {response}
                  </p>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};