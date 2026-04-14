import { useMemo, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { Button, Card, Input } from '../components/ui'
import { isValidEmail, safeText } from '../lib/security'
import { sha256, uid, type DB } from '../lib/storage'

export default function Signup({ db, setDB }: { db: DB; setDB: (next: DB) => void }) {
  const navigate = useNavigate()
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState<string | null>(null)
  const [loading, setLoading] = useState(false)

  const canSubmit = useMemo(
    () => name.trim().length >= 2 && isValidEmail(email) && password.length >= 6,
    [name, email, password],
  )

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault()
    setError('التسجيل متوقف في النسخة الحالية. المنصة حالياً للعرض (مشاهدة المحتوى) فقط.')
  }

  return (
    <div className="mx-auto max-w-md">
      <Card className="p-5">
        <div className="text-xl font-extrabold">إنشاء حساب</div>
        <div className="mt-1 text-sm text-white/60">ابدأ رحلتك في الأمن السيبراني.</div>

        <form onSubmit={onSubmit} className="mt-5 space-y-3">
          <div>
            <label className="text-xs font-semibold text-white/60">Name</label>
            <Input value={name} onChange={(e) => setName(safeText(e.target.value))} placeholder="Your name" />
          </div>
          <div>
            <label className="text-xs font-semibold text-white/60">Email</label>
            <Input value={email} onChange={(e) => setEmail(safeText(e.target.value))} placeholder="name@domain.com" />
          </div>
          <div>
            <label className="text-xs font-semibold text-white/60">Password</label>
            <Input type="password" value={password} onChange={(e) => setPassword(safeText(e.target.value))} placeholder="min 6 chars" />
          </div>
          {error && <div className="rounded-xl border border-red-500/30 bg-red-500/10 p-3 text-sm text-red-100">{error}</div>}
          <Button type="submit" disabled={!canSubmit || loading} className="w-full">
            {loading ? '...' : 'إنشاء'}
          </Button>
        </form>

        <div className="mt-4 text-sm text-white/70">
          لديك حساب بالفعل؟{' '}
          <Link className="font-semibold text-red-200 hover:text-red-100" to="/login">
            تسجيل الدخول
          </Link>
        </div>
      </Card>
    </div>
  )
}
