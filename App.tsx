
import React, { useState } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import Problem from './components/Problem';
import Solution from './components/Solution';
import Pillars from './components/Pillars';
import Deliverability from './components/Deliverability';
import UseCases from './components/UseCases';
import Comparison from './components/Comparison';
import FeaturesTabs from './components/FeaturesTabs';
import DarkGrid from './components/DarkGrid';
import Analytics from './components/Analytics';
import SocialProofStats from './components/SocialProofStats';
import Pricing from './components/Pricing';
import FAQ from './components/FAQ';
import FinalCTA from './components/FinalCTA';
import Footer from './components/Footer';
import WaitlistModal from './components/WaitlistModal';

const App: React.FC = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const toggleModal = () => setIsModalOpen(!isModalOpen);

  return (
    <div className="min-h-screen">
      <Header onCtaClick={toggleModal} />
      <main>
        <Hero onCtaClick={toggleModal} />
        <Problem />
        <Solution />
        <Pillars />
        <Deliverability />
        <FeaturesTabs />
        <DarkGrid />
        <UseCases />
        <Comparison />
        <Analytics />
        <SocialProofStats />
        <Pricing onCtaClick={toggleModal} />
        <FAQ />
        <FinalCTA onCtaClick={toggleModal} />
      </main>
      <Footer />
      <WaitlistModal isOpen={isModalOpen} onClose={toggleModal} />
    </div>
  );
};

export default App;