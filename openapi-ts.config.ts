import { defineConfig } from '@hey-api/openapi-ts'

// The OpenAPI schema is the contract with the Django Ninja backend.
// `npm run api:pull` refreshes openapi/openapi.json from a running backend;
// `npm run api:generate` rebuilds the typed client from that snapshot.
// OPENAPI_INPUT overrides the source (a file path or URL).
export default defineConfig({
  input: process.env.OPENAPI_INPUT ?? './openapi/openapi.json',
  output: {
    path: './src/api/generated',
  },
  plugins: [
    {
      name: '@hey-api/client-fetch',
      runtimeConfigPath: './src/api/client-config.ts',
    },
    '@hey-api/typescript',
    '@hey-api/sdk',
    '@tanstack/react-query',
  ],
})
