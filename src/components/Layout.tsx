import { NavLink, Outlet, useNavigate } from 'react-router-dom'
import { Bell, BookOpen, Facebook, GraduationCap, LayoutDashboard, LogIn, LogOut, Search, Send, Settings, Wrench, Youtube, UserPlus, MessageCircle } from 'lucide-react'
import { useMemo, useState } from 'react'
import { Button, Input } from './ui'
import { formatDate } from '../lib/format'
import { normalizeQuery, safeText } from '../lib/security'
import { type DB } from '../lib/storage'
import { SOCIAL } from '../lib/social'

export default function Layout({
  db,
  setDB,
  theme,
  onToggleTheme,
}: {
  db: DB
  setDB: (next: DB) => void
  theme: 'dark' | 'light'
  onToggleTheme: () => void
}) {
  const navigate = useNavigate()
  const currentUser = useMemo(() => db.users.find((u) => u.id === db.auth.currentUserId) ?? null, [db])
  const [q, setQ] = useState('')
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  const unread = db.notifications.filter((n) => !n.read).length

  const results = useMemo(() => {
    const qq = normalizeQuery(q)
    if (!qq) return null
    const inText = (s: string) => safeText(s).toLowerCase().includes(qq)

    const courses = db.courses.filter((c) => inText(c.title) || inText(c.description) || c.tags.some((t) => inText(t)))
    const tools = db.tools.filter((t) => inText(t.name) || inText(t.description) || t.os.some((o) => inText(o)))
    const books = db.library.filter((b) => inText(b.title) || inText(b.description))
    return { courses, tools, books }
  }, [db, q])

  return (
    <div className="min-h-dvh bg-[radial-gradient(1200px_800px_at_20%_0%,rgba(255,44,44,0.18),transparent_60%),radial-gradient(1200px_800px_at_90%_20%,rgba(255,106,0,0.12),transparent_60%),linear-gradient(180deg,#070a0f, #0b0f14 40%, #070a0f)] text-white">
      <header className="sticky top-0 z-30 border-b border-white/10 bg-black/30 backdrop-blur">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-3">
          <button
            onClick={() => navigate('/')}
            className="group flex items-center gap-3 rounded-xl px-2 py-1 text-left outline-none focus-visible:ring-2 focus-visible:ring-red-500/60"
          >
            <span className="grid h-9 w-9 place-items-center rounded-xl bg-white/5 ring-1 ring-white/10">
              <span className="h-2.5 w-2.5 rounded-full bg-red-500 shadow-[0_0_0_6px_rgba(255,44,44,0.12)]" />
            </span>
            <div>
              <div className="text-sm font-extrabold tracking-wide">Shatta Academy</div>
              <div className="text-xs text-white/60">Ethical Hacking & Cybersecurity</div>
            </div>
          </button>

          <div className="hidden flex-1 items-center justify-center md:flex">
            <div className="relative w-full max-w-xl">
              <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-white/50" />
              <Input value={q} onChange={(e) => setQ(e.target.value)} placeholder="ابحث عن كورس/أداة/كتاب..." className="pl-9" />
              {results && (
                <div className="absolute left-0 right-0 top-[calc(100%+10px)] overflow-hidden rounded-2xl border border-white/10 bg-[#0b0f14] shadow-2xl">
                  <div className="max-h-[360px] overflow-auto p-2">
                    <div className="px-2 py-2 text-xs font-semibold text-white/60">نتائج البحث</div>
                    <div className="space-y-2">
                      <Section title="كورسات" items={results.courses.map((c) => ({
                        id: c.id,
                        title: c.title,
                        subtitle: c.difficulty,
                        href: `/courses/${c.id}`,
                      }))} />
                      <Section title="أدوات" items={results.tools.map((t) => ({
                        id: t.id,
                        title: t.name,
                        subtitle: t.os.join(', '),
                        href: `/tools#${t.id}`,
                      }))} />
                      <Section title="مكتبة" items={results.books.map((b) => ({
                        id: b.id,
                        title: b.title,
                        subtitle: 'PDF/Resource',
                        href: `/library#${b.id}`,
                      }))} />
                      {results.courses.length + results.tools.length + results.books.length === 0 && (
                        <div className="rounded-xl border border-white/10 bg-white/5 px-3 py-3 text-sm text-white/70">
                          لا توجد نتائج.
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>

          <div className="flex items-center gap-2">
            <a
              href={SOCIAL.youtube}
              target="_blank"
              rel="noreferrer"
              className="hidden rounded-xl border border-white/10 bg-white/5 p-2 hover:bg-white/10 sm:inline-flex"
              aria-label="YouTube"
              title="YouTube"
            >
              <Youtube className="h-4 w-4" />
            </a>
            <a
              href={SOCIAL.telegram}
              target="_blank"
              rel="noreferrer"
              className="hidden rounded-xl border border-white/10 bg-white/5 p-2 hover:bg-white/10 sm:inline-flex"
              aria-label="Telegram"
              title="Telegram"
            >
              <Send className="h-4 w-4" />
            </a>
            <a
              href={SOCIAL.facebook}
              target="_blank"
              rel="noreferrer"
              className="hidden rounded-xl border border-white/10 bg-white/5 p-2 hover:bg-white/10 sm:inline-flex"
              aria-label="Facebook"
              title="Facebook"
            >
              <Facebook className="h-4 w-4" />
            </a>

            <Button variant="ghost" onClick={onToggleTheme} className="hidden sm:inline-flex">
              <Settings className="h-4 w-4" />
              {theme === 'dark' ? 'Light' : 'Dark'}
            </Button>
            <NavLink
              to="/notifications"
              className={({ isActive }) =>
                `relative inline-flex items-center gap-2 rounded-xl border px-3 py-2 text-sm font-semibold transition outline-none focus-visible:ring-2 focus-visible:ring-red-500/60 ${
                  isActive ? 'border-red-500/40 bg-red-500/15' : 'border-white/10 bg-white/5 hover:bg-white/10'
                }`
              }
            >
              <Bell className="h-4 w-4" />
              <span className="hidden sm:inline">الإشعارات</span>
              {unread > 0 && (
                <span className="absolute -right-1 -top-1 grid h-5 min-w-5 place-items-center rounded-full bg-red-500 px-1 text-[10px] font-extrabold">
                  {unread}
                </span>
              )}
            </NavLink>

            {currentUser ? (
              <Button
                variant="ghost"
                onClick={() => {
                  setDB({ ...db, auth: { currentUserId: null } })
                  navigate('/')
                }}
              >
                <LogOut className="h-4 w-4" />
                <span className="hidden sm:inline">خروج</span>
              </Button>
            ) : (
              <div className="hidden items-center gap-2 sm:flex">
                <Button variant="ghost" onClick={() => navigate('/login')}>
                  <LogIn className="h-4 w-4" />
                  دخول
                </Button>
                <Button onClick={() => navigate('/signup')}>
                  <UserPlus className="h-4 w-4" />
                  إنشاء حساب
                </Button>
              </div>
            )}

            <button
              onClick={() => setMobileMenuOpen((s) => !s)}
              className="inline-flex items-center justify-center rounded-xl border border-white/10 bg-white/5 px-3 py-2 text-sm font-semibold outline-none focus-visible:ring-2 focus-visible:ring-red-500/60 sm:hidden"
              aria-expanded={mobileMenuOpen}
              aria-label="Menu"
            >
              Menu
            </button>
          </div>
        </div>

        {mobileMenuOpen && (
          <div className="border-t border-white/10 bg-black/40 px-4 py-3 sm:hidden">
            <div className="space-y-2">
              <div className="grid grid-cols-3 gap-2">
                <a
                  href={SOCIAL.youtube}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center justify-center gap-2 rounded-xl border border-white/10 bg-white/5 px-3 py-2 text-sm font-semibold"
                >
                  <Youtube className="h-4 w-4" />
                  YT
                </a>
                <a
                  href={SOCIAL.telegram}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center justify-center gap-2 rounded-xl border border-white/10 bg-white/5 px-3 py-2 text-sm font-semibold"
                >
                  <Send className="h-4 w-4" />
                  TG
                </a>
                <a
                  href={SOCIAL.facebook}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center justify-center gap-2 rounded-xl border border-white/10 bg-white/5 px-3 py-2 text-sm font-semibold"
                >
                  <Facebook className="h-4 w-4" />
                  FB
                </a>
              </div>

              {!currentUser && (
                <div className="grid gap-2">
                  <Button
                    variant="ghost"
                    className="w-full justify-center"
                    onClick={() => {
                      setMobileMenuOpen(false)
                      navigate('/login')
                    }}
                  >
                    <LogIn className="h-4 w-4" />
                    تسجيل الدخول
                  </Button>
                  <Button
                    className="w-full justify-center"
                    onClick={() => {
                      setMobileMenuOpen(false)
                      navigate('/signup')
                    }}
                  >
                    <UserPlus className="h-4 w-4" />
                    إنشاء حساب
                  </Button>
                </div>
              )}
              <div className="grid grid-cols-2 gap-2">
                <NavItem to="/courses" icon={<GraduationCap className="h-4 w-4" />} label="الأكاديمية" />
                <NavItem to="/tools" icon={<Wrench className="h-4 w-4" />} label="الأدوات" />
                <NavItem to="/library" icon={<BookOpen className="h-4 w-4" />} label="المكتبة" />
                <NavItem to="/roadmap" icon={<LayoutDashboard className="h-4 w-4" />} label="المسار" />
              </div>
            </div>
          </div>
        )}

        <nav className="border-t border-white/10 hidden sm:block">
          <div className="mx-auto flex max-w-6xl flex-wrap items-center gap-2 px-4 py-2">
            <NavItem to="/courses" icon={<GraduationCap className="h-4 w-4" />} label="الأكاديمية" />
            <NavItem to="/tools" icon={<Wrench className="h-4 w-4" />} label="Shatta Tools" />
            <NavItem to="/library" icon={<BookOpen className="h-4 w-4" />} label="Cyber Library" />
            <NavItem to="/roadmap" icon={<LayoutDashboard className="h-4 w-4" />} label="خارطة طريق" />
            {currentUser?.role === 'admin' && (
              <NavItem to="/admin" icon={<LayoutDashboard className="h-4 w-4" />} label="لوحة التحكم" />
            )}
          </div>
        </nav>
      </header>

      <main className="mx-auto max-w-6xl px-4 py-8">
        <Outlet />
      </main>

      <footer className="border-t border-white/10 bg-black/20">
        <div className="mx-auto max-w-6xl px-4 py-8">
          <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
            <div className="text-sm text-white/70">© {new Date().getFullYear()} Shatta Academy</div>
            <div className="flex items-center gap-2">
              <a
                href={SOCIAL.youtube}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-xl border border-white/10 bg-white/5 px-3 py-2 text-xs font-semibold hover:bg-white/10"
              >
                <Youtube className="h-4 w-4" />
                YouTube
              </a>
              <a
                href={SOCIAL.telegram}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-xl border border-white/10 bg-white/5 px-3 py-2 text-xs font-semibold hover:bg-white/10"
              >
                <Send className="h-4 w-4" />
                Telegram
              </a>
              <a
                href={SOCIAL.facebook}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-xl border border-white/10 bg-white/5 px-3 py-2 text-xs font-semibold hover:bg-white/10"
              >
                <Facebook className="h-4 w-4" />
                Facebook
              </a>
              <a
                href={SOCIAL.whatsapp}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-xl border border-white/10 bg-white/5 px-3 py-2 text-xs font-semibold hover:bg-white/10"
              >
                <MessageCircle className="h-4 w-4" />
                WhatsApp
              </a>
            </div>
          </div>
          <div className="mt-2 text-xs text-white/50">آخر تحديث محلي: {formatDate(Date.now())}</div>
          <div className="mt-4 rounded-2xl border border-red-500/20 bg-red-500/10 p-4 text-xs text-white/70">
            تنويه: هذه نسخة عرض (Front-end demo). لأي منصة إنتاجية يجب استخدام Back-end آمن (Sessions/JWT, RBAC, DB, WAF) وإعداد Headers/CSP.
          </div>
        </div>
      </footer>
    </div>
  )
}

function NavItem({ to, icon, label }: { to: string; icon: React.ReactNode; label: string }) {
  return (
    <NavLink
      to={to}
      className={({ isActive }) =>
        `inline-flex items-center gap-2 rounded-xl border px-3 py-2 text-sm font-semibold transition outline-none focus-visible:ring-2 focus-visible:ring-red-500/60 ${
          isActive ? 'border-red-500/40 bg-red-500/15' : 'border-white/10 bg-white/5 hover:bg-white/10'
        }`
      }
    >
      {icon}
      {label}
    </NavLink>
  )
}

function Section({
  title,
  items,
}: {
  title: string
  items: { id: string; title: string; subtitle: string; href: string }[]
}) {
  if (items.length === 0) return null
  return (
    <div className="rounded-xl border border-white/10 bg-white/5">
      <div className="border-b border-white/10 px-3 py-2 text-xs font-semibold text-white/60">{title}</div>
      <div className="p-2">
        {items.map((it) => (
          <NavLink
            key={it.id}
            to={it.href}
            className="block rounded-lg px-2 py-2 text-sm text-white/85 hover:bg-white/10"
          >
            <div className="font-semibold">{it.title}</div>
            <div className="text-xs text-white/60">{it.subtitle}</div>
          </NavLink>
        ))}
      </div>
    </div>
  )
}
