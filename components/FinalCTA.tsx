
import React from 'react';

interface FinalCTAProps {
  onCtaClick: () => void;
}

const FinalCTA: React.FC<FinalCTAProps> = ({ onCtaClick }) => {
  return (
    <section className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="relative overflow-hidden bg-[#0d0d0d] rounded-[3.5rem] px-8 py-20 md:py-28 text-center shadow-2xl shadow-indigo-200/20">
          {/* Abstract Background Elements */}
          <div className="absolute top-0 left-0 w-full h-full pointer-events-none overflow-hidden">
            <div className="absolute -top-24 -left-24 w-96 h-96 bg-indigo-600/20 rounded-full blur-[100px]"></div>
            <div className="absolute -bottom-24 -right-24 w-96 h-96 bg-blue-600/20 rounded-full blur-[100px]"></div>
            <div className="absolute inset-0 opacity-[0.03] bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')]"></div>
          </div>

          <div className="relative z-10 max-w-4xl mx-auto">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 border border-white/10 text-indigo-400 text-xs font-black uppercase tracking-widest mb-8">
              <span className="w-2 h-2 rounded-full bg-indigo-500 animate-pulse"></span>
              Limited Beta Access
            </div>
            
            <h2 className="text-4xl md:text-7xl font-extrabold text-white mb-8 tracking-tighter leading-[1.1]">
              Stop burning inboxes. <br />
              <span className="bg-clip-text text-transparent bg-gradient-to-r from-indigo-400 via-blue-400 to-indigo-200">Start scaling safely.</span>
            </h2>
            
            <p className="text-lg md:text-xl text-white/50 mb-12 font-medium max-w-2xl mx-auto leading-relaxed">
              Join the modern outbound revolution. Get the deliverability, automation, and scale you've been looking for in one unified suite.
            </p>

            <div className="flex flex-col items-center gap-8">
              <button 
                onClick={onCtaClick}
                className="group relative inline-flex items-center justify-center px-12 py-6 font-black text-xl text-black transition-all duration-300 bg-white rounded-[2rem] hover:bg-indigo-50 hover:scale-105 active:scale-95 shadow-xl shadow-white/5"
              >
                <span>Start Your 14-Day Free Trial</span>
                <svg className="w-6 h-6 ml-3 transition-transform group-hover:translate-x-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M14 5l7 7m0 0l-7 7m7-7H3" />
                </svg>
              </button>

              <div className="flex flex-wrap justify-center gap-8 md:gap-12">
                <div className="flex items-center gap-2">
                  <svg className="w-5 h-5 text-green-400" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                  </svg>
                  <span className="text-white/60 text-sm font-bold">No credit card required</span>
                </div>
                <div className="flex items-center gap-2">
                  <svg className="w-5 h-5 text-green-400" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                  </svg>
                  <span className="text-white/60 text-sm font-bold">5-minute setup</span>
                </div>
                <div className="flex items-center gap-2">
                  <svg className="w-5 h-5 text-green-400" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                  </svg>
                  <span className="text-white/60 text-sm font-bold">Safe scale technology</span>
                </div>
              </div>

              <div className="mt-8 pt-8 border-t border-white/5 w-full max-w-lg">
                <div className="flex items-center justify-center gap-4">
                  <div className="flex -space-x-3">
                    <img src="https://i.pravatar.cc/150?u=a1" className="w-10 h-10 rounded-full border-2 border-[#0d0d0d] shadow-lg" alt="User" />
                    <img src="https://i.pravatar.cc/150?u=a2" className="w-10 h-10 rounded-full border-2 border-[#0d0d0d] shadow-lg" alt="User" />
                    <img src="https://i.pravatar.cc/150?u=a3" className="w-10 h-10 rounded-full border-2 border-[#0d0d0d] shadow-lg" alt="User" />
                  </div>
                  <p className="text-sm font-bold text-white/40 uppercase tracking-widest">
                    Joined by <span className="text-white">1,200+</span> teams this month
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default FinalCTA;
