import { useState } from 'react';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { AboutUs } from './components/AboutUs';
import { BehindTheScenes } from './components/BehindTheScenes';
import { Services } from './components/Services';
import { StrategyPillars } from './components/StrategyPillars';
import { VideoPortfolio } from './components/VideoPortfolio';
import { EventCoverage } from './components/EventCoverage';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import { WhatsAppFloat } from './components/WhatsAppFloat';
import { useScrollReveal } from './hooks/useReveal';

export default function App() {
  const [selectedService, setSelectedService] = useState('Calendário Estratégico');
  const [focusSignal, setFocusSignal] = useState(0);

  useScrollReveal();

  const handleSelectService = (serviceKey) => {
    setSelectedService(serviceKey);
    setFocusSignal((prev) => prev + 1);
  };

  return (
    <>
      <a href="#conteudo-principal" className="skip-link">
        Pular para o conteúdo principal
      </a>

      <Header />

      <main id="conteudo-principal">
        <Hero />
        <AboutUs />
        <BehindTheScenes />
        <Services onSelectService={handleSelectService} />
        <StrategyPillars />
        <VideoPortfolio onSelectService={handleSelectService} />
        <EventCoverage onSelectService={handleSelectService} />
        <ContactSection
          selectedService={selectedService}
          onServiceChange={setSelectedService}
          focusSignal={focusSignal}
        />
      </main>

      <Footer />
      <WhatsAppFloat />
    </>
  );
}
