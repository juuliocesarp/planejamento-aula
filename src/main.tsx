import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import '@fontsource-variable/fraunces/full.css';
import '@fontsource/ibm-plex-sans/400.css';
import '@fontsource/ibm-plex-sans/500.css';
import '@fontsource/ibm-plex-sans/600.css';
import '@fontsource/ibm-plex-sans/400-italic.css';
import '@fontsource/ibm-plex-mono/400.css';
import '@fontsource/kalam/latin-400.css';
import '@fontsource/kalam/latin-700.css';
import '@fontsource/atkinson-hyperlegible/latin-400.css';
import '@fontsource/atkinson-hyperlegible/latin-700.css';
import '@fontsource/atkinson-hyperlegible/latin-400-italic.css';
import './design-system/estilos/index.css';
import './pages/estilos/index.css';
import App from './App';
import { STAGE } from './ambiente';
import { StoreProvider } from './store/store';

if (STAGE) document.title = '[TESTE] ' + document.title;

// Refração do vidro: só o Chromium aplica filtro SVG em backdrop-filter.
// Nos outros navegadores o vidro continua com desfoque, reflexo e brilho.
const marcas = (navigator as Navigator & { userAgentData?: { brands: { brand: string }[] } }).userAgentData?.brands ?? [];
if (marcas.some((m) => /Chromium/.test(m.brand)) && !matchMedia('(prefers-reduced-transparency: reduce)').matches) document.documentElement.classList.add('vidro-refrata');

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <StoreProvider>
      <App />
    </StoreProvider>
  </StrictMode>,
);
