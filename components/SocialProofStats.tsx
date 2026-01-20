
import React from 'react';

const SocialProofStats: React.FC = () => {
  return (
    <section className="py-32 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-center text-4xl font-extrabold mb-20">Trusted by 2500+ growing companies worldwide</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="bg-pink-500 rounded-[2rem] p-10 text-white flex flex-col justify-between aspect-square md:aspect-auto shadow-xl shadow-pink-200/50">
             <div className="text-7xl font-extrabold">60%</div>
             <div>
                <h4 className="text-2xl font-bold mb-4">Admin work reduced</h4>
                <p className="text-white/80 italic mb-6">"MailSonic cut our ops work by more than half. Our team now spends more time closing."</p>
                <div className="flex items-center gap-3">
                  <img src="https://i.pravatar.cc/150?u=sarah" alt="Sarah" className="w-10 h-10 rounded-full border-2 border-white/20" />
                  <div>
                    <div className="text-sm font-bold">Sarah Jenks</div>
                    <div className="text-xs text-white/60">Head of Ops, TechFlow</div>
                  </div>
                </div>
             </div>
          </div>
          <div className="bg-gray-50 border border-gray-100 rounded-[2rem] p-10 flex flex-col justify-center gap-8 shadow-sm">
             <div className="text-5xl font-extrabold text-gray-900 tracking-tighter">45% <span className="text-lg font-bold text-gray-400">Revenue boost per year</span></div>
             <div className="text-5xl font-extrabold text-gray-900 tracking-tighter">35% <span className="text-lg font-bold text-gray-400">Rep productivity increase</span></div>
          </div>
          <div className="bg-indigo-600 rounded-[2rem] p-10 text-white flex flex-col justify-between aspect-square md:aspect-auto shadow-xl shadow-indigo-200/50">
             <div className="text-5xl font-extrabold tracking-tight">$45M+</div>
             <div>
                <h4 className="text-2xl font-bold mb-4">Pipeline generated</h4>
                <p className="text-white/80 italic mb-6">"It's not just software—it feels like an extension of our sales team. Efficient and reliable."</p>
                <div className="flex items-center gap-3">
                  <img src="https://i.pravatar.cc/150?u=mike" alt="Mike" className="w-10 h-10 rounded-full border-2 border-white/20" />
                  <div>
                    <div className="text-sm font-bold">Mike Chen</div>
                    <div className="text-xs text-white/60">CEO, GrowthOps</div>
                  </div>
                </div>
             </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default SocialProofStats;
