import { uid, type DB } from './storage'

export function getCurrentUser(db: DB) {
  return db.users.find((u) => u.id === db.auth.currentUserId) ?? null
}

// Demo-only "Google" login (no OAuth). Production requires server-side OAuth.
export function demoGoogleSignIn(db: DB, setDB: (next: DB) => void) {
  const googleUser = {
    id: uid('user'),
    name: 'Google User',
    email: `google.user.${Math.random().toString(16).slice(2)}@gmail.com`,
    passwordHash: 'google-oauth-demo',
    role: 'student' as const,
    createdAt: Date.now(),
  }

  const next: DB = {
    ...db,
    users: [...db.users, googleUser],
    auth: { currentUserId: googleUser.id },
  }
  setDB(next)
  return googleUser
}
