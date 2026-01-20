
import React from 'react';

const SocialProof: React.FC = () => {
  return (
    <section className="py-16 border-y border-white/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <p className="text-gray-500 text-sm font-semibold uppercase tracking-widest mb-10">Trusted by modern outbound teams</p>
        <div className="flex flex-wrap justify-center items-center gap-12 opacity-50 grayscale hover:grayscale-0 transition-all duration-700">
          <span className="text-2xl font-black italic">TECHFLOW</span>
          <span className="text-2xl font-bold tracking-tight">VentureScales</span>
          <span className="text-2xl font-serif">GrowthOps</span>
          <span className="text-2xl font-mono uppercase">NodeScale</span>
          <span className="text-2xl font-semibold">Inbound.io</span>
        </div>
        <div className="mt-12 flex flex-col items-center gap-2">
          <div className="flex items-center gap-1">
            {[1, 2, 3, 4, 5].map((s) => (
              <svg key={s} className="w-5 h-5 text-yellow-500 fill-current" viewBox="0 0 20 20">
                <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
              </svg>
            ))}
          </div>
          <p className="text-gray-400 text-xs italic">Designed with deliverability best practices for safe scaling.</p>
        </div>
      </div>
    </section>
  );
};

export default SocialProof;
