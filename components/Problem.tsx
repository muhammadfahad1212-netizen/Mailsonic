
import React from 'react';

const Problem: React.FC = () => {
  const problems = [
    {
      title: "Inbox Burn",
      desc: "Aggressive sending patterns from outdated tools flag your domains, destroying your reputation.",
      icon: "🔥"
    },
    {
      title: "Tool Sprawl",
      desc: "Juggling 5+ tools for data, sending, and verification is a nightmare.",
      icon: "🧩"
    },
    {
      title: "Poor Data Quality",
      desc: "Bounced emails lead to hard-blocked accounts. Databases are outdated by months.",
      icon: "📉"
    },
    {
      title: "Friction",
      desc: "Spending more time setting up sequences than actually booking meetings.",
      icon: "⚡"
    }
  ];

  return (
    <section className="py-24 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mb-16">
          <div className="inline-flex items-center gap-2 mb-6">
             <div className="w-1.5 h-6 bg-red-500 rounded-full"></div>
             <span className="text-xs font-bold text-gray-500 uppercase tracking-widest">The Problem</span>
          </div>
          <h2 className="text-4xl md:text-5xl font-extrabold mb-6 leading-tight text-gray-900">
            The current outbound stack <br /> is <span className="text-red-500">fundamentally broken.</span>
          </h2>
          <p className="text-gray-500 text-lg font-medium">Modern sales teams are held back by tool fragmentation and constant deliverability anxiety. We built MailSonic to solve the friction.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {problems.map((p, i) => (
            <div key={i} className="p-8 rounded-[2rem] bg-white border border-gray-100 hover:shadow-xl transition-all duration-300">
              <div className="w-12 h-12 rounded-2xl bg-red-50 flex items-center justify-center mb-6 text-2xl">
                {p.icon}
              </div>
              <h3 className="text-xl font-bold mb-3 text-gray-900">{p.title}</h3>
              <p className="text-gray-500 text-sm leading-relaxed font-medium">{p.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Problem;