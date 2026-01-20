
import React from 'react';

const Comparison: React.FC = () => {
  const points = [
    { 
      label: "Onboarding", 
      old: "Days of technical DNS setup & configuration.", 
      new: "1-Click automated warmup & domain prep.",
      icon: "⚙️" 
    },
    { 
      label: "Tooling", 
      old: "Juggling 5+ disconnected browser tabs.", 
      new: "One unified, seamless GTM workspace.",
      icon: "🎯" 
    },
    { 
      label: "Deliverability", 
      old: "Manual sending limits and high spam risk.", 
      new: "Algorithmic rotation & real-time health checks.",
      icon: "🛡️" 
    },
    { 
      label: "Data Health", 
      old: "Stale databases leading to high bounce rates.", 
      new: "Always-on, real-time lead verification.",
      icon: "✨" 
    }
  ];

  return (
    <section id="why-mailsonic" className="py-32 bg-gray-50 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-24">
          <div className="inline-flex items-center gap-2 mb-6">
            <div className="w-2 h-2 bg-indigo-600 rounded-full animate-ping"></div>
            <span className="text-xs font-black text-indigo-600 uppercase tracking-[0.2em]">The Comparison</span>
          </div>
          <h2 className="text-4xl md:text-6xl font-extrabold text-gray-900 mb-6 tracking-tight">
            Built for what matters: <br />
            <span className="text-indigo-600 italic">Results, not maintenance.</span>
          </h2>
          <p className="text-gray-500 max-w-2xl mx-auto font-medium text-lg leading-relaxed">
            Stop letting technical debt slow down your growth. MailSonic replaces your fragmented stack with a focused deliverability engine.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-stretch max-w-6xl mx-auto relative">
          {/* Background Decorative Element */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[120%] h-[120%] pointer-events-none -z-0 opacity-10 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-from)_0%,_transparent_70%)] from-indigo-500"></div>

          {/* Legacy Column */}
          <div className="bg-white rounded-[2.5rem] p-10 md:p-14 border border-gray-100 shadow-sm relative group z-10">
            <div className="absolute top-0 left-0 w-full h-2 bg-red-100/50 rounded-t-[2.5rem]"></div>
            <div className="flex justify-between items-center mb-12">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-red-50 flex items-center justify-center text-red-500">
                   <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M6 18L18 6M6 6l12 12" /></svg>
                </div>
                <h3 className="text-2xl font-bold text-gray-900">The Status Quo</h3>
              </div>
              <span className="px-3 py-1 bg-red-50 text-red-600 text-[10px] font-black uppercase tracking-widest rounded-full">Inefficient</span>
            </div>
            
            <div className="space-y-10">
              {points.map((p, i) => (
                <div key={i} className="flex gap-5 opacity-60 group-hover:opacity-80 transition-opacity">
                  <div className="text-xl flex-shrink-0 grayscale">{p.icon}</div>
                  <div>
                    <h4 className="text-xs font-black text-gray-400 uppercase tracking-widest mb-2">{p.label}</h4>
                    <p className="text-gray-500 font-medium leading-relaxed">{p.old}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* MailSonic Column */}
          <div className="bg-indigo-600 rounded-[2.5rem] p-10 md:p-14 shadow-2xl shadow-indigo-200 relative overflow-hidden group transform lg:translate-y-4 z-20">
            {/* Glossy Overlay */}
            <div className="absolute top-0 right-0 w-80 h-80 bg-white/5 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2 pointer-events-none"></div>
            <div className="absolute bottom-0 left-0 w-40 h-40 bg-indigo-400/20 rounded-full blur-2xl translate-y-1/2 -translate-x-1/2 pointer-events-none"></div>

            <div className="flex justify-between items-center mb-12 relative z-10">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-white rounded-2xl flex items-center justify-center shadow-xl">
                  <span className="text-indigo-600 text-xl font-black italic">M</span>
                </div>
                <h3 className="text-2xl font-extrabold text-white">MailSonic</h3>
              </div>
              <span className="px-3 py-1 bg-white/10 text-white border border-white/20 text-[10px] font-black uppercase tracking-widest rounded-full backdrop-blur-md">Modern Choice</span>
            </div>
            
            <div className="space-y-10 relative z-10">
              {points.map((p, i) => (
                <div key={i} className="flex gap-5 group/item">
                  <div className="text-xl flex-shrink-0 transform group-hover/item:scale-125 transition-transform">{p.icon}</div>
                  <div>
                    <h4 className="text-[10px] font-black text-indigo-200 uppercase tracking-widest mb-2">{p.label}</h4>
                    <p className="text-white font-bold leading-relaxed">{p.new}</p>
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-14 pt-10 border-t border-white/10 relative z-10 text-center">
               <div className="text-white/40 text-[10px] font-black uppercase tracking-[0.3em] mb-4">Estimated Performance</div>
               <div className="text-5xl font-black text-white tracking-tighter mb-2">90% Faster</div>
               <p className="text-indigo-200 text-sm font-medium">To reaching peak deliverability capacity.</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Comparison;
