
import React, { useState } from 'react';
import Header from './components/Header';
import Scanner from './components/Scanner';
import ResultDisplay from './components/ResultDisplay';
import Education from './components/Education';
import { AnalysisResult } from './types';
import { Terminal } from 'lucide-react';

const App: React.FC = () => {
  const [analysisResult, setAnalysisResult] = useState<AnalysisResult | null>(null);
  const [loading, setLoading] = useState(false);

  return (
    <div className="min-h-screen relative overflow-hidden flex flex-col">
      {/* Background elements */}
      <div className="fixed inset-0 pointer-events-none z-0">
        <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(circle_at_50%_50%,rgba(16,185,129,0.05),transparent_50%)]"></div>
        <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-blue-500/5 blur-[120px] rounded-full"></div>
        <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-green-500/5 blur-[120px] rounded-full"></div>
      </div>

      <Header />

      <main className="flex-grow relative z-10">
        {/* Hero Section */}
        <section className="pt-20 pb-12 px-6 text-center">
          <div className="inline-flex items-center gap-2 px-3 py-1 bg-green-500/10 border border-green-500/20 rounded-full text-green-500 text-[10px] font-mono tracking-widest uppercase mb-8">
            <span className="w-1 h-1 rounded-full bg-green-500 animate-pulse"></span>
            System Active: Heuristic Analysis Enabled
          </div>
          <h2 className="text-5xl md:text-7xl font-black tracking-tighter mb-6 uppercase">
            Detect <span className="text-green-500">Threats</span> <br /> 
            Before They Hit.
          </h2>
          <p className="text-zinc-500 max-w-2xl mx-auto text-lg">
            Harness the power of Gemini AI to deconstruct malicious links and deceptive emails in milliseconds. 
            PhishShield provides instant risk scores and technical analysis to keep you safe.
          </p>
        </section>

        <div className="relative">
          {loading && <div className="scan-line z-20"></div>}
          <Scanner onResult={setAnalysisResult} setLoading={setLoading} />
        </div>

        {analysisResult && (
          <ResultDisplay result={analysisResult} />
        )}

        <Education />
      </main>

      <footer className="py-12 border-t border-zinc-900 bg-black z-10">
        <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-8">
          <div className="flex items-center gap-4">
            <div className="p-3 rounded-lg bg-zinc-900 border border-zinc-800">
              <Terminal size={24} className="text-green-500" />
            </div>
            <div>
              <p className="font-bold text-sm">PhishShield AI Labs</p>
              <p className="text-xs text-zinc-500 font-mono italic">Built for a more secure web.</p>
            </div>
          </div>
          
          <div className="text-xs text-zinc-600 font-mono flex gap-8">
            <a href="#" className="hover:text-green-500 transition-colors">PRIVACY POLICY</a>
            <a href="#" className="hover:text-green-500 transition-colors">SECURITY AUDITS</a>
            <a href="#" className="hover:text-green-500 transition-colors">OPEN-SOURCE</a>
          </div>

          <p className="text-[10px] text-zinc-700 font-mono">
            &copy; {new Date().getFullYear()} PHISHSHIELD. PROTECTING 4M+ USERS.
          </p>
        </div>
      </footer>
    </div>
  );
};

export default App;
