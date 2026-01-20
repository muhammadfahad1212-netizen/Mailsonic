
import React from 'react';

const Solution: React.FC = () => {
  const steps = [
    {
      number: "01",
      title: "Import Leads",
      desc: "Connect CSVs or sync your CRM. We instantly verify emails and enrich LinkedIn profiles in real-time."
    },
    {
      number: "02",
      title: "Pick a Sequence",
      desc: "Use expert templates built for replies. Our dynamic variables ensure every email feels written by hand."
    },
    {
      number: "03",
      title: "Launch Safely",
      desc: "Sit back. MailSonic manages rotation, warmups, and throttling automatically to keep you out of spam."
    }
  ];

  return (
    <section id="solution" className="py-24 bg-white border-y border-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row gap-20 items-center">
          <div className="lg:w-1/2">
             <div className="inline-flex items-center gap-2 mb-6">
               <div className="w-1.5 h-6 bg-indigo-600 rounded-full" aria-hidden="true"></div>
               <span className="text-xs font-bold text-gray-500 uppercase tracking-widest font-bold">The MailSonic Workflow</span>
            </div>
            <h2 className="text-4xl md:text-6xl font-extrabold mb-8 leading-tight text-gray-900 tracking-tight">
              One outbound suite. <br />
              <span className="text-indigo-600">Infinite Scale.</span>
            </h2>
            <p className="text-xl text-gray-500 mb-12 leading-relaxed font-medium">
              MailSonic is an all-in-one GTM suite designed for teams who prioritize simplicity and safety. Built for safe scale from day one.
            </p>
            
            <div className="space-y-10">
              {steps.map((step, i) => (
                <div key={i} className="flex gap-6 group">
                  <div className="flex-shrink-0 w-14 h-14 rounded-2xl bg-indigo-50 border border-indigo-100 flex items-center justify-center text-indigo-600 font-bold text-xl group-hover:bg-indigo-600 group-hover:text-white transition-all duration-300">
                    {step.number}
                  </div>
                  <div>
                    <h3 className="text-xl font-bold mb-2 text-gray-900">{step.title}</h3>
                    <p className="text-gray-500 font-medium leading-relaxed">{step.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
          
          <div className="lg:w-1/2">
            <div className="ui-mockup shadow-2xl relative bg-white ring-1 ring-gray-100 min-h-[400px]">
                <img 
                  src="https://images.unsplash.com/photo-1551434678-e076c223a692?ixlib=rb-4.0.3&auto=format&fit=crop&w=1600&q=80" 
                  alt="User interface showing MailSonic email sequencing and campaign builder" 
                  className="w-full h-full object-cover min-h-[500px] block"
                />
                <div className="absolute inset-0 bg-gradient-to-tr from-indigo-500/10 to-transparent pointer-events-none"></div>
                
                {/* Overlay Card */}
                <div className="absolute bottom-8 right-8 bg-white/95 backdrop-blur-sm p-6 rounded-2xl shadow-2xl border border-gray-100 max-w-xs animate-float" aria-hidden="true">
                  <div className="flex items-center gap-3 mb-4">
                    <div className="w-3 h-3 rounded-full bg-green-500 animate-pulse"></div>
                    <span className="text-xs font-bold text-gray-900 uppercase">Real-time enrichment</span>
                  </div>
                  <div className="space-y-3">
                    <div className="h-2 w-full bg-gray-100 rounded-full"></div>
                    <div className="h-2 w-2/3 bg-gray-100 rounded-full"></div>
                    <div className="flex justify-between items-center mt-4">
                      <span className="text-[10px] font-bold text-indigo-600">Verified</span>
                      <span className="text-[10px] font-bold text-gray-400">1.2s ago</span>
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

export default Solution;
