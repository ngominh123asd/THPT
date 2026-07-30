import { useState } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import PainPoints from './components/PainPoints';
import Features from './components/Features';
import HowItWorks from './components/HowItWorks';
import AITechnology from './components/AITechnology';
import Stats from './components/Stats';
import Pricing from './components/Pricing';
import FAQ from './components/FAQ';
import Footer from './components/Footer';
import AuthModal, { type AuthMode } from './components/AuthModal';
import './App.css';

function App() {
  const [authMode, setAuthMode] = useState<AuthMode>('login');
  const [isAuthOpen, setIsAuthOpen] = useState(false);

  const openAuth = (mode: AuthMode = 'signup') => {
    setAuthMode(mode);
    setIsAuthOpen(true);
  };

  return (
    <div className="app">
      <Navbar onOpenAuth={() => openAuth('signup')} />
      <main>
        <Hero onOpenAuth={() => openAuth('signup')} />
        <PainPoints />
        <Features />
        <HowItWorks />
        <AITechnology />
        <Stats />
        <Pricing onOpenAuth={() => openAuth('signup')} />
        <FAQ />
      </main>
      <Footer onOpenAuth={() => openAuth('signup')} />
      <AuthModal
        initialMode={authMode}
        isOpen={isAuthOpen}
        onClose={() => setIsAuthOpen(false)}
      />
    </div>
  );
}

export default App;
