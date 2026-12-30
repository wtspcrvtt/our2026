import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';

// Шрифты подключаются локально (woff2 из пакета), без внешних CDN в рантайме.
import '@fontsource/playfair-display/500.css';
import '@fontsource/playfair-display/600.css';
import '@fontsource/caveat/400.css';
import '@fontsource/caveat/600.css';
import '@fontsource/pt-serif/400.css';
import '@fontsource/pt-serif/700.css';

import './styles/base.css';
import './styles/book.css';
import './styles/chapter.css';

import App from './App';

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
);