
import React from 'react';
import { Shield, Lock, Cpu, Globe } from 'lucide-react';

const Header: React.FC = () => {
  return (
    <header className="py-8 px-6 border-b border-zinc-900 bg-black/50 backdrop-blur-md sticky top-0 z-50">
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="relative">
            <Shield className="text-green-500" size={32} strokeWidth={2.5} />
            <div className="absolute inset-0 bg-green-500/20 blur-xl animate-pulse"></div>
          </div>
          <div>
            <h1 className="text-xl font-black tracking-tighter text-white uppercase italic">
              Phish<span className="text-green-500">Shield</span> <span className="text-zinc-500">AI</span>
            </h1>
            <p className="text-[10px] text-zinc-500 font-mono tracking-widest uppercase mt-0.5">Next-Gen Cyber Defense v3.1</p>
          </div>
        </div>

        <nav className="hidden md:flex items-center gap-8 text-xs font-mono uppercase tracking-widest text-zinc-400">
          <a href="#" className="hover:text-green-500 transition-colors flex items-center gap-2">
            <Cpu size={14} /> Intelligence
          </a>
          <a href="#" className="hover:text-green-500 transition-colors flex items-center gap-2">
            <Globe size={14} /> Network
          </a>
          <a href="#" className="hover:text-green-500 transition-colors flex items-center gap-2">
            <Lock size={14} /> Encryption
          </a>
          <div className="h-4 w-[1px] bg-zinc-800"></div>
          <button className="px-4 py-2 border border-green-500/30 text-green-500 rounded hover:bg-green-500/10 transition-all font-bold">
            SECURE ACCESS
          </button>
        </nav>
      </div>
    </header>
  );
};

export default Header;
