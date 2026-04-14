import { Download, Monitor, Terminal } from 'lucide-react'
import { useMemo, useState } from 'react'
import { Badge, Card } from '../components/ui'
import { normalizeQuery, safeText } from '../lib/security'
import { type DB, type OSType } from '../lib/storage'

const tone: Record<OSType, 'neutral' | 'blue' | 'green' | 'amber' | 'red'> = {
  Linux: 'green',
  Windows: 'blue',
  macOS: 'neutral',
  'Cross-platform': 'amber',
}

export default function Tools({ db }: { db: DB }) {
  const [q, setQ] = useState('')
  const currentUser = useMemo(() => db.users.find((u) => u.id === db.auth.currentUserId) ?? null, [db])

  const list = useMemo(() => {
    const qq = normalizeQuery(q)
    if (!qq) return db.tools
    return db.tools.filter(
      (t) =>
        t.name.toLowerCase().includes(qq) ||
        t.description.toLowerCase().includes(qq) ||
        t.os.some((o) => o.toLowerCase().includes(qq)),
    )
  }, [db, q])

  return (
    <div className="space-y-5">
      <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <div className="text-2xl font-extrabold">Shatta Tools</div>
          <div className="text-sm text-white/60">تحميل وشرح أدوات الهكر الأخلاقي مع أنظمة التشغيل المتوافقة.</div>
        </div>
        <input
          value={q}
          onChange={(e) => setQ(safeText(e.target.value))}
          placeholder="بحث: nmap, wireshark..."
          className="w-full rounded-xl border border-white/10 bg-black/20 px-4 py-2 text-sm text-white placeholder:text-white/40 outline-none focus-visible:ring-2 focus-visible:ring-red-500/60 sm:w-[320px]"
        />
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        {list.map((t) => (
          <Card key={t.id} className="p-5" id={t.id}>
            <div className="flex items-start justify-between gap-3">
              <div>
                <div className="text-lg font-extrabold">{t.name}</div>
                <div className="mt-1 text-sm text-white/70">{t.description}</div>
              </div>
              <div className="grid h-10 w-10 place-items-center rounded-2xl bg-white/5 ring-1 ring-white/10">
                <Terminal className="h-5 w-5 text-red-200" />
              </div>
            </div>

            <div className="mt-4 flex flex-wrap gap-2">
              {t.os.map((os) => (
                <Badge key={os} tone={tone[os]}>
                  {os}
                </Badge>
              ))}
            </div>

            {currentUser ? (
              <a
                className="mt-5 inline-flex items-center gap-2 rounded-xl border border-white/10 bg-white/5 px-3 py-2 text-sm font-semibold hover:bg-white/10"
                href={t.url}
                target="_blank"
                rel="noreferrer"
              >
                <Download className="h-4 w-4" />
                تحميل
              </a>
            ) : (
              <div className="mt-5 rounded-2xl border border-red-500/20 bg-red-500/10 p-3 text-sm text-white/75">
                لفتح رابط التحميل يجب تسجيل الدخول.
              </div>
            )}

            <div className="mt-4 grid gap-2 rounded-2xl border border-white/10 bg-black/20 p-4 text-xs text-white/70">
              <div className="flex items-center gap-2">
                <Monitor className="h-4 w-4" />
                <span>نصيحة: استخدم VM (مثل VirtualBox) ونطاق اختبار مُصرح به.</span>
              </div>
            </div>
          </Card>
        ))}
      </div>
    </div>
  )
}
