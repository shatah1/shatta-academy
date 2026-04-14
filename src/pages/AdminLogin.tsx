import { useMemo, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Button, Card, Input } from '../components/ui'
import { safeText } from '../lib/security'
import { getAdminConfig } from '../lib/admin'
import { uid, type DB } from '../lib/storage'

export default function AdminLogin({ db, setDB }: { db: DB; setDB: (next: DB) => void }) {
  const navigate = useNavigate()
  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState<string | null>(null)
  const [loading, setLoading] = useState(false)

  const canSubmit = useMemo(() => username.trim().length >= 2 && password.length >= 6, [username, password])

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault()
    setError(null)
    setLoading(true)
    try {
      const cfg = await getAdminConfig()
      const u = username.trim()
      if (u !== cfg.username) {
        console.debug('[admin-login] username mismatch', { given: u, expected: cfg.username })
        setError('بيانات الدخول غير صحيحة.')
        return
      }
      // Compare hashes (hash computed inside getAdminConfig)
      const givenHash = await (await import('../lib/storage')).sha256(password)
      console.debug('[admin-login] hash compare', { givenHash, expectedHash: cfg.passwordHash })
      if (givenHash !== cfg.passwordHash) {
        setError('بيانات الدخول غير صحيحة.')
        return
      }

      // Ensure only one admin user exists in the DB (front-end demo)
      const adminId = uid('admin')
      const next: DB = {
        ...db,
        users: [
          {
            id: adminId,
            name: 'Admin',
            email: `${cfg.username}@local.admin`,
            passwordHash: cfg.passwordHash,
            role: 'admin',
            createdAt: Date.now(),
          },
          // Keep only non-admin users
          ...db.users.filter((u) => u.role !== 'admin'),
        ],
        auth: { currentUserId: adminId },
      }
      setDB(next)
      navigate('/admin')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="mx-auto max-w-md">
      <Card className="p-5">
        <div className="text-xl font-extrabold">Admin Access</div>
        <div className="mt-1 text-sm text-white/60">تسجيل دخول الإدارة (مسار مخفي).</div>

        <form onSubmit={onSubmit} className="mt-5 space-y-3">
          <div>
            <label className="text-xs font-semibold text-white/60">Username</label>
            <Input value={username} onChange={(e) => setUsername(safeText(e.target.value))} placeholder="admin" />
          </div>
          <div>
            <label className="text-xs font-semibold text-white/60">Password</label>
            <Input type="password" value={password} onChange={(e) => setPassword(safeText(e.target.value))} placeholder="••••••••" />
          </div>

          {error && <div className="rounded-xl border border-red-500/30 bg-red-500/10 p-3 text-sm text-red-100">{error}</div>}

          <Button type="submit" disabled={!canSubmit || loading} className="w-full">
            {loading ? '...' : 'دخول الإدارة'}
          </Button>
        </form>

        <div className="mt-4 rounded-2xl border border-red-500/20 bg-red-500/10 p-4 text-xs text-white/70">
          تنبيه: هذا تسجيل دخول إداري داخل الواجهة فقط (Demo). في الإنتاج يجب أن تكون الإدارة عبر Back-end مع 2FA وIP allowlist.
        </div>
      </Card>
    </div>
  )
}
