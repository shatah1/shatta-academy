import { sha256 } from './storage'

// Admin credentials are configured at build time.
// In production you must NOT ship admin secrets to the client.
// This exists only for the front-end demo requested.

type AdminConfig = {
  username: string
  passwordHash: string
  secretPath: string
}

function required(name: string, fallback?: string) {
  const v = (import.meta as any).env?.[name] as string | undefined
  return (v && v.trim()) || fallback || ''
}

export const ADMIN_SECRET_PATH = required('VITE_ADMIN_SECRET_PATH', 'control-room')
export const ADMIN_USERNAME = required('VITE_ADMIN_USERNAME', 'shatahvipadmin1vip')
// For convenience we allow either VITE_ADMIN_PASSWORD_HASH or VITE_ADMIN_PASSWORD.
const ADMIN_PASSWORD_HASH = required('VITE_ADMIN_PASSWORD_HASH', '')
const ADMIN_PASSWORD = required('VITE_ADMIN_PASSWORD', '')

export async function getAdminConfig(): Promise<AdminConfig> {
  if (ADMIN_PASSWORD_HASH) {
    return { username: ADMIN_USERNAME, passwordHash: ADMIN_PASSWORD_HASH, secretPath: ADMIN_SECRET_PATH }
  }
  if (!ADMIN_PASSWORD) {
    // last resort (demo), deterministic but not secure
    const h = await sha256('ahmedAHMED123@@3')
    return { username: ADMIN_USERNAME, passwordHash: h, secretPath: ADMIN_SECRET_PATH }
  }
  const h = await sha256(ADMIN_PASSWORD)
  return { username: ADMIN_USERNAME, passwordHash: h, secretPath: ADMIN_SECRET_PATH }
}
