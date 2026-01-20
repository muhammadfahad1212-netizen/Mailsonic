
import React, { useState } from 'react';

interface WaitlistModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const WaitlistModal: React.FC<WaitlistModalProps> = ({ isOpen, onClose }) => {
  const [email, setEmail] = useState('');
  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;
    setLoading(true);
    
    // Simulate API call
    setTimeout(() => {
      setLoading(false);
      setSubmitted(true);
      setTimeout(() => {
        onClose();
        setSubmitted(false);
        setEmail('');
      }, 3000);
    }, 1200);
  };

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-black/70 backdrop-blur-md transition-opacity" onClick={onClose}></div>
      <div className="relative bg-white w-full max-w-md p-10 rounded-[2.5rem] shadow-2xl border border-gray-100 animate-in fade-in zoom-in duration-300">
        <button 
          onClick={onClose}
          className="absolute top-6 right-6 text-gray-400 hover:text-black transition-colors"
        >
          <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.6} d="M6 18L18 6M6 6l12 12" />
          </svg>
        </button>

        {submitted ? (
          <div className="text-center py-10">
            <div className="w-20 h-20 bg-indigo-50 text-indigo-600 rounded-full flex items-center justify-center mx-auto mb-8 shadow-inner">
              <svg className="w-10 h-10" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
              </svg>
            </div>
            <h3 className="text-3xl font-extrabold text-gray-900 mb-3">You're in!</h3>
            <p className="text-gray-500 font-medium">We'll reach out to your business email with the next steps for onboarding.</p>
          </div>
        ) : (
          <>
            <div className="mb-10">
               <div className="w-12 h-12 bg-indigo-600 rounded-2xl flex items-center justify-center text-white font-black italic shadow-lg mb-6">M</div>
               <h3 className="text-3xl font-extrabold text-gray-900 mb-2">Priority Access</h3>
               <p className="text-gray-500 font-medium">Join 1,200+ teams scaling safely with MailSonic.</p>
            </div>
            
            <form onSubmit={handleSubmit} className="space-y-5">
              <div>
                <label className="block text-[10px] font-black text-gray-400 uppercase tracking-widest mb-2">Business Email Address</label>
                <input 
                  type="email" 
                  required
                  placeholder="name@company.com"
                  className="w-full bg-gray-50 border-2 border-transparent focus:border-indigo-600 rounded-2xl px-6 py-4 focus:outline-none transition-all text-gray-900 font-bold shadow-inner"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  disabled={loading}
                />
              </div>
              <button 
                type="submit"
                disabled={loading}
                className={`w-full bg-black text-white font-bold py-5 rounded-2xl transition-all shadow-2xl flex items-center justify-center gap-3 active:scale-95 ${loading ? 'opacity-70 cursor-not-allowed' : 'hover:bg-gray-800'}`}
              >
                {loading ? (
                  <span className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin"></span>
                ) : 'Join the waitlist'}
              </button>
              <div className="flex items-center justify-center gap-4 pt-4">
                 <div className="flex -space-x-2">
                    <img src="https://i.pravatar.cc/150?u=1" className="w-6 h-6 rounded-full border-2 border-white shadow-sm" />
                    <img src="https://i.pravatar.cc/150?u=2" className="w-6 h-6 rounded-full border-2 border-white shadow-sm" />
                    <img src="https://i.pravatar.cc/150?u=3" className="w-6 h-6 rounded-full border-2 border-white shadow-sm" />
                 </div>
                 <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">
                   +1,200 teams on the list
                 </p>
              </div>
            </form>
          </>
        )}
      </div>
    </div>
  );
};

export default WaitlistModal;