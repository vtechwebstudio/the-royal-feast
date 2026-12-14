import { html } from '../utils/html.js';
import { RESTAURANT_INFO } from '../data/restaurantData.js';
import { MapPinIcon, PhoneIcon, ClockIcon, WhatsAppIcon } from './Icons.js';

export function Contact() {
  return html`
    <section id="contact" className="section section--elevated" aria-labelledby="contact-heading">
      <div className="container">
        <header className="section-header section-header--center reveal">
          <span className="eyebrow">Concierge & Location</span>
          <h2 id="contact-heading" className="section-title">Visit The Royal Feast</h2>
          <p className="section-subtitle">
            All address, telephone, and WhatsApp details below are clearly marked placeholders for
            this luxury portfolio demonstration.
          </p>
        </header>

        <div className="contact-grid">
          <article className="contact-card reveal">
            <div className="contact-card__icon">
              <${MapPinIcon} />
            </div>
            <span className="contact-card__tag">Placeholder Address</span>
            <h3 className="contact-card__title">Dining Room Address</h3>
            <p className="contact-card__detail">
              ${RESTAURANT_INFO.addressPlaceholder}
            </p>
            <p className="contact-card__detail" style=${{ color: 'var(--color-cream-300)' }}>
              Sample arrival & valet courtyard note — replace with actual venue directions before launch.
            </p>
          </article>

          <article className="contact-card reveal">
            <div className="contact-card__icon">
              <${PhoneIcon} />
            </div>
            <span className="contact-card__tag">Placeholder Contact</span>
            <h3 className="contact-card__title">Guest Concierge</h3>
            <p className="contact-card__detail">
              <strong>Phone:</strong><br />
              <a href="tel:+15550192834" style=${{ color: 'var(--color-gold-300)' }}>
                ${RESTAURANT_INFO.phonePlaceholder}
              </a>
            </p>
            <p className="contact-card__detail">
              <strong>Email:</strong><br />
              <a
                href="mailto:concierge@theroyalfeast.example"
                style=${{ color: 'var(--color-gold-300)' }}
              >
                ${RESTAURANT_INFO.emailPlaceholder}
              </a>
            </p>
          </article>

          <article className="contact-card reveal">
            <div className="contact-card__icon">
              <${ClockIcon} />
            </div>
            <span className="contact-card__tag">Service Schedule</span>
            <h3 className="contact-card__title">Opening Hours</h3>
            <ul className="hours-list">
              ${RESTAURANT_INFO.hours.map(
                (entry) => html`
                  <li key=${entry.day} className="hours-list__row">
                    <span className="hours-list__day">${entry.day}</span>
                    <span>${entry.time}</span>
                  </li>
                `
              )}
            </ul>
          </article>
        </div>

        <div className="contact-cta-bar reveal">
          <div>
            <h3 className="contact-cta-bar__title">Direct Concierge via WhatsApp</h3>
            <p className="contact-cta-bar__sub">
              Demo WhatsApp button linked to placeholder number:
              <strong style=${{ color: 'var(--color-gold-300)', marginLeft: '0.35rem' }}>
                ${RESTAURANT_INFO.whatsappNumberDisplay}
              </strong>
            </p>
          </div>

          <a
            href=${RESTAURANT_INFO.whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn--whatsapp"
            aria-label="Message The Royal Feast on WhatsApp using placeholder number +1 555 019 2834"
          >
            <${WhatsAppIcon} />
            <span>WhatsApp Concierge (Placeholder)</span>
          </a>
        </div>
      </div>
    </section>
  `;
}
