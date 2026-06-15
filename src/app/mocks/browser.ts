import { setupWorker } from 'msw/browser';
import { handlers } from './handlers';

export const worker = setupWorker(...handlers);

/** Starts the mock service worker. Call once before rendering the app. */
export async function startMockWorker() {
  await worker.start({
    onUnhandledRequest: 'bypass',
    serviceWorker: {
      // Respect Vite base path so the worker resolves on Vercel/subpaths.
      url: `${import.meta.env.BASE_URL}mockServiceWorker.js`,
    },
  });
}
