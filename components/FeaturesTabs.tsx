
import React, { useState } from 'react';

const FeaturesTabs: React.FC = () => {
  const [activeTab, setActiveTab] = useState(0);

  const tabs = [
    {
      title: "Outreach Automation",
      subtitle: "Automate repetitive tasks like follow-ups, reminders, and data entry to save hours every day.",
      image: "https://images.unsplash.com/photo-1552664730-d307ca884978?q=80&w=1600&auto=format&fit=crop",
      badge: "High Efficiency"
    },
    {
      title: "Deliverability Engine",
      subtitle: "Integrated warmup and rotation ensures you stay in the primary inbox effortlessly and safely.",
      image: "https://images.unsplash.com/photo-1454165833767-027ffea9e778?q=80&w=1600&auto=format&fit=crop",
      badge: "Safe Scale"
    },
    {
      title: "CRM Sync",
      subtitle: "Keep your pipeline clean with bi-directional syncing to your favorite sales tools like HubSpot.",
      image: "https://images.unsplash.com/photo-1551434678-e076c223a692?q=80&w=1600&auto=format&fit=crop",
      badge: "Unified Data"
    }
  ];

  return (
    <section id="features" className="py-32 bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row gap-16 items-center">
          <div className="lg:w-1/2">
            <div className="flex items-center gap-2 mb-6">
               <div className="w-1.5 h-6 bg-indigo-600 rounded-full"></div>
               <span className="text-xs font-black text-gray-500 uppercase tracking-[0.2em]">Key Capabilities</span>
            </div>
            <h2 className="text-4xl md:text-5xl font-extrabold mb-8 tracking-tight text-gray-900">
              GTM Tools that move <br />
              <span className="text-indigo-600">sales forward.</span>
            </h2>
            
            <p className="text-lg text-gray-500 mb-12 font-medium leading-relaxed max-w-xl">
              Stop fighting your tools and start closing deals. MailSonic provides the technical foundation so your reps can focus on high-intent conversations.
            </p>

            <div className="space-y-4 mb-10">
              {tabs.map((tab, i) => (
                <button
                  key={i}
                  onClick={() => setActiveTab(i)}
                  className={`w-full text-left p-6 rounded-[2rem] transition-all border ${activeTab === i ? 'bg-indigo-50/50 border-indigo-100 shadow-sm' : 'border-transparent hover:bg-gray-50'}`}
                >
                  <div className="flex justify-between items-start mb-2">
                    <h4 className={`text-xl font-bold ${activeTab === i ? 'text-indigo-600' : 'text-gray-900'}`}>{tab.title}</h4>
                    {activeTab === i && (
                      <span className="text-[10px] font-black uppercase tracking-widest bg-indigo-600 text-white px-2 py-0.5 rounded-md">
                        {tab.badge}
                      </span>
                    )}
                  </div>
                  <p className={`text-base leading-relaxed ${activeTab === i ? 'text-indigo-600/70 font-medium' : 'text-gray-500'}`}>{tab.subtitle}</p>
                </button>
              ))}
            </div>

            {/* Supporting Image Element for Text Column */}
            <div className="bg-gray-50 rounded-[2rem] p-6 border border-gray-100 flex items-center gap-6 group cursor-default">
              <div className="flex-shrink-0 w-20 h-20 rounded-2xl overflow-hidden shadow-lg border-2 border-white transform transition-transform group-hover:rotate-3">
                <img 
                  src="https://images.unsplash.com/photo-1573497019940-1c28c88b4f3e?auto=format&fit=crop&q=80&w=400" 
                  alt="Sales Professional using MailSonic" 
                  className="w-full h-full object-cover"
                />
              </div>
              <div>
                <p className="text-sm font-bold text-gray-900 mb-1">Accelerate your pipeline</p>
                <p className="text-xs text-gray-500 font-medium leading-relaxed">Integrated with over 50+ sales platforms to keep your momentum high.</p>
              </div>
            </div>
          </div>
          
          <div className="lg:w-1/2">
            <div className="ui-mockup bg-white rounded-[3rem] overflow-hidden p-2 shadow-[0_50px_100px_-20px_rgba(0,0,0,0.15)] h-full border-gray-100 ring-8 ring-gray-50/30">
               <div className="bg-gray-50 rounded-[2.5rem] overflow-hidden aspect-[4/3] relative">
                  <img 
                    src={tabs[activeTab].image} 
                    className="w-full h-full object-cover transition-opacity duration-700 ease-in-out" 
                    alt={`Interface preview for ${tabs[activeTab].title}`} 
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-gradient-to-tr from-indigo-900/10 to-transparent"></div>
                  
                  {/* Visual Status Indicator Overlay */}
                  <div className="absolute top-8 left-8 bg-white/90 backdrop-blur-md px-4 py-2 rounded-full shadow-lg border border-white/50 flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></span>
                    <span className="text-[10px] font-black text-gray-900 uppercase tracking-widest">Live Preview</span>
                  </div>
               </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default FeaturesTabs;
