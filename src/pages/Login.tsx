import { useMemo, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { Button, Card, Input } from '../components/ui'
import { isValidEmail, safeText } from '../lib/security'
import { sha256, type DB } from '../lib/storage'
import { demoGoogleSignIn } from '../lib/auth'

export default function Login({ db, setDB }: { db: DB; setDB: (next: DB) => void }) {
  const navigate = useNavigate()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState<string | null>(null)
  const [loading, setLoading] = useState(false)

  const canSubmit = useMemo(() => isValidEmail(email) && password.length >= 6, [email, password])

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault()
    setError(null)
    setLoading(true)
    try {
      const hash = await sha256(password)
      const user = db.users.find((u) => u.email.toLowerCase() === email.toLowerCase() && u.passwordHash === hash)
      if (!user) {
        setError('بيانات الدخول غير صحيحة.')
        return
      }
      setDB({ ...db, auth: { currentUserId: user.id } })
      navigate(user.role === 'admin' ? '/admin' : '/courses')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="mx-auto max-w-md">
      <Card className="p-5">
        <div className="text-xl font-extrabold">تسجيل الدخول</div>
        <div className="mt-1 text-sm text-white/60">أدخل بياناتك للوصول للمنصة.</div>

        <div className="mt-4">
          <Button
            variant="ghost"
            className="w-full justify-center"
            onClick={() => {
              demoGoogleSignIn(db, setDB)
              navigate('/courses')
            }}
          >
            Sign in with Google (Demo)
          </Button>
        </div>

        <div className="my-4 flex items-center gap-3">
          <div className="h-px flex-1 bg-white/10" />
          <div className="text-xs text-white/50">OR</div>
          <div className="h-px flex-1 bg-white/10" />
        </div>

        <form onSubmit={onSubmit} className="mt-5 space-y-3">
          <div>
            <label className="text-xs font-semibold text-white/60">Email</label>
            <Input value={email} onChange={(e) => setEmail(safeText(e.target.value))} placeholder="name@domain.com" />
          </div>
          <div>
            <label className="text-xs font-semibold text-white/60">Password</label>
            <Input type="password" value={password} onChange={(e) => setPassword(safeText(e.target.value))} placeholder="••••••••" />
          </div>
          {error && <div className="rounded-xl border border-red-500/30 bg-red-500/10 p-3 text-sm text-red-100">{error}</div>}
          <Button type="submit" disabled={!canSubmit || loading} className="w-full">
            {loading ? '...' : 'دخول'}
          </Button>
        </form>

        <div className="mt-4 text-sm text-white/70">
          ليس لديك حساب؟{' '}
          <Link className="font-semibold text-red-200 hover:text-red-100" to="/signup">
            إنشاء حساب
          </Link>
        </div>
      </Card>
    </div>
  )
}
