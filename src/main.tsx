import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { App } from '@/app/App';
import { startMockWorker } from '@/app/mocks/browser';

// Always start the mock API: this app has no real backend, so the worker
// must run in dev, in the production demo build, and on Vercel.
async function bootstrap() {
  await startMockWorker();
  createRoot(document.getElementById('root')!).render(
    <StrictMode>
      <App />
    </StrictMode>,
  );
}

void bootstrap();
