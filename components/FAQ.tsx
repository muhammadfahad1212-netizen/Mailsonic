
import React, { useState } from 'react';

const FAQItem: React.FC<{ question: string; answer: string }> = ({ question, answer }) => {
  const [isOpen, setIsOpen] = useState(false);
  return (
    <div className={`accordion-item border-b border-gray-100 py-6 ${isOpen ? 'active' : ''}`}>
      <button 
        onClick={() => setIsOpen(!isOpen)}
        className="w-full flex justify-between items-center text-left"
      >
        <span className="text-lg font-bold text-gray-900">{question}</span>
        <svg 
          className={`w-6 h-6 transition-transform duration-300 ${isOpen ? 'rotate-180' : ''}`} 
          fill="none" viewBox="0 0 24 24" stroke="currentColor"
        >
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
        </svg>
      </button>
      <div className="accordion-content">
        <p className="pt-4 text-gray-500 font-medium leading-relaxed">{answer}</p>
      </div>
    </div>
  );
};

const FAQ: React.FC = () => {
  return (
    <section className="py-32 bg-white">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row gap-16">
          <div className="lg:w-1/2">
            <div className="inline-flex items-center gap-2 mb-4">
               <div className="w-1.5 h-6 bg-gray-900 rounded-full"></div>
               <span className="text-xs font-bold text-gray-500 uppercase tracking-widest">FAQ</span>
            </div>
            <h2 className="text-4xl font-extrabold mb-6">Frequently Asked Questions</h2>
            <p className="text-gray-500 font-medium">Get answers to common questions about our platform and delivery engine.</p>
          </div>
          <div className="lg:w-1/2">
            <FAQItem 
              question="Is my data safe on MailSonic?" 
              answer="Yes. We use industry-grade encryption, secure servers, and role-based access controls to protect your data at all times." 
            />
            <FAQItem 
              question="How do I get started?" 
              answer="Simply sign up for our 14-day free trial. You can import your leads and launch your first sequence in under 10 minutes." 
            />
            <FAQItem 
              question="Does it work with my CRM?" 
              answer="We offer native integrations with Salesforce, Hubspot, and Pipedrive, plus a robust API for custom connections." 
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default FAQ;
