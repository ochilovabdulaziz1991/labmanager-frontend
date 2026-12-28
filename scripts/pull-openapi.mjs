// Downloads the OpenAPI schema from a running backend into openapi/openapi.json.
// Usage: npm run api:pull [-- <url>]   (default http://localhost:8000/api/v1/openapi.json)
import { writeFile } from 'node:fs/promises'

const url = process.argv[2] ?? process.env.OPENAPI_URL ?? 'http://localhost:8000/api/v1/openapi.json'
const target = new URL('../openapi/openapi.json', import.meta.url)

const res = await fetch(url)
if (!res.ok) {
  console.error(`Failed to fetch ${url}: ${res.status} ${res.statusText}`)
  process.exit(1)
}
const schema = await res.json()
await writeFile(target, JSON.stringify(schema, null, 2) + '\n')
console.log(`Saved ${url} -> openapi/openapi.json`)
