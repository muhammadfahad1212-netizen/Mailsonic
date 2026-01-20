
import React from 'react';

const Deliverability: React.FC = () => {
  const points = [
    { label: "Inbox Warmup", desc: "Automated peer-to-peer sending for domain reputation." },
    { label: "Smart Rotation", desc: "Split volume across 100+ accounts seamlessly." },
    { label: "Strict Throttling", desc: "Custom limits to mimic human behavior patterns." },
    { label: "Auto-Pause", desc: "Instantly halt sending on risky domains or bad IPs." },
    { label: "Health Monitoring", desc: "Real-time tracking of DNS records and blacklists." }
  ];

  return (
    <section id="deliverability" className="py-32 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-[#0a0a0b] rounded-[3.5rem] p-8 md:p-20 overflow-hidden relative shadow-2xl border border-white/5">
          <div className="absolute top-[-20%] right-[-10%] w-[60%] h-[60%] bg-indigo-600/10 blur-[150px] pointer-events-none"></div>
          
          <div className="relative z-10 flex flex-col lg:flex-row gap-20 items-center">
            <div className="lg:w-1/2">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-500/10 border border-indigo-500/20 text-indigo-400 text-[10px] font-black uppercase tracking-widest mb-8">
                The Deliverability Moat
              </div>
              <h2 className="text-4xl md:text-6xl font-extrabold mb-8 text-white leading-[1.1] tracking-tight">
                Your reputation is <br /> our <span className="text-indigo-400 italic">first priority.</span>
              </h2>
              <p className="text-xl text-gray-400 mb-12 leading-relaxed font-medium">
                Tools that prioritize volume burn domains. We prioritize landing. MailSonic treats deliverability as a first-class citizen, not a feature.
              </p>
              
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-12 gap-y-10">
                {points.map((p, i) => (
                  <div key={i} className="flex flex-col group">
                    <span className="font-bold text-white mb-3 group-hover:text-indigo-400 transition-colors text-lg">{p.label}</span>
                    <span className="text-sm text-gray-500 leading-relaxed font-medium">{p.desc}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="lg:w-1/2">
              <div className="bg-white/5 border border-white/10 rounded-[3rem] p-10 md:p-14 shadow-2xl backdrop-blur-xl">
                  <div className="flex justify-between items-center mb-12">
                    <div>
                      <h4 className="text-white font-extrabold text-2xl tracking-tight">Fleet Reputation</h4>
                      <p className="text-gray-500 text-sm font-bold uppercase tracking-wider mt-1">Real-time status</p>
                    </div>
                    <div className="text-right">
                      <div className="text-5xl font-black text-indigo-400 tracking-tighter">99.8%</div>
                      <div className="text-[10px] font-black text-indigo-400/50 uppercase tracking-widest mt-1">Excellent</div>
                    </div>
                  </div>
                  
                  <div className="space-y-6">
                    {[
                      { l: "warmup.mailsonic.app", s: "Optimal", w: 98 },
                      { l: "outbound.client-v.net", s: "Warming", w: 72 },
                      { l: "growth.scale-ops.io", s: "Optimal", w: 94 }
                    ].map((item, i) => (
                      <div key={i} className="bg-black/40 p-5 rounded-2xl border border-white/5">
                        <div className="flex justify-between mb-4">
                          <span className="text-gray-400 font-mono text-xs">{item.l}</span>
                          <span className={`text-[10px] font-black uppercase px-2 py-0.5 rounded-full ${item.s === 'Optimal' ? 'bg-green-500/10 text-green-400' : 'bg-yellow-500/10 text-yellow-400'}`}>
                            {item.s}
                          </span>
                        </div>
                        <div className="w-full bg-white/5 rounded-full h-2">
                          <div 
                            className={`h-full rounded-full transition-all duration-1000 ${item.s === 'Optimal' ? 'bg-indigo-500' : 'bg-yellow-500'}`} 
                            style={{ width: `${item.w}%` }}
                          ></div>
                        </div>
                      </div>
                    ))}
                  </div>
                  
                  <div className="mt-10 flex justify-center">
                    <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-green-500/10 text-green-400 text-[10px] font-black uppercase tracking-widest border border-green-500/20">
                      <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse"></span>
                      Engines Running Safely
                    </div>
                  </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Deliverability;