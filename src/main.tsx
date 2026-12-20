import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import App from './App';
import { DesktopAuth, isDesktopAuthRoute } from './desktop/DesktopAuth';
import { ErrorBoundary } from './components/ErrorBoundary';
import { ensureFirebase, isFirebaseConfigured } from './lib/firebase';
import './styles/global.css';

const container = document.getElementById('root')!;
const root = createRoot(container);

function renderApp(key: string) {
  root.render(
    <StrictMode>
      <ErrorBoundary key={key}>
        {isDesktopAuthRoute() ? <DesktopAuth /> : <App />}
      </ErrorBoundary>
    </StrictMode>,
  );
}

renderApp('boot');

// Render once Firebase runtime settings are available (or if they were built in).
if (!isFirebaseConfigured) {
  void ensureFirebase().then((ready) => {
    if (ready) renderApp('firebase');
  });
}
