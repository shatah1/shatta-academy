import { Link } from 'react-router-dom'
import { Badge, Button, Card, Select } from '../components/ui'
import { safeText } from '../lib/security'
import { type DB, type Difficulty } from '../lib/storage'
import { useMemo, useState } from 'react'

const tones: Record<Difficulty, 'green' | 'blue' | 'amber'> = {
  Beginner: 'green',
  Intermediate: 'blue',
  Advanced: 'amber',
}

export default function Courses({ db }: { db: DB }) {
  const [difficulty, setDifficulty] = useState<Difficulty | 'All'>('All')
  const [q, setQ] = useState('')

  const list = useMemo(() => {
    const qq = q.trim().toLowerCase()
    return db.courses
      .filter((c) => (difficulty === 'All' ? true : c.difficulty === difficulty))
      .filter((c) => {
        if (!qq) return true
        return (
          c.title.toLowerCase().includes(qq) ||
          c.description.toLowerCase().includes(qq) ||
          c.tags.some((t) => t.toLowerCase().includes(qq))
        )
      })
      .sort((a, b) => b.createdAt - a.createdAt)
  }, [db, difficulty, q])

  return (
    <div className="space-y-5">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <div className="text-2xl font-extrabold">الأكاديمية</div>
          <div className="text-sm text-white/60">كورسات منظمة حسب المستوى مع دروس نصية/فيديو.</div>
        </div>
        <div className="flex flex-col gap-2 sm:flex-row sm:items-center">
          <input
            value={q}
            onChange={(e) => setQ(safeText(e.target.value))}
            placeholder="بحث داخل الكورسات..."
            className="w-full rounded-xl border border-white/10 bg-black/20 px-4 py-2 text-sm text-white placeholder:text-white/40 outline-none focus-visible:ring-2 focus-visible:ring-red-500/60 sm:w-[260px]"
          />
          <Select value={difficulty} onChange={(e) => setDifficulty(e.target.value as Difficulty | 'All')}>
            <option value="All">All levels</option>
            <option value="Beginner">Beginner</option>
            <option value="Intermediate">Intermediate</option>
            <option value="Advanced">Advanced</option>
          </Select>
        </div>
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        {list.map((c) => (
          <Card key={c.id} className="p-5">
            <div className="flex items-start justify-between gap-3">
              <div>
                <div className="text-lg font-extrabold">{c.title}</div>
                <div className="mt-1 text-sm text-white/70">{c.description}</div>
              </div>
              <Badge tone={tones[c.difficulty]}>{c.difficulty}</Badge>
            </div>
            <div className="mt-4 flex flex-wrap gap-2">
              {c.tags.map((t) => (
                <Badge key={t}>{t}</Badge>
              ))}
            </div>
            <div className="mt-5 flex items-center justify-between">
              <div className="text-xs text-white/60">Lessons: {c.lessons.length}</div>
              <Link to={`/courses/${c.id}`}>
                <Button variant="ghost">عرض التفاصيل</Button>
              </Link>
            </div>
          </Card>
        ))}
      </div>
    </div>
  )
}
