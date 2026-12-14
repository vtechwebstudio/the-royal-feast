import { html } from '../utils/html.js';
import { RESTAURANT_INFO } from '../data/restaurantData.js';
import { ArrowRightIcon } from './Icons.js';
import { SafeImage } from './SafeImage.js';

export function Hero({ onNavigate }) {
  return html`
    <section id="home" className="hero" aria-labelledby="hero-heading">
      <div className="hero__media" aria-hidden="true">
        <${SafeImage}
          src="./assets/images/hero-dining.jpg"
          alt="Candlelit luxury dining room at The Royal Feast"
          className="hero__img"
          loading="eager"
          decoding="sync"
          fetchPriority="high"
        />
        <div className="hero__scrim"></div>
      </div>

      <div className="container">
        <div className="hero__content">
          <span className="hero__kicker">${RESTAURANT_INFO.tagline}</span>
          <span className="hero__brand">${RESTAURANT_INFO.name}</span>

          <h1 id="hero-heading" className="hero__title">
            ${RESTAURANT_INFO.heroHeadline}
          </h1>

          <p className="hero__intro">${RESTAURANT_INFO.heroIntro}</p>

          <div className="hero__actions">
            <a
              href="#menu"
              className="btn btn--primary"
              onClick=${(e) => {
                e.preventDefault();
                onNavigate('menu');
              }}
            >
              <span>Explore Menu</span>
              <${ArrowRightIcon} />
            </a>

            <a
              href="#reservations"
              className="btn btn--secondary"
              onClick=${(e) => {
                e.preventDefault();
                onNavigate('reservations');
              }}
            >
              Book a Table
            </a>
          </div>

          <div className="hero__meta" aria-label="Dining details">
            <span className="hero__meta-item">
              <span className="hero__meta-dot" aria-hidden="true"></span>
              Seasonal Tasting & À La Carte
            </span>
            <span className="hero__meta-item">
              <span className="hero__meta-dot" aria-hidden="true"></span>
              Tue – Sun Evening Service
            </span>
            <span className="hero__meta-item">
              <span className="hero__meta-dot" aria-hidden="true"></span>
              Curated Old-World Cellar
            </span>
          </div>
        </div>
      </div>
    </section>
  `;
}
