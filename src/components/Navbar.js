import { React, html, useState, useEffect, useRef } from '../utils/html.js';
import { CrestIcon, MenuIcon, CloseIcon } from './Icons.js';
import { RESTAURANT_INFO } from '../data/restaurantData.js';

const NAV_LINKS = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'menu', label: 'Menu' },
  { id: 'gallery', label: 'Gallery' },
  { id: 'reservations', label: 'Reservations' },
  { id: 'contact', label: 'Contact' },
];

export function Navbar({ activeSection, onNavigate }) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const closeBtnRef = useRef(null);
  const toggleBtnRef = useRef(null);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 36);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (mobileOpen) {
      document.body.classList.add('no-scroll');
      closeBtnRef.current?.focus();
    } else {
      document.body.classList.remove('no-scroll');
    }

    const handleKeyDown = (event) => {
      if (event.key === 'Escape' && mobileOpen) {
        setMobileOpen(false);
        toggleBtnRef.current?.focus();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      document.body.classList.remove('no-scroll');
    };
  }, [mobileOpen]);

  const handleLinkClick = (event, id) => {
    event.preventDefault();
    setMobileOpen(false);
    onNavigate(id);
  };

  return html`
    <${React.Fragment}>
      <header className=${`navbar ${scrolled ? 'navbar--scrolled' : ''}`}>
        <div className="container navbar__inner">
          <a
            href="#home"
            className="brand-mark"
            onClick=${(e) => handleLinkClick(e, 'home')}
            aria-label="The Royal Feast — Return to top"
          >
            <${CrestIcon} className="brand-mark__crest" />
            <span className="brand-mark__text">
              <span className="brand-mark__name">${RESTAURANT_INFO.name}</span>
              <span className="brand-mark__sub">Fine Dining</span>
            </span>
          </a>

          <nav className="navbar__links" aria-label="Primary navigation">
            ${NAV_LINKS.map(
              (link) => html`
                <a
                  key=${link.id}
                  href=${`#${link.id}`}
                  onClick=${(e) => handleLinkClick(e, link.id)}
                  className=${`navbar__link ${
                    activeSection === link.id ? 'navbar__link--active' : ''
                  }`}
                  aria-current=${activeSection === link.id ? 'page' : undefined}
                >
                  ${link.label}
                </a>
              `
            )}
          </nav>

          <div className="navbar__actions">
            <a
              href="#reservations"
              className="btn btn--primary btn--sm navbar__cta"
              onClick=${(e) => handleLinkClick(e, 'reservations')}
            >
              Book a Table
            </a>

            <button
              ref=${toggleBtnRef}
              type="button"
              className="navbar__toggle"
              aria-label=${mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded=${mobileOpen}
              aria-controls="mobile-navigation-drawer"
              onClick=${() => setMobileOpen((prev) => !prev)}
            >
              <${MenuIcon} />
            </button>
          </div>
        </div>
      </header>

      <div
        id="mobile-navigation-drawer"
        className=${`mobile-drawer ${mobileOpen ? 'mobile-drawer--open' : ''}`}
        aria-hidden=${!mobileOpen}
      >
        <div
          className="mobile-drawer__backdrop"
          onClick=${() => setMobileOpen(false)}
          aria-hidden="true"
        ></div>

        <div
          className="mobile-drawer__panel"
          role="dialog"
          aria-modal="true"
          aria-label="Mobile navigation"
        >
          <div className="mobile-drawer__header">
            <span className="brand-mark">
              <${CrestIcon} className="brand-mark__crest" />
              <span className="brand-mark__text">
                <span className="brand-mark__name">${RESTAURANT_INFO.name}</span>
                <span className="brand-mark__sub">Fine Dining</span>
              </span>
            </span>

            <button
              ref=${closeBtnRef}
              type="button"
              className="mobile-drawer__close"
              aria-label="Close navigation menu"
              onClick=${() => {
                setMobileOpen(false);
                toggleBtnRef.current?.focus();
              }}
            >
              <${CloseIcon} />
            </button>
          </div>

          <nav className="mobile-drawer__nav" aria-label="Mobile section links">
            ${NAV_LINKS.map(
              (link) => html`
                <a
                  key=${link.id}
                  href=${`#${link.id}`}
                  onClick=${(e) => handleLinkClick(e, link.id)}
                  className=${`mobile-drawer__link ${
                    activeSection === link.id ? 'mobile-drawer__link--active' : ''
                  }`}
                  aria-current=${activeSection === link.id ? 'page' : undefined}
                >
                  <span>${link.label}</span>
                  <span aria-hidden="true" className="mobile-drawer__arrow">→</span>
                </a>
              `
            )}
          </nav>

          <div className="mobile-drawer__footer">
            <a
              href="#reservations"
              className="btn btn--primary"
              style=${{ width: '100%' }}
              onClick=${(e) => handleLinkClick(e, 'reservations')}
            >
              Book a Table
            </a>
            <p className="mobile-drawer__hours">
              Dinner Service: Tue – Sun from 5:00 PM<br />
              ${RESTAURANT_INFO.phonePlaceholder}
            </p>
          </div>
        </div>
      </div>
    <//>
  `;
}
