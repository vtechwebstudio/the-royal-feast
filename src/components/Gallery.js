import { html, useState, useEffect, useRef } from '../utils/html.js';
import { GALLERY_ITEMS } from '../data/restaurantData.js';
import { SafeImage } from './SafeImage.js';
import { CloseIcon, ChevronLeftIcon, ChevronRightIcon } from './Icons.js';

export function Gallery() {
  const [selectedIndex, setSelectedIndex] = useState(null);
  const closeButtonRef = useRef(null);
  const lastTriggerRef = useRef(null);

  const activeItem = selectedIndex !== null ? GALLERY_ITEMS[selectedIndex] : null;

  const closeModal = () => {
    setSelectedIndex(null);
    lastTriggerRef.current?.focus();
  };

  const showPrev = () => {
    setSelectedIndex((idx) =>
      idx === null ? null : (idx - 1 + GALLERY_ITEMS.length) % GALLERY_ITEMS.length
    );
  };

  const showNext = () => {
    setSelectedIndex((idx) => (idx === null ? null : (idx + 1) % GALLERY_ITEMS.length));
  };

  useEffect(() => {
    if (selectedIndex === null) {
      return undefined;
    }

    document.body.classList.add('no-scroll');
    closeButtonRef.current?.focus();

    const onKeyDown = (event) => {
      if (event.key === 'Escape') {
        closeModal();
      } else if (event.key === 'ArrowLeft') {
        showPrev();
      } else if (event.key === 'ArrowRight') {
        showNext();
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      document.body.classList.remove('no-scroll');
    };
  }, [selectedIndex]);

  return html`
    <section id="gallery" className="section section--elevated" aria-labelledby="gallery-heading">
      <div className="container">
        <header className="section-header section-header--center reveal">
          <span className="eyebrow">Visual Chronicle</span>
          <h2 id="gallery-heading" className="section-title">
            Plates, Light & Quiet Moments
          </h2>
          <p className="section-subtitle">
            Step inside the dining room and explore signature creations from our evening kitchen.
            Select any photograph to inspect it in full detail.
          </p>
        </header>

        <div className="gallery-grid">
          ${GALLERY_ITEMS.map(
            (item, index) => html`
              <button
                key=${item.id}
                type="button"
                className=${`gallery-item reveal ${item.wide ? 'gallery-item--wide' : ''}`}
                aria-label=${`Open full view: ${item.title}`}
                onClick=${(e) => {
                  lastTriggerRef.current = e.currentTarget;
                  setSelectedIndex(index);
                }}
              >
                <${SafeImage}
                  src=${item.image}
                  fallbackSrc=${item.fallbackImage}
                  alt=${item.alt}
                  className="gallery-item__img"
                  loading="lazy"
                />
                <div className="gallery-item__overlay">
                  <span className="gallery-item__tag">${item.category}</span>
                  <h3 className="gallery-item__title">${item.title}</h3>
                </div>
              </button>
            `
          )}
        </div>
      </div>

      ${activeItem &&
      html`
        <div
          className="lightbox"
          role="dialog"
          aria-modal="true"
          aria-label=${`Gallery preview: ${activeItem.title}`}
          onClick=${(e) => {
            if (e.target === e.currentTarget) {
              closeModal();
            }
          }}
        >
          <div className="lightbox__dialog">
            <div className="lightbox__media">
              <button
                ref=${closeButtonRef}
                type="button"
                className="lightbox__close"
                aria-label="Close gallery preview"
                onClick=${closeModal}
              >
                <${CloseIcon} />
              </button>

              <button
                type="button"
                className="lightbox__nav lightbox__nav--prev"
                aria-label="Previous photograph"
                onClick=${showPrev}
              >
                <${ChevronLeftIcon} />
              </button>

              <${SafeImage}
                src=${activeItem.image}
                fallbackSrc=${activeItem.fallbackImage}
                alt=${activeItem.alt}
                loading="eager"
              />

              <button
                type="button"
                className="lightbox__nav lightbox__nav--next"
                aria-label="Next photograph"
                onClick=${showNext}
              >
                <${ChevronRightIcon} />
              </button>
            </div>

            <div className="lightbox__caption">
              <div>
                <h3 className="lightbox__title">${activeItem.title}</h3>
                <p className="lightbox__sub">${activeItem.caption}</p>
              </div>
              <span className="gallery-item__tag">
                ${selectedIndex + 1} / ${GALLERY_ITEMS.length}
              </span>
            </div>
          </div>
        </div>
      `}
    </section>
  `;
}
