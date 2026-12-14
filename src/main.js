import { createRoot } from 'https://esm.sh/react-dom@18.3.1/client';
import { html } from './utils/html.js';
import { App } from './App.js';

const rootElement = document.getElementById('root');
if (rootElement) {
  createRoot(rootElement).render(html`<${App} />`);
}
