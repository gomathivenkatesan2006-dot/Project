
import React from 'react';
import { Fingerprint, Eye, Zap, ShieldAlert } from 'lucide-react';

const Education: React.FC = () => {
  const tips = [
    {
      icon: <Eye className="text-purple-500" />,
      title: "Visual Deception",
      description: "Phishers use 'look-alike' domains (google.co vs gooogle.com) and hidden characters to trick your eyes."
    },
    {
      icon: <Zap className="text-yellow-500" />,
      title: "False Urgency",
      description: "Threats like 'Account suspended' or 'Immediate action required' are classic psychological manipulation tactics."
    },
    {
      icon: <Fingerprint className="text-blue-500" />,
      title: "Unusual Senders",
      description: "Always check the 'From' header. Legitimate companies rarely use free email providers (Gmail, Outlook) for official alerts."
    },
    {
      icon: <ShieldAlert className="text-red-500" />,
      title: "Link Masking",
      description: "The text of a link might say one thing, but the destination (hover to check) leads somewhere else entirely."
    }
  ];

  return (
    <section className="py-20 max-w-7xl mx-auto px-6">
      <div className="text-center mb-16">
        <h2 className="text-3xl font-black mb-4 uppercase tracking-tighter">Stay Informed</h2>
        <div className="h-1 w-20 bg-green-500 mx-auto rounded-full mb-6"></div>
        <p className="text-zinc-500 max-w-2xl mx-auto">Learn how modern phishing attacks operate to build a stronger mental firewall against social engineering.</p>
      </div>

      <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
        {tips.map((tip, idx) => (
          <div key={idx} className="p-8 rounded-2xl bg-zinc-900/30 border border-zinc-800 hover:border-green-500/30 transition-all group">
            <div className="w-12 h-12 rounded-xl bg-zinc-950 flex items-center justify-center mb-6 border border-zinc-800 group-hover:scale-110 transition-transform">
              {tip.icon}
            </div>
            <h3 className="text-lg font-bold mb-3">{tip.title}</h3>
            <p className="text-sm text-zinc-400 leading-relaxed">{tip.description}</p>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Education;
