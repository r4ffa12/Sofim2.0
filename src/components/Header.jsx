import { useEffect, useRef, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { NAV_LINKS } from '../data/content';
import { ChristmasGarland, ChristmasLogoHat } from './ChristmasDecor';

export function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [isHidden, setIsHidden] = useState(false);
  const [activeSection, setActiveSection] = useState('hero');

  const navRef = useRef(null);
  const toggleRef = useRef(null);
  const lastScrollY = useRef(0);

  useEffect(() => {
    let ticking = false;

    const handleScroll = () => {
      if (ticking) return;
      ticking = true;

      window.requestAnimationFrame(() => {
        const currentY = window.scrollY;
        setIsScrolled(currentY > 40);

        if (!isMenuOpen && currentY > lastScrollY.current && currentY > 200) {
          setIsHidden(true);
        } else {
          setIsHidden(false);
        }

        lastScrollY.current = Math.max(0, currentY);
        ticking = false;
      });
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [isMenuOpen]);

  useEffect(() => {
    const sections = document.querySelectorAll('section[id]');
    if (!sections.length || !('IntersectionObserver' in window)) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const id = entry.target.id;
            const hasLink = NAV_LINKS.some((link) => link.href === `#${id}`);
            if (hasLink) setActiveSection(id);
          }
        });
      },
      { rootMargin: '0px 0px -65% 0px', threshold: 0 }
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!isMenuOpen) return;

    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        setIsMenuOpen(false);
        toggleRef.current?.focus();
      }
    };

    const handleClickOutside = (e) => {
      if (
        navRef.current &&
        !navRef.current.contains(e.target) &&
        toggleRef.current &&
        !toggleRef.current.contains(e.target)
      ) {
        setIsMenuOpen(false);
      }
    };

    document.addEventListener('keydown', handleKeyDown);
    document.addEventListener('click', handleClickOutside);
    return () => {
      document.removeEventListener('keydown', handleKeyDown);
      document.removeEventListener('click', handleClickOutside);
    };
  }, [isMenuOpen]);

  return (
    <header
      id="main-header"
      className={`${isScrolled ? 'scrolled' : ''} ${isHidden ? 'header-hidden' : ''}`.trim()}
    >
      <ChristmasGarland />
      <div className="header-container">
        <a href="#hero" className="logo" aria-label="SofiM Social Media — Voltar ao início">
          <span className="logo-brand">
            <ChristmasLogoHat />
            SofiM.
          </span>
          <span className="logo-tag">Sofia &amp; Maria</span>
        </a>

        <nav className="main-nav" aria-label="Navegação principal" ref={navRef}>
          <ul id="nav-menu" className={isMenuOpen ? 'active' : ''}>
            {NAV_LINKS.map((link) => {
              const id = link.href.replace('#', '');
              const isActive = activeSection === id && !link.isCta;
              return (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className={`${link.isCta ? 'nav-cta' : ''} ${isActive ? 'active' : ''}`.trim()}
                    onClick={() => setIsMenuOpen(false)}
                  >
                    {link.label}
                  </a>
                </li>
              );
            })}
          </ul>
        </nav>

        <button
          ref={toggleRef}
          type="button"
          className="menu-toggle"
          aria-label={isMenuOpen ? 'Fechar menu de navegação' : 'Abrir menu de navegação'}
          aria-expanded={isMenuOpen}
          aria-controls="nav-menu"
          onClick={() => setIsMenuOpen((prev) => !prev)}
        >
          {isMenuOpen ? <X size={24} aria-hidden="true" /> : <Menu size={24} aria-hidden="true" />}
        </button>
      </div>
    </header>
  );
}
