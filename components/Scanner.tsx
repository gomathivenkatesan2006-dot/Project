
import React, { useState } from 'react';
import { Search, Mail, ShieldCheck, AlertTriangle, Loader2 } from 'lucide-react';
import { ScannerType, AnalysisResult } from '../types';
import { analyzePhishingContent } from '../services/geminiService';

interface ScannerProps {
  onResult: (result: AnalysisResult | null) => void;
  setLoading: (loading: boolean) => void;
}

const Scanner: React.FC<ScannerProps> = ({ onResult, setLoading }) => {
  const [type, setType] = useState<ScannerType>('url');
  const [input, setInput] = useState('');
  const [isProcessing, setIsProcessing] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleScan = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim()) return;

    setError(null);
    setIsProcessing(true);
    setLoading(true);
    onResult(null);

    try {
      const result = await analyzePhishingContent(type, input);
      onResult(result);
    } catch (err: any) {
      setError(err.message || "An unexpected error occurred during analysis.");
    } finally {
      setIsProcessing(false);
      setLoading(false);
    }
  };

  return (
    <div className="w-full max-w-4xl mx-auto mt-12 px-4">
      <div className="bg-zinc-900/50 border border-zinc-800 rounded-2xl overflow-hidden backdrop-blur-sm shadow-2xl">
        <div className="flex border-b border-zinc-800">
          <button
            onClick={() => { setType('url'); setInput(''); onResult(null); }}
            className={`flex-1 py-4 flex items-center justify-center gap-2 font-medium transition-colors ${type === 'url' ? 'bg-zinc-800 text-green-500' : 'text-zinc-500 hover:text-zinc-300'}`}
          >
            <Search size={18} />
            URL Scanner
          </button>
          <button
            onClick={() => { setType('email'); setInput(''); onResult(null); }}
            className={`flex-1 py-4 flex items-center justify-center gap-2 font-medium transition-colors ${type === 'email' ? 'bg-zinc-800 text-blue-500' : 'text-zinc-500 hover:text-zinc-300'}`}
          >
            <Mail size={18} />
            Email Inspector
          </button>
        </div>

        <form onSubmit={handleScan} className="p-8">
          <div className="relative group">
            {type === 'url' ? (
              <div className="relative">
                <input
                  type="url"
                  placeholder="https://example-secure-login.com/auth"
                  className="w-full bg-zinc-950 border border-zinc-800 rounded-xl py-4 px-6 pr-32 focus:ring-2 focus:ring-green-500/50 focus:border-green-500 outline-none transition-all font-mono text-sm group-hover:border-zinc-700"
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  disabled={isProcessing}
                />
                <button
                  type="submit"
                  disabled={isProcessing || !input.trim()}
                  className="absolute right-2 top-2 bottom-2 px-6 bg-green-600 hover:bg-green-500 disabled:bg-zinc-800 disabled:text-zinc-500 rounded-lg text-white font-bold transition-all flex items-center gap-2 shadow-lg"
                >
                  {isProcessing ? <Loader2 className="animate-spin" size={18} /> : <ShieldCheck size={18} />}
                  SCAN
                </button>
              </div>
            ) : (
              <div className="space-y-4">
                <textarea
                  placeholder="Paste the suspicious email content here..."
                  className="w-full bg-zinc-950 border border-zinc-800 rounded-xl py-4 px-6 focus:ring-2 focus:ring-blue-500/50 focus:border-blue-500 outline-none transition-all min-h-[200px] resize-none group-hover:border-zinc-700"
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  disabled={isProcessing}
                />
                <button
                  type="submit"
                  disabled={isProcessing || !input.trim()}
                  className="w-full py-4 bg-blue-600 hover:bg-blue-500 disabled:bg-zinc-800 disabled:text-zinc-500 rounded-xl text-white font-bold transition-all flex items-center justify-center gap-2 shadow-lg"
                >
                  {isProcessing ? <Loader2 className="animate-spin" size={18} /> : <ShieldCheck size={18} />}
                  ANALYZE THREAT
                </button>
              </div>
            )}
          </div>

          {error && (
            <div className="mt-4 p-4 bg-red-900/20 border border-red-500/30 rounded-lg flex items-center gap-3 text-red-400">
              <AlertTriangle size={20} />
              <p className="text-sm font-medium">{error}</p>
            </div>
          )}
        </form>
      </div>

      <div className="mt-6 flex flex-wrap gap-4 justify-center text-xs text-zinc-500 font-mono">
        <div className="flex items-center gap-2"><span className="w-2 h-2 rounded-full bg-green-500"></span> Real-time AI Analysis</div>
        <div className="flex items-center gap-2"><span className="w-2 h-2 rounded-full bg-blue-500"></span> Deep Link Extraction</div>
        <div className="flex items-center gap-2"><span className="w-2 h-2 rounded-full bg-purple-500"></span> Behavioral Heuristics</div>
      </div>
    </div>
  );
};

export default Scanner;
