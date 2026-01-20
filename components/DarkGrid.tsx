
import React from 'react';

const DarkGrid: React.FC = () => {
  const features = [
    { title: "Inbox Rotation", desc: "Scale volume without risking your domain health.", icon: "🔄" },
    { title: "Deliverability Warmup", desc: "Automated peer-to-peer sending for reputation.", icon: "🔥" },
    { title: "Reputation Alerts", desc: "Real-time monitoring of DNS and blacklist status.", icon: "🛡️" },
    { title: "Smart Sequencing", desc: "AI-driven follow-ups based on recipient behavior.", icon: "🧠" },
    { title: "Data Enrichment", desc: "Automatically find verified emails and LinkedIn URLs.", icon: "✨" },
    { title: "Unified Inbox", desc: "Respond to all your outbound replies in one place.", icon: "📥" }
  ];

  return (
    <section className="py-32 bg-[#0d0d0d] rounded-[3rem] mx-4 sm:mx-8 mb-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-20">
           <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/5 border border-white/10 text-white/60 text-[10px] font-bold uppercase tracking-widest mb-6">
             Core Features
           </div>
           <h2 className="text-4xl md:text-5xl font-extrabold text-white mb-6">What's inside MailSonic?</h2>
           <p className="text-white/40 text-lg max-w-2xl mx-auto">Modern businesses choose MailSonic because it simplifies the complexity of outbound management.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-12 gap-y-16">
          {features.map((f, i) => (
            <div key={i} className="group cursor-default">
              <div className="w-12 h-12 bg-white/5 rounded-xl border border-white/10 flex items-center justify-center text-2xl mb-6 group-hover:bg-indigo-600 transition-all duration-300">
                {f.icon}
              </div>
              <h3 className="text-xl font-bold text-white mb-3">{f.title}</h3>
              <p className="text-white/50 text-sm leading-relaxed">{f.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default DarkGrid;
