
import React from 'react';
import { AnalysisResult, ThreatLevel } from '../types';
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip } from 'recharts';
import { ShieldCheck, ShieldAlert, ChevronRight, CheckCircle2, AlertCircle, Info } from 'lucide-react';

interface ResultDisplayProps {
  result: AnalysisResult;
}

const ResultDisplay: React.FC<ResultDisplayProps> = ({ result }) => {
  const chartData = [
    { name: 'Risk', value: result.confidenceScore },
    { name: 'Safe', value: 100 - result.confidenceScore },
  ];

  const getThreatColor = (level: ThreatLevel) => {
    switch (level) {
      case ThreatLevel.CRITICAL: return 'text-red-500';
      case ThreatLevel.HIGH: return 'text-orange-500';
      case ThreatLevel.MEDIUM: return 'text-yellow-500';
      case ThreatLevel.LOW: return 'text-green-500';
      default: return 'text-zinc-400';
    }
  };

  const getBgColor = (level: ThreatLevel) => {
    switch (level) {
      case ThreatLevel.CRITICAL: return 'bg-red-500/10 border-red-500/20';
      case ThreatLevel.HIGH: return 'bg-orange-500/10 border-orange-500/20';
      case ThreatLevel.MEDIUM: return 'bg-yellow-500/10 border-yellow-500/20';
      case ThreatLevel.LOW: return 'bg-green-500/10 border-green-500/20';
      default: return 'bg-zinc-800/10 border-zinc-800';
    }
  };

  return (
    <div className="w-full max-w-4xl mx-auto mt-12 animate-in fade-in slide-in-from-bottom-4 duration-500 px-4 mb-20">
      <div className={`border rounded-2xl overflow-hidden backdrop-blur-sm ${getBgColor(result.threatLevel)}`}>
        <div className="p-8 grid md:grid-cols-2 gap-12">
          {/* Left: Summary and Score */}
          <div className="space-y-6">
            <div className="flex items-center gap-3">
              {result.isPhishing ? (
                <ShieldAlert className="text-red-500" size={32} />
              ) : (
                <ShieldCheck className="text-green-500" size={32} />
              )}
              <div>
                <h2 className="text-2xl font-bold tracking-tight">
                  {result.isPhishing ? 'Malicious Activity Detected' : 'Content Appears Safe'}
                </h2>
                <p className={`font-mono text-sm font-bold uppercase ${getThreatColor(result.threatLevel)}`}>
                  Threat Level: {result.threatLevel}
                </p>
              </div>
            </div>

            <p className="text-zinc-300 leading-relaxed">
              {result.summary}
            </p>

            <div className="grid grid-cols-2 gap-4 pt-4">
              <div className="bg-zinc-950/50 p-4 rounded-xl border border-zinc-800">
                <span className="text-xs text-zinc-500 block mb-1 font-mono">CONFIDENCE</span>
                <span className="text-2xl font-bold">{result.confidenceScore}%</span>
              </div>
              <div className="bg-zinc-950/50 p-4 rounded-xl border border-zinc-800">
                <span className="text-xs text-zinc-500 block mb-1 font-mono">STATUS</span>
                <span className={`text-2xl font-bold ${result.isPhishing ? 'text-red-500' : 'text-green-500'}`}>
                  {result.isPhishing ? 'BLOCKED' : 'VERIFIED'}
                </span>
              </div>
            </div>
          </div>

          {/* Right: Risk Meter */}
          <div className="relative flex items-center justify-center min-h-[250px]">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={chartData}
                  cx="50%"
                  cy="50%"
                  innerRadius={70}
                  outerRadius={100}
                  startAngle={180}
                  endAngle={0}
                  paddingAngle={5}
                  dataKey="value"
                >
                  <Cell fill={result.isPhishing ? '#ef4444' : '#22c55e'} />
                  <Cell fill="#18181b" />
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
            <div className="absolute inset-0 flex flex-col items-center justify-center pt-8">
              <span className="text-4xl font-black">{result.confidenceScore}%</span>
              <span className="text-[10px] text-zinc-500 font-mono">RISK PROBABILITY</span>
            </div>
          </div>
        </div>

        {/* Indicators Section */}
        <div className="border-t border-zinc-800 bg-black/40 p-8">
          <h3 className="text-lg font-bold mb-6 flex items-center gap-2">
            <Info size={20} className="text-blue-500" />
            Threat Indicators
          </h3>
          <div className="space-y-4">
            {result.indicators.map((indicator, idx) => (
              <div key={idx} className="flex gap-4 items-start p-4 bg-zinc-900/50 rounded-xl border border-zinc-800 hover:border-zinc-700 transition-colors">
                <div className={`mt-1 p-1 rounded ${
                  indicator.severity === 'high' ? 'bg-red-500/20 text-red-500' :
                  indicator.severity === 'medium' ? 'bg-orange-500/20 text-orange-500' :
                  'bg-green-500/20 text-green-500'
                }`}>
                  <AlertCircle size={16} />
                </div>
                <div>
                  <h4 className="font-bold text-sm uppercase font-mono">{indicator.type}</h4>
                  <p className="text-zinc-400 text-sm mt-1">{indicator.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Recommendations */}
        <div className="p-8 bg-zinc-900/20">
          <h3 className="text-lg font-bold mb-6 flex items-center gap-2">
            <CheckCircle2 size={20} className="text-green-500" />
            Recommended Actions
          </h3>
          <ul className="grid md:grid-cols-2 gap-4">
            {result.recommendations.map((rec, idx) => (
              <li key={idx} className="flex gap-3 text-sm text-zinc-300">
                <ChevronRight size={16} className="text-green-500 flex-shrink-0 mt-0.5" />
                {rec}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
};

export default ResultDisplay;
