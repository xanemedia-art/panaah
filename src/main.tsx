import { StrictMode } from 'react';
import { createRoot, hydrateRoot } from 'react-dom/client';
import App from './App';
import { normalizePathname } from './seo/routeMeta';
import './styles/kriday.css';

const rootElement = document.getElementById('root')!;
const appTree = (
  <StrictMode>
    <App />
  </StrictMode>
);

const prerenderedPath = rootElement
  .querySelector('main')
  ?.getAttribute('data-prerender-path');
const currentPath = normalizePathname(window.location.pathname);

if (
  rootElement.hasChildNodes() &&
  rootElement.firstElementChild !== null &&
  prerenderedPath === currentPath
) {
  hydrateRoot(rootElement, appTree);
} else {
  createRoot(rootElement).render(appTree);
}
