
import React, { useState } from 'react';

interface PricingProps {
  onCtaClick: () => void;
}

const Pricing: React.FC<PricingProps> = ({ onCtaClick }) => {
  const [billing, setBilling] = useState<'monthly' | 'yearly'>('yearly');

  return (
    <section id="pricing" className="py-32 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <div className="inline-flex items-center gap-2 mb-4">
           <div className="w-1.5 h-6 bg-indigo-600 rounded-full"></div>
           <span className="text-xs font-bold text-gray-500 uppercase tracking-widest">Pricing</span>
        </div>
        <h2 className="text-5xl font-extrabold mb-12">Choose the Perfect Plan</h2>
        
        <div className="flex items-center justify-center gap-6 mb-16">
          <span className={`text-sm font-bold ${billing === 'monthly' ? 'text-black' : 'text-gray-400'}`}>Monthly</span>
          <button 
            onClick={() => setBilling(billing === 'monthly' ? 'yearly' : 'monthly')}
            className="w-14 h-8 bg-gray-100 rounded-full p-1 relative transition-colors"
          >
            <div className={`w-6 h-6 bg-black rounded-full transition-all duration-300 ${billing === 'yearly' ? 'translate-x-6' : 'translate-x-0'}`}></div>
          </button>
          <div className="flex items-center gap-2">
            <span className={`text-sm font-bold ${billing === 'yearly' ? 'text-black' : 'text-gray-400'}`}>Yearly</span>
            <span className="bg-pink-100 text-pink-600 text-[10px] font-black px-2 py-0.5 rounded-full uppercase">Save 20%</span>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
          <div className="bg-white border border-gray-100 rounded-[2.5rem] p-12 text-left hover:border-indigo-100 transition-all card-shadow">
            <h3 className="text-2xl font-extrabold mb-4">Starter</h3>
            <p className="text-gray-400 text-sm font-medium mb-8">Perfect for individuals and small teams just getting started.</p>
            <div className="mb-8">
              <span className="text-5xl font-extrabold tracking-tighter">$39</span>
              <span className="text-gray-400 font-bold">/mo/user</span>
            </div>
            <button 
              onClick={onCtaClick}
              className="w-full py-4 rounded-2xl border-2 border-gray-100 font-bold hover:bg-gray-50 transition-colors mb-8"
            >
              Get Started Free
            </button>
            <div className="space-y-4 text-sm font-semibold text-gray-600">
              <div className="flex items-center gap-3">
                <div className="w-2 h-2 rounded-full bg-indigo-600"></div>
                <span>Essential tools to get you up</span>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-2 h-2 rounded-full bg-indigo-600"></div>
                <span>Up to 5 projects & reporting</span>
              </div>
            </div>
          </div>

          <div className="bg-white border-4 border-indigo-600 rounded-[2.5rem] p-12 text-left relative shadow-2xl shadow-indigo-100 scale-105 z-10">
            <div className="absolute top-0 right-12 -translate-y-1/2 bg-indigo-600 text-white px-4 py-1.5 rounded-full text-[10px] font-black uppercase tracking-widest">Most Popular</div>
            <h3 className="text-2xl font-extrabold mb-4">Ultimate</h3>
            <p className="text-gray-400 text-sm font-medium mb-8">Perfect for professional teams looking for safe scale.</p>
            <div className="mb-8">
              <span className="text-5xl font-extrabold tracking-tighter">$79</span>
              <span className="text-gray-400 font-bold">/mo/user</span>
            </div>
            <button 
              onClick={onCtaClick}
              className="w-full py-4 rounded-2xl bg-black text-white font-bold hover:bg-gray-800 transition-all mb-8 shadow-xl"
            >
              Start 14 Days Free
            </button>
            <div className="space-y-4 text-sm font-semibold text-gray-600">
              <div className="flex items-center gap-3">
                <div className="w-2 h-2 rounded-full bg-indigo-600"></div>
                <span>Everything in Starter, plus</span>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-2 h-2 rounded-full bg-indigo-600"></div>
                <span>Unlimited projects & reporting</span>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-2 h-2 rounded-full bg-indigo-600"></div>
                <span>Priority email & chat support</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Pricing;
