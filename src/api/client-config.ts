import type { CreateClientConfig } from './generated/client.gen'

// Runtime config for the generated client. The web app is served from the same
// origin as the API (nginx in production, the Vite proxy in development), so the
// base URL is empty and the session travels in an HttpOnly cookie.
export const createClientConfig: CreateClientConfig = (config) => ({
  ...config,
  baseUrl: import.meta.env.VITE_API_BASE_URL ?? '',
  credentials: 'include',
})
