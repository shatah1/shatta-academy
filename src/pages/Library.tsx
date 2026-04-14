import { BookDown, FileText } from 'lucide-react'
import { useMemo, useState } from 'react'
import { Badge, Card } from '../components/ui'
import { normalizeQuery, safeText } from '../lib/security'
import { type DB } from '../lib/storage'

export default function Library({ db }: { db: DB }) {
  const [q, setQ] = useState('')
  const currentUser = useMemo(() => db.users.find((u) => u.id === db.auth.currentUserId) ?? null, [db])

  const list = useMemo(() => {
    const qq = normalizeQuery(q)
    if (!qq) return db.library
    return db.library.filter((b) => b.title.toLowerCase().includes(qq) || b.description.toLowerCase().includes(qq))
  }, [db, q])

  return (
    <div className="space-y-5">
      <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <div className="text-2xl font-extrabold">Cyber Library</div>
          <div className="text-sm text-white/60">كتب ومراجع PDF وروابط رسمية.</div>
        </div>
        <input
          value={q}
          onChange={(e) => setQ(safeText(e.target.value))}
          placeholder="بحث داخل المكتبة..."
          className="w-full rounded-xl border border-white/10 bg-black/20 px-4 py-2 text-sm text-white placeholder:text-white/40 outline-none focus-visible:ring-2 focus-visible:ring-red-500/60 sm:w-[320px]"
        />
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        {list.map((b) => (
          <Card key={b.id} className="p-5" id={b.id}>
            <div className="flex items-start justify-between gap-3">
              <div>
                <div className="text-lg font-extrabold">{b.title}</div>
                <div className="mt-1 text-sm text-white/70">{b.description}</div>
              </div>
              <div className="grid h-10 w-10 place-items-center rounded-2xl bg-white/5 ring-1 ring-white/10">
                <FileText className="h-5 w-5 text-red-200" />
              </div>
            </div>

            <div className="mt-4 flex flex-wrap gap-2">
              <Badge>PDF/Resource</Badge>
              <Badge tone="red">Verified links only</Badge>
            </div>

            {currentUser ? (
              <a
                className="mt-5 inline-flex items-center gap-2 rounded-xl border border-white/10 bg-white/5 px-3 py-2 text-sm font-semibold hover:bg-white/10"
                href={b.url}
                target="_blank"
                rel="noreferrer"
              >
                <BookDown className="h-4 w-4" />
                فتح / تحميل
              </a>
            ) : (
              <div className="mt-5 rounded-2xl border border-red-500/20 bg-red-500/10 p-3 text-sm text-white/75">
                لفتح/تحميل المرجع يجب تسجيل الدخول.
              </div>
            )}
          </Card>
        ))}
      </div>
    </div>
  )
}
