
import React from 'react';

const UseCases: React.FC = () => {
  const cases = [
    {
      role: "Agencies",
      pain: "Managing deliverability for 50 clients is a nightmare of logins and tool sprawl.",
      benefit: "One hub. Hundreds of clients. Thousands of inboxes. Scale without the technical debt."
    },
    {
      role: "Founders",
      pain: "You need to book demos but don't have hours for manual prospecting and verification.",
      benefit: "Set it and forget it. MailSonic handles the ops while you handle the deals."
    },
    {
      role: "Sales Teams",
      pain: "SDRs are burning through lists because of poor verification and data silos.",
      benefit: "Smarter sequencing and cleaner data means more qualified meetings per rep."
    }
  ];

  return (
    <section id="use-cases" className="py-32 bg-gray-950 text-white overflow-hidden relative">
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-indigo-600/10 blur-[150px] -z-0"></div>
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center mb-20">
          <div className="inline-block px-4 py-1.5 rounded-full bg-white/5 border border-white/10 text-white/50 text-[10px] font-black uppercase tracking-widest mb-6">Who uses MailSonic?</div>
          <h2 className="text-4xl md:text-5xl font-extrabold mb-6 tracking-tight">Built for modern <br /> performance teams</h2>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto font-medium">Whether you're a solo founder or a 50-person SDR team, MailSonic adapts to your scale.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {cases.map((c, i) => (
            <div key={i} className="flex flex-col p-10 rounded-[2.5rem] bg-white/[0.03] border border-white/[0.08] hover:bg-white/[0.05] transition-all duration-300 group">
              <div className="w-12 h-12 rounded-2xl bg-indigo-500/10 flex items-center justify-center text-indigo-400 mb-8 font-bold text-lg group-hover:scale-110 transition-transform">
                {i + 1}
              </div>
              <h3 className="text-2xl font-bold mb-6 text-indigo-400">{c.role}</h3>
              <p className="text-gray-300 mb-8 font-medium italic leading-relaxed">"{c.pain}"</p>
              <div className="mt-auto pt-8 border-t border-white/10">
                <p className="text-gray-400 text-sm font-semibold leading-relaxed">{c.benefit}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default UseCases;