import { html, useState, useEffect, useCallback, useRef } from './utils/html.js';
import { Navbar } from './components/Navbar.js';
import { Hero } from './components/Hero.js';
import { About } from './components/About.js';
import { Menu } from './components/Menu.js';
import { Gallery } from './components/Gallery.js';
import { Reservation } from './components/Reservation.js';
import { Contact } from './components/Contact.js';
import { Footer } from './components/Footer.js';

const SECTION_IDS = ['home', 'about', 'menu', 'gallery', 'reservations', 'contact'];

export function App() {
  const [activeSection, setActiveSection] = useState('home');
  const programmaticTargetRef = useRef(null);
  const scrollFallbackTimerRef = useRef(null);

  const clearProgrammaticLock = useCallback(() => {
    programmaticTargetRef.current = null;
    if (scrollFallbackTimerRef.current) {
      window.clearTimeout(scrollFallbackTimerRef.current);
      scrollFallbackTimerRef.current = null;
    }
  }, []);

  const handleNavigate = useCallback(
    (sectionId) => {
      const target = document.getElementById(sectionId);
      if (!target) return;

      clearProgrammaticLock();
      programmaticTargetRef.current = sectionId;
      setActiveSection(sectionId);

      // Fallback in case scrollend doesn't fire (e.g., already at target or older browser)
      scrollFallbackTimerRef.current = window.setTimeout(() => {
        programmaticTargetRef.current = null;
      }, 1600);

      if (sectionId === 'home') {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      } else {
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    },
    [clearProgrammaticLock]
  );

  useEffect(() => {
    const sectionElements = SECTION_IDS.map((id) => document.getElementById(id)).filter(Boolean);

    const syncBoundarySection = () => {
      const lockedTarget = programmaticTargetRef.current;

      if (window.scrollY <= 60) {
        if (!lockedTarget || lockedTarget === 'home') {
          setActiveSection('home');
          if (lockedTarget === 'home') {
            clearProgrammaticLock();
          }
        }
        return true;
      }

      if (
        window.innerHeight + window.scrollY >=
        document.documentElement.scrollHeight - 40
      ) {
        if (!lockedTarget || lockedTarget === 'contact') {
          setActiveSection('contact');
          if (lockedTarget === 'contact') {
            clearProgrammaticLock();
          }
        }
        return true;
      }

      return false;
    };

    const sectionObserver = new IntersectionObserver(
      (entries) => {
        if (programmaticTargetRef.current) return;
        if (window.scrollY <= 60) {
          setActiveSection('home');
          return;
        }
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        });
      },
      {
        rootMargin: '-25% 0px -50% 0px',
        threshold: 0.05,
      }
    );

    const handleScrollEnd = () => {
      const locked = programmaticTargetRef.current;
      clearProgrammaticLock();
      if (!syncBoundarySection() && locked) {
        setActiveSection(locked);
      }
    };

    window.addEventListener('scroll', syncBoundarySection, { passive: true });
    window.addEventListener('scrollend', handleScrollEnd, { passive: true });
    sectionElements.forEach((el) => sectionObserver.observe(el));

    const revealElements = Array.from(document.querySelectorAll('.reveal'));
    const revealObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            revealObserver.unobserve(entry.target);
          }
        });
      },
      {
        rootMargin: '0px 0px -60px 0px',
        threshold: 0.08,
      }
    );

    revealElements.forEach((el) => revealObserver.observe(el));

    return () => {
      clearProgrammaticLock();
      window.removeEventListener('scroll', syncBoundarySection);
      window.removeEventListener('scrollend', handleScrollEnd);
      sectionObserver.disconnect();
      revealObserver.disconnect();
    };
  }, [clearProgrammaticLock]);

  return html`
    <div className="app-shell">
      <a href="#main-content" className="skip-link">Skip to main content</a>

      <${Navbar} activeSection=${activeSection} onNavigate=${handleNavigate} />

      <main id="main-content">
        <${Hero} onNavigate=${handleNavigate} />
        <${About} />
        <${Menu} />
        <${Gallery} />
        <${Reservation} />
        <${Contact} />
      </main>

      <${Footer} onNavigate=${handleNavigate} />
    </div>
  `;
}
