import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { KcPage } from './kc.gen';
import './index.css';

// Local preview (`npm run dev`): a mock Keycloak context, e.g. /?page=login.ftl&error=1
if (import.meta.env.DEV && !window.kcContext) {
  const { mockContext } = await import('./login/mock');
  window.kcContext = mockContext(new URLSearchParams(window.location.search));
}

createRoot(document.getElementById('root')!).render(
  <StrictMode>{window.kcContext ? <KcPage kcContext={window.kcContext} /> : <p>No Keycloak context.</p>}</StrictMode>,
);
