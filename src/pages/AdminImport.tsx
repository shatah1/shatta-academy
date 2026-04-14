import { useMemo, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Button, Card, Textarea } from '../components/ui'
import { type DB } from '../lib/storage'

export default function AdminImport({ db, setDB }: { db: DB; setDB: (next: DB) => void }) {
  const navigate = useNavigate()
  const currentUser = useMemo(() => db.users.find((u) => u.id === db.auth.currentUserId) ?? null, [db])
  const [raw, setRaw] = useState('')
  const [error, setError] = useState<string | null>(null)

  if (!currentUser || currentUser.role !== 'admin') {
    return (
      <Card className="p-5">
        <div className="text-lg font-extrabold">غير مصرح</div>
        <div className="mt-2 text-sm text-white/70">هذه الصفحة متاحة للمدير فقط.</div>
      </Card>
    )
  }

  return (
    <div className="space-y-4">
      <div className="flex items-end justify-between gap-3">
        <div>
          <div className="text-2xl font-extrabold">استيراد البيانات (Demo)</div>
          <div className="text-sm text-white/60">الصق DB JSON هنا لاستيرادها في هذا الجهاز/المتصفح.</div>
        </div>
        <Button variant="ghost" onClick={() => navigate('/admin')}>
          رجوع للوحة التحكم
        </Button>
      </div>

      <Card className="p-5">
        <div className="text-sm font-bold">Paste JSON</div>
        <div className="mt-3">
          <Textarea value={raw} onChange={(e) => setRaw(e.target.value)} rows={18} className="font-mono text-xs" placeholder="{ ... }" />
        </div>
        {error && <div className="mt-3 rounded-xl border border-red-500/30 bg-red-500/10 p-3 text-sm text-red-100">{error}</div>}
        <div className="mt-3 flex flex-wrap gap-2">
          <Button
            onClick={() => {
              setError(null)
              try {
                const parsed = JSON.parse(raw) as DB
                if (!parsed || typeof parsed !== 'object') throw new Error('Invalid JSON')
                if (!Array.isArray(parsed.courses) || !Array.isArray(parsed.tools) || !Array.isArray(parsed.library)) {
                  throw new Error('Invalid DB shape')
                }
                setDB(parsed)
                navigate('/admin')
              } catch (e: any) {
                setError(e?.message || 'فشل الاستيراد')
              }
            }}
          >
            استيراد
          </Button>
        </div>
      </Card>

      <Card className="p-5">
        <div className="text-sm font-bold">ملاحظة</div>
        <p className="mt-2 text-sm text-white/70">
          هذا حل مؤقت للنسخة الديمو. المزامنة التلقائية بين الأجهزة تحتاج Back-end.
        </p>
      </Card>
    </div>
  )
}
