import {createRoot} from 'react-dom/client';
import '@flaticon/flaticon-uicons/css/regular/rounded.css';
import App from './App.tsx';
import './index.css';
import {initDesignVersion} from './preview/designVersion';
import {isNativeCapacitor} from './lib/capacitor';

declare global {
  interface Window {
    __markAppMounted?: () => void;
    __reportBootError?: (err: unknown) => void;
  }
}

try {
  initDesignVersion();
  const rootEl = document.getElementById('root');
  if (!rootEl) throw new Error('Missing #root element');
  createRoot(rootEl).render(<App />);
  window.__markAppMounted?.();
} catch (err) {
  window.__reportBootError?.(err);
  throw err;
}

if (
  typeof window !== 'undefined' &&
  !isNativeCapacitor() &&
  (window.location.protocol === 'https:' || window.location.protocol === 'http:') &&
  'serviceWorker' in navigator
) {
  if (import.meta.env.DEV) {
    void navigator.serviceWorker
      .getRegistrations()
      .then((registrations) => Promise.all(registrations.map((r) => r.unregister())))
      .catch(() => {});
  } else {
    void import('virtual:pwa-register')
      .then(({registerSW}) => {
        registerSW({immediate: false});
      })
      .catch(() => {});
  }
}
