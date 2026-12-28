import { client } from './generated/client.gen'

const SAFE_METHODS = new Set(['GET', 'HEAD', 'OPTIONS', 'TRACE'])

function readCookie(name: string): string | undefined {
  const prefix = `${name}=`
  for (const part of document.cookie.split('; ')) {
    if (part.startsWith(prefix)) return decodeURIComponent(part.slice(prefix.length))
  }
  return undefined
}

// Django's CSRF protection: unsafe requests must echo the `csrftoken` cookie in
// the X-CSRFToken header. Mobile clients use bearer tokens and skip this.
client.interceptors.request.use((request) => {
  if (!SAFE_METHODS.has(request.method)) {
    const token = readCookie('csrftoken')
    if (token) request.headers.set('X-CSRFToken', token)
  }
  return request
})

export { client }
