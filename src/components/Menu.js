import { html, useState, useMemo } from '../utils/html.js';
import { MENU_CATEGORIES, MENU_ITEMS } from '../data/restaurantData.js';
import { SafeImage } from './SafeImage.js';

export function Menu() {
  const [activeCategory, setActiveCategory] = useState('All');

  const filteredItems = useMemo(() => {
    if (activeCategory === 'All') {
      return MENU_ITEMS;
    }
    return MENU_ITEMS.filter((item) => item.category === activeCategory);
  }, [activeCategory]);

  return html`
    <section id="menu" className="section" aria-labelledby="menu-heading">
      <div className="container">
        <header className="section-header section-header--center reveal">
          <span className="eyebrow">Seasonal Selections</span>
          <h2 id="menu-heading" className="section-title">Curated Evening Menu</h2>
          <p className="section-subtitle">
            Composed daily around peak harvests, dry-aged cuts, and hand-crafted patisserie.
            Sample prices are shown for demonstration purposes.
          </p>
          <div className="gold-divider" aria-hidden="true">
            <span className="gold-divider__line"></span>
            <span className="gold-divider__diamond"></span>
            <span className="gold-divider__line"></span>
          </div>
        </header>

        <div className="menu-tabs" role="tablist" aria-label="Menu categories">
          ${MENU_CATEGORIES.map((category) => {
            const isActive = activeCategory === category;
            return html`
              <button
                key=${category}
                type="button"
                role="tab"
                aria-selected=${isActive}
                aria-controls="menu-items-panel"
                className=${`menu-tab ${isActive ? 'menu-tab--active' : ''}`}
                onClick=${() => setActiveCategory(category)}
              >
                ${category}
              </button>
            `;
          })}
        </div>

        <div
          id="menu-items-panel"
          role="tabpanel"
          aria-label=${`${activeCategory} menu items`}
          className="menu-grid"
        >
          ${filteredItems.map(
            (item) => html`
              <article key=${item.id} className="dish-card">
                <div className="dish-card__media">
                  <${SafeImage}
                    src=${item.image}
                    fallbackSrc=${item.fallbackImage}
                    alt=${item.alt}
                    className="dish-card__img"
                    loading="lazy"
                  />
                  ${item.badge &&
                  html`<span className="dish-card__badge">${item.badge}</span>`}
                </div>

                <div className="dish-card__body">
                  <div className="dish-card__top">
                    <h3 className="dish-card__name">${item.name}</h3>
                    <span className="dish-card__price" aria-label=${`Sample price ${item.price}`}>
                      ${item.price}
                    </span>
                  </div>

                  <p className="dish-card__desc">${item.description}</p>

                  <div className="dish-card__footer">
                    <span>${item.category}</span>
                    <span className="dish-card__dietary">${item.dietary}</span>
                  </div>
                </div>
              </article>
            `
          )}
        </div>
      </div>
    </section>
  `;
}
