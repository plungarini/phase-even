import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import App from './App';
import './debug/logs';
// Bundled with the app: the Even app blocks requests to origins app.json does not allow.
import '@fontsource/dm-serif-display/latin-400.css';
import '@fontsource/dm-serif-display/latin-400-italic.css';
import '@fontsource/ibm-plex-sans/latin-400.css';
import '@fontsource/ibm-plex-sans/latin-600.css';
import '@fontsource/jetbrains-mono/latin-400.css';
import './styles/toolkit.css';
import './styles/base.css';
import './styles/glass.css';
import './glasses-main';

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
