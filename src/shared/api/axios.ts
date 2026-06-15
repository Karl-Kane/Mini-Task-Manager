import axios from 'axios';

/**
 * Shared Axios instance. Base URL points at the mock REST API that MSW
 * intercepts both in the browser (dev/prod demo) and in tests (node server).
 */
export const api = axios.create({
  baseURL: '/api',
  headers: { 'Content-Type': 'application/json' },
});

/** Normalize errors so the UI layer always gets a readable message. */
export interface ApiError {
  message: string;
  status?: number;
}

api.interceptors.response.use(
  (response) => response,
  (error) => {
    const status = error.response?.status as number | undefined;
    const message =
      error.response?.data?.message ??
      error.message ??
      'Неизвестная ошибка запроса';
    return Promise.reject<ApiError>({ message, status });
  },
);
