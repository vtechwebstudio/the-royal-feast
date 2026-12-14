import { html } from '../utils/html.js';
import { CrestIcon } from './Icons.js';
import { RESTAURANT_INFO } from '../data/restaurantData.js';

const FOOTER_LINKS = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'Our Story & Chef' },
  { id: 'menu', label: 'Evening Menu' },
  { id: 'gallery', label: 'Gallery' },
  { id: 'reservations', label: 'Reservations' },
  { id: 'contact', label: 'Contact' },
];

export function Footer({ onNavigate }) {
  const year = new Date().getFullYear();

  return html`
    <footer className="footer">
      <div className="container">
        <div className="footer__top">
          <div>
            <a
              href="#home"
              className="brand-mark"
              onClick=${(e) => {
                e.preventDefault();
                onNavigate('home');
              }}
            >
              <${CrestIcon} className="brand-mark__crest" />
              <span className="brand-mark__text">
                <span className="brand-mark__name">${RESTAURANT_INFO.name}</span>
                <span className="brand-mark__sub">Fine Contemporary Dining</span>
              </span>
            </a>
            <p className="footer__desc">
              A fictional luxury restaurant brand crafted as an editorial portfolio demonstration.
              Sample prices, placeholder contact details, and local-only reservation validation.
            </p>
          </div>

          <div>
            <h4 className="footer__heading">Explore</h4>
            <ul className="footer__links">
              ${FOOTER_LINKS.map(
                (link) => html`
                  <li key=${link.id}>
                    <a
                      href=${`#${link.id}`}
                      className="footer__link"
                      onClick=${(e) => {
                        e.preventDefault();
                        onNavigate(link.id);
                      }}
                    >
                      ${link.label}
                    </a>
                  </li>
                `
              )}
            </ul>
          </div>

          <div>
            <h4 className="footer__heading">Hours & Placeholder Info</h4>
            <ul className="footer__links">
              <li className="footer__link">${RESTAURANT_INFO.addressPlaceholder}</li>
              <li className="footer__link">${RESTAURANT_INFO.phonePlaceholder}</li>
              ${RESTAURANT_INFO.hours.map(
                (entry) => html`
                  <li key=${entry.day} className="footer__link">
                    ${entry.day}: ${entry.time}
                  </li>
                `
              )}
            </ul>
          </div>
        </div>

        <div className="footer__bottom">
          <span>© ${year} ${RESTAURANT_INFO.name}. Fictional Portfolio Demonstration.</span>
          <span>No live booking backend • Placeholder contact details</span>
        </div>
      </div>
    </footer>
  `;
}
