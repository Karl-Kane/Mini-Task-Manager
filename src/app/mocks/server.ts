import { setupServer } from 'msw/node';
import { handlers } from './handlers';

/** MSW server used by Vitest (node environment). */
export const server = setupServer(...handlers);
