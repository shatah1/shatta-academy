import { useMemo, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Badge, Button, Card, Input, Select, Textarea } from '../components/ui'
import { safeText } from '../lib/security'
import { uid, type DB, type Difficulty, type OSType } from '../lib/storage'

export default function Admin({ db, setDB }: { db: DB; setDB: (next: DB) => void }) {
  const navigate = useNavigate()
  const currentUser = useMemo(() => db.users.find((u) => u.id === db.auth.currentUserId) ?? null, [db])

  const [tab, setTab] = useState<'courses' | 'tools' | 'library'>('courses')

  const [courseTitle, setCourseTitle] = useState('')
  const [courseDesc, setCourseDesc] = useState('')
  const [courseDifficulty, setCourseDifficulty] = useState<Difficulty>('Beginner')
  const [courseTags, setCourseTags] = useState('')

  const [toolName, setToolName] = useState('')
  const [toolDesc, setToolDesc] = useState('')
  const [toolUrl, setToolUrl] = useState('https://')
  const [toolOs, setToolOs] = useState<Record<OSType, boolean>>({
    Linux: true,
    Windows: false,
    macOS: false,
    'Cross-platform': false,
  })

  const [bookTitle, setBookTitle] = useState('')
  const [bookDesc, setBookDesc] = useState('')
  const [bookUrl, setBookUrl] = useState('https://')

  if (!currentUser) {
    return (
      <Card className="p-5">
        <div className="text-lg font-extrabold">مطلوب تسجيل الدخول</div>
        <div className="mt-2 text-sm text-white/70">قم بتسجيل الدخول كـ admin للوصول للوحة التحكم.</div>
        <div className="mt-4">
          <Button onClick={() => navigate('/login')}>تسجيل الدخول</Button>
        </div>
      </Card>
    )
  }

  if (currentUser.role !== 'admin') {
    return (
      <Card className="p-5">
        <div className="text-lg font-extrabold">غير مصرح</div>
        <div className="mt-2 text-sm text-white/70">حسابك لا يمتلك صلاحيات الإدارة.</div>
      </Card>
    )
  }

  function pushNotification(next: DB, type: 'course' | 'tool' | 'book', title: string): DB {
    return {
      ...next,
      notifications: [
        {
          id: uid('notif'),
          type,
          title,
          createdAt: Date.now(),
          read: false,
        },
        ...next.notifications,
      ],
    }
  }

  return (
    <div className="space-y-5">
      <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <div className="text-2xl font-extrabold">لوحة تحكم المدير</div>
          <div className="text-sm text-white/60">إدارة الكورسات والأدوات والكتب — إضافة/حذف (وإشعارات تلقائية).</div>
        </div>
        <div className="flex flex-wrap items-center justify-end gap-2">
          <Button variant="ghost" onClick={() => navigate('/admin/export')}>
            تصدير
          </Button>
          <Button variant="ghost" onClick={() => navigate('/admin/import')}>
            استيراد
          </Button>
          <div className="rounded-2xl border border-white/10 bg-white/5 px-3 py-2 text-xs text-white/70">
            Logged in as <span className="font-mono">{currentUser.email}</span>
          </div>
        </div>
      </div>

      <div className="flex flex-wrap gap-2">
        <Button variant={tab === 'courses' ? 'primary' : 'ghost'} onClick={() => setTab('courses')}>
          كورسات
        </Button>
        <Button variant={tab === 'tools' ? 'primary' : 'ghost'} onClick={() => setTab('tools')}>
          أدوات
        </Button>
        <Button variant={tab === 'library' ? 'primary' : 'ghost'} onClick={() => setTab('library')}>
          مكتبة
        </Button>
      </div>

      {tab === 'courses' && (
        <div className="grid gap-4 lg:grid-cols-12">
          <Card className="p-5 lg:col-span-5">
            <div className="text-lg font-extrabold">إضافة كورس</div>
            <div className="mt-4 space-y-3">
              <div>
                <label className="text-xs font-semibold text-white/60">Title</label>
                <Input value={courseTitle} onChange={(e) => setCourseTitle(safeText(e.target.value))} placeholder="Course title" />
              </div>
              <div>
                <label className="text-xs font-semibold text-white/60">Description</label>
                <Textarea value={courseDesc} onChange={(e) => setCourseDesc(safeText(e.target.value))} placeholder="Short description" rows={4} />
              </div>
              <div className="grid gap-3 sm:grid-cols-2">
                <div>
                  <label className="text-xs font-semibold text-white/60">Difficulty</label>
                  <Select value={courseDifficulty} onChange={(e) => setCourseDifficulty(e.target.value as Difficulty)}>
                    <option value="Beginner">Beginner</option>
                    <option value="Intermediate">Intermediate</option>
                    <option value="Advanced">Advanced</option>
                  </Select>
                </div>
                <div>
                  <label className="text-xs font-semibold text-white/60">Tags (comma)</label>
                  <Input value={courseTags} onChange={(e) => setCourseTags(safeText(e.target.value))} placeholder="Web, OWASP" />
                </div>
              </div>
              <Button
                onClick={() => {
                  if (courseTitle.trim().length < 3) return
                  const nextCourse = {
                    id: uid('course'),
                    title: courseTitle.trim(),
                    description: courseDesc.trim(),
                    difficulty: courseDifficulty,
                    tags: courseTags
                      .split(',')
                      .map((s) => s.trim())
                      .filter(Boolean),
                    lessons: [
                      {
                        id: uid('lesson'),
                        title: 'Lesson 1',
                        type: 'text' as const,
                        content: 'ابدأ بإضافة دروسك من خلال تعديل بيانات الكورس في الإصدار الإنتاجي.',
                      },
                    ],
                    createdAt: Date.now(),
                  }
                  const nextDB = pushNotification(
                    { ...db, courses: [nextCourse, ...db.courses] },
                    'course',
                    `تم إضافة كورس: ${nextCourse.title}`,
                  )
                  setDB(nextDB)
                  setCourseTitle('')
                  setCourseDesc('')
                  setCourseTags('')
                }}
              >
                إضافة
              </Button>
            </div>
          </Card>

          <Card className="p-5 lg:col-span-7">
            <div className="flex items-start justify-between">
              <div>
                <div className="text-lg font-extrabold">الكورسات الحالية</div>
                <div className="text-sm text-white/60">حذف سريع من الواجهة.</div>
              </div>
              <Badge>{db.courses.length}</Badge>
            </div>
            <div className="mt-4 space-y-2">
              {db.courses.map((c) => (
                <div key={c.id} className="flex items-start justify-between gap-3 rounded-2xl border border-white/10 bg-white/5 p-3">
                  <div>
                    <div className="text-sm font-bold">{c.title}</div>
                    <div className="text-xs text-white/60">{c.difficulty} • {c.lessons.length} lessons</div>
                  </div>
                  <Button
                    variant="danger"
                    onClick={() => {
                      setDB({ ...db, courses: db.courses.filter((x) => x.id !== c.id) })
                    }}
                  >
                    حذف
                  </Button>
                </div>
              ))}
            </div>
          </Card>
        </div>
      )}

      {tab === 'tools' && (
        <div className="grid gap-4 lg:grid-cols-12">
          <Card className="p-5 lg:col-span-5">
            <div className="text-lg font-extrabold">إضافة أداة</div>
            <div className="mt-4 space-y-3">
              <div>
                <label className="text-xs font-semibold text-white/60">Name</label>
                <Input value={toolName} onChange={(e) => setToolName(safeText(e.target.value))} placeholder="Tool name" />
              </div>
              <div>
                <label className="text-xs font-semibold text-white/60">Description</label>
                <Textarea value={toolDesc} onChange={(e) => setToolDesc(safeText(e.target.value))} rows={4} placeholder="What does it do?" />
              </div>
              <div>
                <label className="text-xs font-semibold text-white/60">Download URL</label>
                <Input value={toolUrl} onChange={(e) => setToolUrl(safeText(e.target.value))} />
              </div>
              <div>
                <label className="text-xs font-semibold text-white/60">Compatible OS</label>
                <div className="mt-2 grid gap-2">
                  {Object.keys(toolOs).map((k) => {
                    const key = k as OSType
                    return (
                      <label key={key} className="flex items-center justify-between rounded-xl border border-white/10 bg-white/5 px-3 py-2 text-sm">
                        <span>{key}</span>
                        <input
                          type="checkbox"
                          checked={toolOs[key]}
                          onChange={(e) => setToolOs({ ...toolOs, [key]: e.target.checked })}
                        />
                      </label>
                    )
                  })}
                </div>
              </div>
              <Button
                onClick={() => {
                  if (toolName.trim().length < 2) return
                  const os = (Object.keys(toolOs) as OSType[]).filter((k) => toolOs[k])
                  const nextTool = {
                    id: uid('tool'),
                    name: toolName.trim(),
                    description: toolDesc.trim(),
                    os,
                    url: toolUrl.trim(),
                    createdAt: Date.now(),
                  }
                  const nextDB = pushNotification(
                    { ...db, tools: [nextTool, ...db.tools] },
                    'tool',
                    `تم إضافة أداة: ${nextTool.name}`,
                  )
                  setDB(nextDB)
                  setToolName('')
                  setToolDesc('')
                  setToolUrl('https://')
                  setToolOs({ Linux: true, Windows: false, macOS: false, 'Cross-platform': false })
                }}
              >
                إضافة
              </Button>
            </div>
          </Card>

          <Card className="p-5 lg:col-span-7">
            <div className="flex items-start justify-between">
              <div>
                <div className="text-lg font-extrabold">الأدوات الحالية</div>
                <div className="text-sm text-white/60">حذف سريع من الواجهة.</div>
              </div>
              <Badge>{db.tools.length}</Badge>
            </div>
            <div className="mt-4 space-y-2">
              {db.tools.map((t) => (
                <div key={t.id} className="flex items-start justify-between gap-3 rounded-2xl border border-white/10 bg-white/5 p-3">
                  <div>
                    <div className="text-sm font-bold">{t.name}</div>
                    <div className="text-xs text-white/60">{t.os.join(', ')}</div>
                  </div>
                  <Button
                    variant="danger"
                    onClick={() => {
                      setDB({ ...db, tools: db.tools.filter((x) => x.id !== t.id) })
                    }}
                  >
                    حذف
                  </Button>
                </div>
              ))}
            </div>
          </Card>
        </div>
      )}

      {tab === 'library' && (
        <div className="grid gap-4 lg:grid-cols-12">
          <Card className="p-5 lg:col-span-5">
            <div className="text-lg font-extrabold">إضافة كتاب/مرجع</div>
            <div className="mt-4 space-y-3">
              <div>
                <label className="text-xs font-semibold text-white/60">Title</label>
                <Input value={bookTitle} onChange={(e) => setBookTitle(safeText(e.target.value))} placeholder="Title" />
              </div>
              <div>
                <label className="text-xs font-semibold text-white/60">Description</label>
                <Textarea value={bookDesc} onChange={(e) => setBookDesc(safeText(e.target.value))} rows={4} placeholder="Short description" />
              </div>
              <div>
                <label className="text-xs font-semibold text-white/60">URL</label>
                <Input value={bookUrl} onChange={(e) => setBookUrl(safeText(e.target.value))} />
              </div>
              <Button
                onClick={() => {
                  if (bookTitle.trim().length < 2) return
                  const nextBook = {
                    id: uid('book'),
                    title: bookTitle.trim(),
                    description: bookDesc.trim(),
                    url: bookUrl.trim(),
                    createdAt: Date.now(),
                  }
                  const nextDB = pushNotification(
                    { ...db, library: [nextBook, ...db.library] },
                    'book',
                    `تم إضافة كتاب/مرجع: ${nextBook.title}`,
                  )
                  setDB(nextDB)
                  setBookTitle('')
                  setBookDesc('')
                  setBookUrl('https://')
                }}
              >
                إضافة
              </Button>
            </div>
          </Card>

          <Card className="p-5 lg:col-span-7">
            <div className="flex items-start justify-between">
              <div>
                <div className="text-lg font-extrabold">المكتبة الحالية</div>
                <div className="text-sm text-white/60">حذف سريع من الواجهة.</div>
              </div>
              <Badge>{db.library.length}</Badge>
            </div>
            <div className="mt-4 space-y-2">
              {db.library.map((b) => (
                <div key={b.id} className="flex items-start justify-between gap-3 rounded-2xl border border-white/10 bg-white/5 p-3">
                  <div>
                    <div className="text-sm font-bold">{b.title}</div>
                    <div className="text-xs text-white/60">{b.url}</div>
                  </div>
                  <Button
                    variant="danger"
                    onClick={() => {
                      setDB({ ...db, library: db.library.filter((x) => x.id !== b.id) })
                    }}
                  >
                    حذف
                  </Button>
                </div>
              ))}
            </div>
          </Card>
        </div>
      )}

      <Card className="p-5">
        <div className="text-lg font-extrabold">ملاحظات أمنية (Production)</div>
        <ul className="mt-3 list-disc space-y-2 pl-5 text-sm text-white/75">
          <li>Passwords: Argon2id/Bcrypt + per-user salt + server-side only (لا تخزن hash على الواجهة).</li>
          <li>Prevent XSS: Output encoding, CSP, sanitize user HTML, avoid inline scripts.</li>
          <li>Prevent SQLi: Use ORM + parameterized queries + least-privileged DB user.</li>
          <li>Rate limiting + CAPTCHA عند الحاجة لحماية التسجيل/تسجيل الدخول.</li>
          <li>Audit logs لكل عمليات الإدارة + 2FA لحساب المدير.</li>
        </ul>
      </Card>
    </div>
  )
}
