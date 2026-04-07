import React from 'react';
import HeroSection from './components/HeroSection';
import FeatureCards from './components/FeatureCards';
import SocialProof from './components/SocialProof';
import Footer from './components/Footer';

const App: React.FC = () => {
  return (
    <div className="min-h-screen bg-brand-dark text-white">
      <HeroSection />
      <FeatureCards />
      <SocialProof />
      <Footer />
    </div>
  );
};

export default App;
