import { Check, Bell } from 'lucide-react'
import { Button, Card } from '../components/ui'
import { formatDate } from '../lib/format'
import { type DB } from '../lib/storage'

export default function Notifications({ db, setDB }: { db: DB; setDB: (next: DB) => void }) {
  const list = [...db.notifications].sort((a, b) => b.createdAt - a.createdAt)

  return (
    <div className="space-y-5">
      <div className="flex items-end justify-between gap-3">
        <div>
          <div className="text-2xl font-extrabold">الإشعارات</div>
          <div className="text-sm text-white/60">تنبيه عند إضافة كورس/أداة/كتاب جديد.</div>
        </div>
        <Button
          variant="ghost"
          onClick={() => {
            setDB({
              ...db,
              notifications: db.notifications.map((n) => ({ ...n, read: true })),
            })
          }}
        >
          <Check className="h-4 w-4" />
          تعليم الكل كمقروء
        </Button>
      </div>

      <div className="space-y-3">
        {list.map((n) => (
          <Card key={n.id} className="p-4">
            <div className="flex items-start justify-between gap-3">
              <div className="flex items-start gap-3">
                <div className="grid h-10 w-10 place-items-center rounded-2xl bg-white/5 ring-1 ring-white/10">
                  <Bell className="h-5 w-5 text-red-200" />
                </div>
                <div>
                  <div className="text-sm font-bold">{n.title}</div>
                  <div className="text-xs text-white/60">{formatDate(n.createdAt)}</div>
                </div>
              </div>
              {!n.read && <span className="h-2.5 w-2.5 rounded-full bg-red-400" />}
            </div>
          </Card>
        ))}
        {list.length === 0 && (
          <Card className="p-5">
            <div className="text-sm text-white/70">لا توجد إشعارات بعد.</div>
          </Card>
        )}
      </div>
    </div>
  )
}
