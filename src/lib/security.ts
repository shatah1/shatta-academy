// Small helpers to reduce XSS risk in a front-end demo.
// Important: real protection also requires server-side validation, output encoding, CSP, and secure headers.

export function safeText(input: unknown): string {
  if (input === null || input === undefined) return ''
  return String(input)
}

export function isValidEmail(email: string) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)
}

export function normalizeQuery(q: string) {
  return q.trim().toLowerCase()
}
