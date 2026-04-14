import { ArrowRight, Shield, TerminalSquare, Zap, Youtube } from 'lucide-react'
import { useMemo } from 'react'
import { Link } from 'react-router-dom'
import { Badge, Button, Card } from '../components/ui'
import { formatDate } from '../lib/format'
import { type DB } from '../lib/storage'
import { SOCIAL, YOUTUBE_WIDGET_EMBED } from '../lib/social'

export default function Home({ db }: { db: DB }) {
  const latest = useMemo(() => {
    const courses = [...db.courses].sort((a, b) => b.createdAt - a.createdAt).slice(0, 3)
    const tools = [...db.tools].sort((a, b) => b.createdAt - a.createdAt).slice(0, 3)
    const books = [...db.library].sort((a, b) => b.createdAt - a.createdAt).slice(0, 3)
    return { courses, tools, books }
  }, [db])

  return (
    <div className="space-y-8">
      <section className="grid gap-6 lg:grid-cols-12">
        <div className="lg:col-span-7">
          <div className="inline-flex items-center gap-2 rounded-full border border-red-500/25 bg-red-500/10 px-3 py-1 text-xs font-semibold text-red-100">
            <span className="h-1.5 w-1.5 rounded-full bg-red-400" />
            منصة تعليمية للهكر الأخلاقي والأمن السيبراني
          </div>
          <h1 className="mt-4 text-balance text-4xl font-extrabold leading-tight tracking-tight sm:text-5xl">
            Shatta Academy — تعلّم بعمق، طبّق بأمان، وابدأ مسارك.
          </h1>
          <p className="mt-4 max-w-2xl text-pretty text-base leading-relaxed text-white/75">
            تجربة عرض متكاملة (Front-end) تُظهر تصميم المنصة، الأقسام الأساسية، لوحة إدارة المحتوى، البحث الداخلي، والوضع الليلي.
          </p>
          <div className="mt-6 flex flex-wrap items-center gap-3">
            <Link to="/courses">
              <Button>
                ابدأ بالكورسات <ArrowRight className="h-4 w-4" />
              </Button>
            </Link>
            <Link to="/roadmap">
              <Button variant="ghost">خارطة الطريق</Button>
            </Link>
          </div>

          <div className="mt-8 grid gap-3 sm:grid-cols-3">
            <MiniStat label="كورسات" value={`${db.courses.length}`} />
            <MiniStat label="أدوات" value={`${db.tools.length}`} />
            <MiniStat label="كتب" value={`${db.library.length}`} />
          </div>
        </div>

        <div className="lg:col-span-5">
          <Card className="overflow-hidden">
            <div className="border-b border-white/10 bg-white/5 p-4">
              <div className="flex items-center justify-between">
                <div className="text-sm font-bold">Security-first UI</div>
                <Badge tone="red">Dark by default</Badge>
              </div>
              <div className="mt-1 text-xs text-white/60">مبادئ تصميم تعكس طبيعة المجال</div>
            </div>
            <div className="space-y-4 p-4">
              <Feature icon={<Shield className="h-4 w-4" />} title="OWASP-aware" desc="عدم استخدام dangerouslySetInnerHTML + تنقية المدخلات + روابط خارجية آمنة." />
              <Feature icon={<TerminalSquare className="h-4 w-4" />} title="Admin dashboard" desc="إضافة/تعديل/حذف للكورسات والأدوات والكتب ضمن نفس الواجهة." />
              <Feature icon={<Zap className="h-4 w-4" />} title="Search & notifications" desc="بحث فوري وإشعارات عند إضافة محتوى جديد." />
            </div>
          </Card>
        </div>
      </section>

      <section className="grid gap-4 md:grid-cols-3">
        <Card className="p-4">
          <div className="text-sm font-bold">أحدث الكورسات</div>
          <div className="mt-3 space-y-3">
            {latest.courses.map((c) => (
              <Link key={c.id} to={`/courses/${c.id}`} className="block rounded-xl border border-white/10 bg-white/5 p-3 hover:bg-white/10">
                <div className="text-sm font-semibold">{c.title}</div>
                <div className="mt-1 flex items-center justify-between text-xs text-white/60">
                  <span>{c.difficulty}</span>
                  <span>{formatDate(c.createdAt)}</span>
                </div>
              </Link>
            ))}
          </div>
        </Card>

        <Card className="p-4">
          <div className="text-sm font-bold">أحدث الأدوات</div>
          <div className="mt-3 space-y-3">
            {latest.tools.map((t) => (
              <a
                key={t.id}
                href={t.url}
                target="_blank"
                rel="noreferrer"
                className="block rounded-xl border border-white/10 bg-white/5 p-3 hover:bg-white/10"
              >
                <div className="text-sm font-semibold">{t.name}</div>
                <div className="mt-1 text-xs text-white/60">{t.os.join(' • ')}</div>
              </a>
            ))}
          </div>
        </Card>

        <Card className="p-4">
          <div className="text-sm font-bold">أحدث المكتبة</div>
          <div className="mt-3 space-y-3">
            {latest.books.map((b) => (
              <a
                key={b.id}
                href={b.url}
                target="_blank"
                rel="noreferrer"
                className="block rounded-xl border border-white/10 bg-white/5 p-3 hover:bg-white/10"
              >
                <div className="text-sm font-semibold">{b.title}</div>
                <div className="mt-1 text-xs text-white/60">{formatDate(b.createdAt)}</div>
              </a>
            ))}
          </div>
        </Card>
      </section>

      <section className="grid gap-4 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <Card className="p-5">
            <div className="flex items-start justify-between gap-3">
              <div>
                <div className="text-lg font-extrabold">جديد القناة</div>
                <div className="mt-1 text-sm text-white/70">آخر فيديوهات قناة Shatta Academy على YouTube.</div>
              </div>
              <a
                href={SOCIAL.youtube}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-xl border border-white/10 bg-white/5 px-3 py-2 text-sm font-semibold hover:bg-white/10"
              >
                <Youtube className="h-4 w-4" />
                القناة
              </a>
            </div>

            <div className="mt-4 overflow-hidden rounded-2xl border border-white/10 bg-black/20">
              <iframe
                title="Shatta Academy - Latest YouTube videos"
                src={YOUTUBE_WIDGET_EMBED}
                className="h-[360px] w-full"
                loading="lazy"
                referrerPolicy="strict-origin-when-cross-origin"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
              />
            </div>

            <div className="mt-3 text-xs text-white/50">
              ملاحظة: عرض آخر الفيديوهات تلقائياً بشكل غني (صور مصغرة/عناوين) يتطلب YouTube Data API Key. هذا embed يعمل بدون API.
            </div>
          </Card>
        </div>

        <div className="lg:col-span-7">
          <Card className="p-5">
            <div className="text-lg font-extrabold">مقالات سريعة (Briefs)</div>
            <div className="mt-1 text-sm text-white/70">قسم خفيف لنشر الأخبار والتحديثات الأمنية القصيرة.</div>

            <div className="mt-4 space-y-3">
              {[
                {
                  title: 'تحديث OWASP: ركّز على Output Encoding + CSP',
                  body: 'التقليل من XSS يعتمد على ترميز المخرجات وعدم حقن HTML مباشرة، مع سياسة محتوى قوية CSP.',
                },
                {
                  title: 'نصيحة سريعة: استخدم MFA على حساباتك الأساسية',
                  body: 'حتى لو كانت كلمة المرور قوية، MFA يقلل المخاطر بشكل كبير ضد التسريب والتخمين.',
                },
                {
                  title: 'منهجية اختبار: ابدأ بـ Recon ثم Enumeration ثم Reporting',
                  body: 'الاختبار الأخلاقي الجيد هو اختبار مُصرّح به + توثيق + توصيات علاج واضحة.',
                },
              ].map((b) => (
                <div key={b.title} className="rounded-2xl border border-white/10 bg-white/5 p-4">
                  <div className="text-sm font-extrabold">{b.title}</div>
                  <div className="mt-1 text-sm text-white/70">{b.body}</div>
                </div>
              ))}
            </div>
          </Card>
        </div>
      </section>

      <section className="grid gap-4 md:grid-cols-2">
        <Card className="p-5">
          <div className="text-lg font-extrabold">نظام العضوية</div>
          <div className="mt-2 text-sm text-white/70">
            يمكنك إنشاء حساب كمستخدم عادي والوصول للمحتوى. صلاحيات الإدارة محجوبة ولا تظهر ضمن الواجهة العامة.
          </div>
          <div className="mt-4 rounded-2xl border border-white/10 bg-white/5 p-4 text-xs text-white/70">
            ملاحظة: هذه نسخة عرض (Front-end). للإنتاج يلزم Back-end آمن لإدارة الجلسات وRBAC وتخزين كلمات المرور.
          </div>
        </Card>

        <Card className="p-5">
          <div className="text-lg font-extrabold">Stack مقترح للإنتاج</div>
          <ul className="mt-3 space-y-2 text-sm text-white/75">
            <li>Front-end: React + Vite + TypeScript + Tailwind</li>
            <li>Auth: NextAuth / Lucia أو JWT Sessions + RBAC</li>
            <li>Back-end: NestJS أو Next.js API Routes</li>
            <li>DB: PostgreSQL + Prisma</li>
            <li>Storage: S3/R2 للفيديو وملفات PDF</li>
            <li>Security: Helmet, CSP, rate limiting, audit logs</li>
          </ul>
        </Card>
      </section>
    </div>
  )
}

function MiniStat({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
      <div className="text-xs font-semibold text-white/60">{label}</div>
      <div className="mt-1 text-2xl font-extrabold">{value}</div>
    </div>
  )
}

function Feature({ icon, title, desc }: { icon: React.ReactNode; title: string; desc: string }) {
  return (
    <div className="flex gap-3 rounded-xl border border-white/10 bg-white/5 p-3">
      <div className="grid h-9 w-9 place-items-center rounded-xl bg-white/5 ring-1 ring-white/10">{icon}</div>
      <div>
        <div className="text-sm font-bold">{title}</div>
        <div className="text-xs text-white/60">{desc}</div>
      </div>
    </div>
  )
}
