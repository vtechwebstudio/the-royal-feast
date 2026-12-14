import { html, useState, useEffect } from '../utils/html.js';

export function SafeImage({
  src,
  fallbackSrc = './assets/images/hero-dining.jpg',
  alt,
  className = '',
  loading = 'lazy',
  decoding = 'async',
  fetchPriority,
}) {
  const [imgSrc, setImgSrc] = useState(src);

  useEffect(() => {
    setImgSrc(src);
  }, [src]);

  const handleError = () => {
    if (fallbackSrc && imgSrc !== fallbackSrc) {
      setImgSrc(fallbackSrc);
    }
  };

  return html`
    <img
      src=${imgSrc}
      alt=${alt}
      className=${className}
      loading=${loading}
      decoding=${decoding}
      fetchpriority=${fetchPriority}
      onError=${handleError}
    />
  `;
}
