import { html } from '../utils/html.js';
import { SafeImage } from './SafeImage.js';

export function About() {
  return html`
    <section id="about" className="section section--elevated" aria-labelledby="about-heading">
      <div className="container">
        <div className="about-story">
          <div className="about-story__copy reveal">
            <span className="eyebrow">Our Story</span>
            <h2 id="about-heading" className="section-title">
              Where Quiet Craft Meets Timeless Hospitality
            </h2>
            <p>
              Born from a devotion to unhurried evening dining, The Royal Feast celebrates the
              harmony between classical European technique and open-hearth fire. Every plate begins
              with day-boat shellfish, pasture-raised heritage cuts, and micro-seasonal produce
              sourced directly from small independent growers.
            </p>
            <p>
              Rather than rushing courses, our kitchen orchestrates each evening like a private
              chamber performance—allowing sauces to reduce slowly over hours, aromas to unfold
              tableside, and guests to savor conversation in warm candlelit serenity.
            </p>

            <div className="about-pillars">
              <div>
                <div className="about-pillar__label">Culinary Focus</div>
                <div className="about-pillar__value">Hearth & Coastal</div>
              </div>
              <div>
                <div className="about-pillar__label">Wine Archive</div>
                <div className="about-pillar__value">420+ Cellar Labels</div>
              </div>
              <div>
                <div className="about-pillar__label">Seating</div>
                <div className="about-pillar__value">48 Intimate Covers</div>
              </div>
            </div>
          </div>

          <figure className="framed-image framed-image--4x3 reveal">
            <${SafeImage}
              src="./assets/images/dish-wagyu.jpg"
              fallbackSrc="./assets/images/hero-dining.jpg"
              alt="Signature A5 Wagyu tenderloin dish served on dark stoneware at The Royal Feast"
              loading="lazy"
            />
            <figcaption className="framed-image__caption">
              Evening Tasting — Hearth-Seared Provenance
            </figcaption>
          </figure>
        </div>

        <div className="about-duo">
          <article className="feature-card reveal">
            <div className="feature-card__media">
              <${SafeImage}
                src="https://images.unsplash.com/photo-1556910103-1c02745aae4d?auto=format&fit=crop&w=900&q=80"
                fallbackSrc="./assets/images/dish-scallops.jpg"
                alt="Executive Chef Julian Vance preparing seasonal plates in the kitchen"
                loading="lazy"
              />
            </div>
            <div className="feature-card__body">
              <span className="feature-card__role">Executive Chef</span>
              <h3 className="feature-card__title">Chef Julian Vance</h3>
              <p className="feature-card__text">
                Trained across classic French kitchens and wood-fired coastal bistros, Chef Julian
                Vance leads The Royal Feast with a restraint-first philosophy: let pristine
                ingredients speak through disciplined seasoning, exact temperature, and luminous
                reductions.
              </p>
              <div className="feature-card__note">
                Signature Philosophy: Pure provenance, zero excess
              </div>
            </div>
          </article>

          <article className="feature-card reveal">
            <div className="feature-card__media">
              <${SafeImage}
                src="./assets/images/atmosphere-lounge.jpg"
                fallbackSrc="./assets/images/hero-dining.jpg"
                alt="Intimate velvet lounge and backlit wine cellar inside The Royal Feast"
                loading="lazy"
              />
            </div>
            <div className="feature-card__body">
              <span className="feature-card__role">Restaurant Atmosphere</span>
              <h3 className="feature-card__title">The Velvet Salon & Dining Room</h3>
              <p className="feature-card__text">
                Designed in deep charcoal walnut, warm cream linen, and brushed brass sconces, our
                space softens the pace of the city outside. Acoustic drapery, generous table spacing,
                and an amber-lit wine lounge set the tone for celebrations and quiet evenings alike.
              </p>
              <div className="feature-card__note">
                Smart Elegant Attire • Private Salon Available
              </div>
            </div>
          </article>
        </div>
      </div>
    </section>
  `;
}
