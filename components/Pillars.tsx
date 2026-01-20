
import React from 'react';

const Pillars: React.FC = () => {
  const features = [
    {
      title: "Outreach",
      benefit: "Automated Personalization",
      desc: "Build human-like automated sequences that scale without losing the personal touch that drives replies.",
      icon: "✉️"
    },
    {
      title: "Deliverability",
      benefit: "Reputation Protection",
      desc: "Automated warmup and smart inbox rotation keep your sender reputation pristine and your emails in the primary folder.",
      icon: "🛡️"
    },
    {
      title: "Leads",
      benefit: "Dynamic Segmentation",
      desc: "Seamlessly manage your pipeline with advanced filtering and dynamic list segmentation for hyper-targeted campaigns.",
      icon: "🎯"
    },
    {
      title: "Enrichment",
      benefit: "Real-time Verification",
      desc: "Instant data cleaning and email verification ensures zero bounces and protects your domain from being blacklisted.",
      icon: "✨"
    },
    {
      title: "Ops",
      benefit: "Unified Control",
      desc: "A centralized hub for all your sending accounts with deep CRM integrations that keep your workflow frictionless.",
      icon: "⚙️"
    }
  ];

  return (
    <section className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col items-center text-center mb-16">
          <div className="inline-flex items-center gap-2 mb-4">
            <div className="w-1.5 h-6 bg-indigo-600 rounded-full"></div>
            <span className="text-xs font-bold text-gray-500 uppercase tracking-widest">Key Product Pillars</span>
          </div>
          <h2 className="text-4xl font-extrabold text-gray-900 mb-4">Engineered for Safe Scale</h2>
          <p className="text-gray-500 max-w-2xl font-medium">Everything you need to launch high-performing outbound campaigns without the technical debt.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((f, i) => (
            <div 
              key={i} 
              className={`p-8 rounded-[2rem] bg-gray-50 border border-gray-100 hover:border-indigo-200 hover:bg-white hover:shadow-xl transition-all duration-300 group ${i >= 3 ? 'lg:col-span-1.5' : ''}`}
            >
              <div className="w-14 h-14 bg-white rounded-2xl flex items-center justify-center text-2xl shadow-sm mb-6 group-hover:scale-110 transition-transform">
                {f.icon}
              </div>
              <div className="inline-block px-3 py-1 rounded-full bg-indigo-50 text-indigo-600 text-[10px] font-bold uppercase tracking-wider mb-4">
                {f.benefit}
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">{f.title}</h3>
              <p className="text-gray-500 text-sm leading-relaxed font-medium">
                {f.desc}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Pillars;
