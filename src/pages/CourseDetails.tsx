import { useMemo, useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { Badge, Button, Card } from '../components/ui'
import { type DB } from '../lib/storage'

export default function CourseDetails({ db }: { db: DB }) {
  const { id } = useParams()
  const navigate = useNavigate()
  const course = useMemo(() => db.courses.find((c) => c.id === id) ?? null, [db, id])
  const [activeLessonId, setActiveLessonId] = useState<string | null>(null)
  const currentUser = useMemo(() => db.users.find((u) => u.id === db.auth.currentUserId) ?? null, [db])

  const lesson = useMemo(() => {
    if (!course) return null
    const targetId = activeLessonId ?? course.lessons[0]?.id ?? null
    return course.lessons.find((l) => l.id === targetId) ?? null
  }, [course, activeLessonId])

  if (!course) {
    return (
      <Card className="p-5">
        <div className="text-lg font-extrabold">الكورس غير موجود</div>
        <div className="mt-2 text-sm text-white/70">تحقق من الرابط.</div>
        <div className="mt-4">
          <Button variant="ghost" onClick={() => navigate('/courses')}>
            رجوع
          </Button>
        </div>
      </Card>
    )
  }

  return (
    <div className="grid gap-4 lg:grid-cols-12">
      <div className="lg:col-span-4">
        <Card className="p-4">
          <div className="flex items-start justify-between gap-3">
            <div>
              <div className="text-lg font-extrabold">{course.title}</div>
              <div className="mt-1 text-sm text-white/70">{course.description}</div>
            </div>
            <Badge tone="red">{course.difficulty}</Badge>
          </div>

          <div className="mt-4 text-xs font-semibold text-white/60">الدروس</div>
          <div className="mt-2 space-y-2">
            {course.lessons.map((l, idx) => (
              <button
                key={l.id}
                onClick={() => setActiveLessonId(l.id)}
                className={`w-full rounded-xl border px-3 py-2 text-left text-sm transition outline-none focus-visible:ring-2 focus-visible:ring-red-500/60 ${
                  lesson?.id === l.id ? 'border-red-500/40 bg-red-500/15' : 'border-white/10 bg-white/5 hover:bg-white/10'
                }`}
              >
                <div className="font-semibold">
                  {idx + 1}. {l.title}
                </div>
                <div className="text-xs text-white/60">{l.type === 'video' ? 'Video lesson' : 'Text lesson'}</div>
              </button>
            ))}
          </div>
        </Card>
      </div>

      <div className="lg:col-span-8">
        <Card className="p-5">
          <div className="flex items-center justify-between gap-3">
            <div>
              <div className="text-xs font-semibold text-white/60">الدرس</div>
              <div className="text-xl font-extrabold">{lesson?.title}</div>
            </div>
            <Button variant="ghost" onClick={() => navigate('/courses')}>
              كل الكورسات
            </Button>
          </div>

          {!currentUser ? (
            <div className="mt-4 rounded-2xl border border-red-500/20 bg-red-500/10 p-4">
              <div className="text-sm font-bold">Preview</div>
              <div className="mt-1 text-sm text-white/75">
                يمكنك مشاهدة العنوان والوصف كمعاينة. لفتح محتوى الدروس بالكامل يجب تسجيل الدخول.
              </div>
              <div className="mt-4">
                <Button onClick={() => navigate('/login')}>تسجيل الدخول لعرض المحتوى</Button>
              </div>
            </div>
          ) : (
            <div className="mt-4 rounded-2xl border border-white/10 bg-black/20 p-4">
              {lesson?.type === 'video' && lesson.videoUrl ? (
                <div className="space-y-3">
                  <div className="text-sm text-white/70">Video URL:</div>
                  <a
                    className="text-sm font-semibold text-red-200 hover:text-red-100"
                    href={lesson.videoUrl}
                    target="_blank"
                    rel="noreferrer"
                  >
                    {lesson.videoUrl}
                  </a>
                </div>
              ) : (
                <p className="whitespace-pre-wrap text-sm leading-relaxed text-white/80">{lesson?.content}</p>
              )}
            </div>
          )}

          <div className="mt-4 rounded-2xl border border-red-500/20 bg-red-500/10 p-4 text-xs text-white/70">
            تذكير أخلاقي: جميع التجارب يجب أن تكون ضمن نطاق مصرح به فقط (Authorized scope). أي استخدام غير مصرح به مخالف للقانون.
          </div>
        </Card>
      </div>
    </div>
  )
}
