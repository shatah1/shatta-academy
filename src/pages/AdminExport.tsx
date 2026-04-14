import { useMemo, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Button, Card, Textarea } from '../components/ui'
import { type DB } from '../lib/storage'

export default function AdminExport({ db }: { db: DB }) {
  const navigate = useNavigate()
  const currentUser = useMemo(() => db.users.find((u) => u.id === db.auth.currentUserId) ?? null, [db])
  const [copied, setCopied] = useState(false)

  if (!currentUser || currentUser.role !== 'admin') {
    return (
      <Card className="p-5">
        <div className="text-lg font-extrabold">غير مصرح</div>
        <div className="mt-2 text-sm text-white/70">هذه الصفحة متاحة للمدير فقط.</div>
      </Card>
    )
  }

  const json = useMemo(() => JSON.stringify(db, null, 2), [db])

  return (
    <div className="space-y-4">
      <div className="flex items-end justify-between gap-3">
        <div>
          <div className="text-2xl font-extrabold">تصدير البيانات (Demo)</div>
          <div className="text-sm text-white/60">انسخ هذه البيانات لاستيرادها في جهاز/متصفح آخر.</div>
        </div>
        <Button variant="ghost" onClick={() => navigate('/admin')}>
          رجوع للوحة التحكم
        </Button>
      </div>

      <Card className="p-5">
        <div className="text-sm font-bold">DB JSON</div>
        <div className="mt-3">
          <Textarea value={json} readOnly rows={18} className="font-mono text-xs" />
        </div>
        <div className="mt-3 flex flex-wrap gap-2">
          <Button
            onClick={async () => {
              await navigator.clipboard.writeText(json)
              setCopied(true)
              setTimeout(() => setCopied(false), 1200)
            }}
          >
            {copied ? 'تم النسخ' : 'نسخ'}
          </Button>
        </div>
      </Card>

      <Card className="p-5">
        <div className="text-sm font-bold">لماذا لا تظهر البيانات على جهاز آخر؟</div>
        <p className="mt-2 text-sm text-white/70">
          النسخة الحالية تخزن البيانات في LocalStorage داخل المتصفح فقط. لذلك كل جهاز/متصفح لديه نسخة مختلفة.
          للحصول على مزامنة حقيقية بين الأجهزة نحتاج Back-end + Database.
        </p>
      </Card>
    </div>
  )
}
