import { useState } from 'react';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import MarqueeSofiM from './components/MarqueeSofiM';
import ApresentacaoFundadoras from './components/ApresentacaoFundadoras';
import { BehindTheScenes } from './components/BehindTheScenes';
import { Services } from './components/Services';
import { StrategyPillars } from './components/StrategyPillars';
import DiagnosticoSofiM from './components/DiagnosticoSofiM';
import { VideoPortfolio } from './components/VideoPortfolio';
import { EventCoverage } from './components/EventCoverage';
import { ClosingBanner } from './components/ClosingBanner';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import { WhatsAppFloat } from './components/WhatsAppFloat';
import { ChristmasDecor } from './components/ChristmasDecor';
import { CHRISTMAS_THEME, SITE_FEATURES } from './data/content';
import { useScrollReveal } from './hooks/useReveal';
import './styles/christmas.css';

export default function App() {
  const [selectedService, setSelectedService] = useState('Pacote Conecta');
  const [focusSignal, setFocusSignal] = useState(0);

  useScrollReveal();

  const handleSelectService = (serviceKey) => {
    setSelectedService(serviceKey);
    setFocusSignal((prev) => prev + 1);
  };

  return (
    <div className={CHRISTMAS_THEME.enabled ? 'christmas-mode' : undefined}>
      <a href="#conteudo-principal" className="skip-link">
        Pular para o conteúdo principal
      </a>

      <Header />
      <ChristmasDecor onSelectService={handleSelectService} />

      <main id="conteudo-principal">
        <Hero />
        <MarqueeSofiM />
        <ApresentacaoFundadoras fotoInicial="/imagem/s-e-m.jpg" />
        <BehindTheScenes />
        <Services onSelectService={handleSelectService} />
        <StrategyPillars />
        <DiagnosticoSofiM onSelecionarPlano={handleSelectService} />
        {SITE_FEATURES.showVideos && (
          <>
            <VideoPortfolio onSelectService={handleSelectService} />
            <EventCoverage onSelectService={handleSelectService} />
          </>
        )}
        <ClosingBanner />
        <ContactSection
          selectedService={selectedService}
          onServiceChange={setSelectedService}
          focusSignal={focusSignal}
        />
      </main>

      <Footer />
      <WhatsAppFloat />
    </div>
  );
}
