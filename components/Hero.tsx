
import React from 'react';

interface HeroProps {
  onCtaClick: () => void;
}

const Hero: React.FC<HeroProps> = ({ onCtaClick }) => {
  return (
    <section className="pt-32 pb-20 bg-white relative overflow-hidden" aria-labelledby="hero-heading">
      {/* Enhanced Background Gradients */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full pointer-events-none -z-10" aria-hidden="true">
        <div className="absolute top-[-15%] left-[-15%] w-[50%] h-[50%] bg-indigo-50 rounded-full blur-[140px] opacity-70"></div>
        <div className="absolute bottom-[-15%] right-[-15%] w-[50%] h-[50%] bg-blue-50 rounded-full blur-[140px] opacity-70"></div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-indigo-100 bg-indigo-50/30 shadow-sm text-indigo-600 text-xs font-bold mb-10 animate-fade-in">
          <span className="flex h-2 w-2 rounded-full bg-indigo-500 animate-pulse" aria-hidden="true"></span>
          <span>MailSonic 2.0: Deliverability First GTM Suite</span>
        </div>
        
        <h1 id="hero-heading" className="text-5xl md:text-8xl font-extrabold tracking-tight mb-8 text-gray-900 leading-[1.05]">
          Scale Outbound <br />
          <span className="bg-clip-text text-transparent bg-gradient-to-r from-indigo-600 via-blue-600 to-indigo-400">Safely & Sustainably</span>
        </h1>
        
        <p className="max-w-2xl mx-auto text-lg md:text-xl text-gray-500 mb-12 font-medium leading-relaxed">
          The all-in-one suite that prioritizes your domain reputation. Integrated warmup, smart rotation, and real-time enrichment built into one seamless workflow.
        </p>
        
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-20">
          <button 
            onClick={onCtaClick}
            className="w-full sm:w-auto bg-black text-white px-10 py-4 rounded-2xl text-lg font-bold hover:bg-gray-800 transition-all shadow-2xl shadow-gray-200 active:scale-95"
            aria-label="Join the MailSonic waitlist"
          >
            Join the waitlist
          </button>
          <button 
            className="w-full sm:w-auto bg-white border border-gray-200 text-gray-900 px-10 py-4 rounded-2xl text-lg font-bold hover:bg-gray-50 transition-all active:scale-95"
          >
            See how it works
          </button>
        </div>

        {/* Improved Hero Visual representation of Scale & Safety */}
        <div className="relative mx-auto max-w-6xl group">
          <div className="ui-mockup shadow-[0_32px_64px_-12px_rgba(0,0,0,0.12)] border-gray-200/60 ring-8 ring-gray-50/50 bg-white">
            <div className="relative min-h-[400px] md:min-h-[550px] overflow-hidden">
               {/* High-fidelity Dashboard representation */}
               <img 
                  src="https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&q=80&w=2420" 
                  alt="MailSonic Performance Dashboard - High fidelity UI representation" 
                  className="w-full h-full object-cover block transition-transform duration-[10s] group-hover:scale-110"
                />
                {/* Visual Overlay to make it feel like a "Safe Environment" */}
                <div className="absolute inset-0 bg-indigo-900/5 mix-blend-multiply pointer-events-none"></div>
                <div className="absolute inset-0 bg-gradient-to-t from-white/20 to-transparent"></div>
            </div>
          </div>
          
          {/* Floating UI Card: Security/Safety */}
          <div className="absolute -right-12 top-1/4 hidden xl:block animate-float" aria-hidden="true">
            <div className="bg-white/95 backdrop-blur-md p-6 rounded-2xl shadow-[0_20px_50px_rgba(0,0,0,0.15)] border border-white flex items-center gap-4 min-w-[260px]">
              <div className="w-14 h-14 rounded-2xl bg-green-500 flex items-center justify-center text-white shadow-lg shadow-green-200">
                <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" /></svg>
              </div>
              <div className="text-left">
                <div className="text-[10px] font-black text-gray-400 uppercase tracking-widest mb-1">Domain Safety</div>
                <div className="text-lg font-extrabold text-gray-900 tracking-tight">100% Guarded</div>
              </div>
            </div>
          </div>

          {/* Floating UI Card: Scale */}
          <div className="absolute -left-12 bottom-1/4 hidden xl:block animate-float" style={{ animationDelay: '1.5s' }} aria-hidden="true">
            <div className="bg-white/95 backdrop-blur-md p-6 rounded-2xl shadow-[0_20px_50px_rgba(0,0,0,0.15)] border border-white flex items-center gap-4 min-w-[260px]">
              <div className="w-14 h-14 rounded-2xl bg-indigo-600 flex items-center justify-center text-white shadow-lg shadow-indigo-200">
                <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" /></svg>
              </div>
              <div className="text-left">
                <div className="text-[10px] font-black text-gray-400 uppercase tracking-widest mb-1">Growth Engine</div>
                <div className="text-lg font-extrabold text-gray-900 tracking-tight">Active Scaling</div>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-24 pt-10 border-t border-gray-100">
          <p className="text-xs font-bold text-gray-400 uppercase tracking-widest mb-10">Trusted by founders at modern outbound teams</p>
          <div className="flex flex-wrap justify-center items-center gap-x-12 md:gap-x-16 gap-y-10 opacity-30 grayscale hover:grayscale-0 transition-all duration-500">
            <img src="https://upload.wikimedia.org/wikipedia/commons/b/b5/Google_Cloud_logo.svg" className="h-6 md:h-7 w-auto" alt="Google Cloud" />
            <img src="https://upload.wikimedia.org/wikipedia/commons/0/08/Netflix_2015_logo.svg" className="h-4 md:h-5 w-auto" alt="Netflix" />
            <img src="https://upload.wikimedia.org/wikipedia/commons/4/44/Microsoft_logo.svg" className="h-5 md:h-6 w-auto" alt="Microsoft" />
            <img src="https://upload.wikimedia.org/wikipedia/commons/2/2f/Google_2015_logo.svg" className="h-5 md:h-6 w-auto" alt="Google" />
            <img src="https://upload.wikimedia.org/wikipedia/commons/a/a9/Amazon_logo.svg" className="h-6 md:h-7 w-auto" alt="Amazon" />
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
