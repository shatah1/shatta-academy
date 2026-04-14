import { Card, Badge } from '../components/ui'

const steps = [
  {
    title: '1) Fundamentals',
    items: ['Linux basics', 'Networking (TCP/IP, DNS, HTTP)', 'Security concepts + threat modeling'],
    tone: 'green' as const,
  },
  {
    title: '2) Web Security',
    items: ['OWASP Top 10', 'Authentication pitfalls', 'XSS/CSRF/SSRF', 'Secure coding'],
    tone: 'blue' as const,
  },
  {
    title: '3) Pentest Methodology',
    items: ['Recon', 'Enumeration', 'Exploitation (authorized)', 'Reporting & remediation'],
    tone: 'amber' as const,
  },
  {
    title: '4) Defensive Skills',
    items: ['Logging & monitoring', 'Incident response', 'Hardening', 'Blue-team tooling'],
    tone: 'red' as const,
  },
]

export default function Roadmap() {
  return (
    <div className="space-y-5">
      <div>
        <div className="text-2xl font-extrabold">خارطة طريق</div>
        <div className="text-sm text-white/60">مسار تعلّم مقترح لتقسيم المهارات بشكل منطقي.</div>
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        {steps.map((s) => (
          <Card key={s.title} className="p-5">
            <div className="flex items-start justify-between gap-3">
              <div className="text-lg font-extrabold">{s.title}</div>
              <Badge tone={s.tone}>{s.tone.toUpperCase()}</Badge>
            </div>
            <ul className="mt-3 list-disc space-y-2 pl-5 text-sm text-white/75">
              {s.items.map((it) => (
                <li key={it}>{it}</li>
              ))}
            </ul>
          </Card>
        ))}
      </div>

      <Card className="p-5">
        <div className="text-lg font-extrabold">ملاحظة أمنية</div>
        <p className="mt-2 text-sm text-white/75">
          المحتوى في Shatta Academy يجب أن يركز على الاختبار المصرح به (Authorized testing) وأفضل الممارسات. إضافة مختبرات (Labs)
          يُفضّل أن تكون ضمن بيئة معزولة (CTF/VM) مع سجل تدقيق (Audit log) ومنع مشاركة أي بيانات حساسة.
        </p>
      </Card>
    </div>
  )
}
