
import React from 'react';

interface HeaderProps {
  onCtaClick: () => void;
}

const Header: React.FC<HeaderProps> = ({ onCtaClick }) => {
  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-white/80 backdrop-blur-md border-b border-gray-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          <div className="flex items-center gap-2">
            <div className="w-10 h-10 bg-indigo-600 rounded-xl flex items-center justify-center shadow-lg shadow-indigo-200">
              <span className="text-white font-black italic">M</span>
            </div>
            <span className="text-2xl font-extrabold tracking-tight">MailSonic</span>
          </div>
          
          <nav className="hidden lg:flex items-center gap-10 text-sm font-semibold text-gray-600">
            <a href="#features" className="hover:text-black transition-colors">Features</a>
            <a href="#deliverability" className="hover:text-black transition-colors">Deliverability</a>
            <a href="#pricing" className="hover:text-black transition-colors">Pricing</a>
          </nav>

          <div className="flex items-center gap-4">
            <button className="text-sm font-bold text-gray-700 hover:text-black hidden sm:block">Login</button>
            <button 
              onClick={onCtaClick}
              className="bg-black text-white px-6 py-2.5 rounded-xl text-sm font-bold hover:bg-gray-800 transition-all shadow-lg"
            >
              Get Started
            </button>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
