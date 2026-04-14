export type Role = 'admin' | 'student'

const LS_KEY = 'shatta_academy_v1'

export type Difficulty = 'Beginner' | 'Intermediate' | 'Advanced'
export type OSType = 'Linux' | 'Windows' | 'macOS' | 'Cross-platform'

export type User = {
  id: string
  name: string
  email: string
  passwordHash: string
  role: Role
  createdAt: number
}

export type Course = {
  id: string
  title: string
  description: string
  difficulty: Difficulty
  tags: string[]
  lessons: { id: string; title: string; content: string; type: 'text' | 'video'; videoUrl?: string }[]
  createdAt: number
}

export type ToolItem = {
  id: string
  name: string
  description: string
  os: OSType[]
  url: string
  createdAt: number
}

export type LibraryItem = {
  id: string
  title: string
  description: string
  url: string
  createdAt: number
}

export type NotificationItem = {
  id: string
  type: 'course' | 'tool' | 'book'
  title: string
  createdAt: number
  read: boolean
}

export type DB = {
  users: User[]
  courses: Course[]
  tools: ToolItem[]
  library: LibraryItem[]
  notifications: NotificationItem[]
  auth: { currentUserId: string | null }
}

function uid(prefix = 'id') {
  return `${prefix}_${Math.random().toString(16).slice(2)}_${Date.now().toString(16)}`
}

export async function sha256(input: string) {
  const enc = new TextEncoder().encode(input)
  const hashBuf = await crypto.subtle.digest('SHA-256', enc)
  const hashArr = Array.from(new Uint8Array(hashBuf))
  return hashArr.map((b) => b.toString(16).padStart(2, '0')).join('')
}

function seed(): DB {
  const now = Date.now()
  // No pre-created admin users in the demo DB.
  // Admin access is handled by the hidden admin login route.
  const users: User[] = []

  const courses: Course[] = [
    {
      id: uid('course'),
      title: 'أساسيات الأمن السيبراني للمبتدئين',
      description: 'مدخل عملي لفهم المفاهيم الأساسية: CIA Triad، التهديدات، إدارة المخاطر، وأساسيات الشبكات.',
      difficulty: 'Beginner',
      tags: ['Security', 'Networking'],
      lessons: [
        {
          id: uid('lesson'),
          title: 'مقدمة ومصطلحات أساسية',
          type: 'text',
          content:
            'في هذا الدرس نغطي: مفهوم الهكر الأخلاقي، الفرق بين Black/White/Grey Hat، ولماذا التوثيق والأخلاقيات مهمة.',
        },
        {
          id: uid('lesson'),
          title: 'نموذج CIA Triad',
          type: 'text',
          content:
            'Confidentiality / Integrity / Availability: الركائز الثلاث، مع أمثلة عملية وكيف ترتبط بالضوابط الأمنية.',
        },
      ],
      createdAt: now - 1000 * 60 * 60 * 24 * 7,
    },
    {
      id: uid('course'),
      title: 'Web App Security: XSS و CSRF',
      description: 'فهم الثغرات الشائعة في تطبيقات الويب وكيفية الحماية منها ضمن OWASP Top 10.',
      difficulty: 'Intermediate',
      tags: ['Web', 'OWASP'],
      lessons: [
        {
          id: uid('lesson'),
          title: 'أنواع XSS وكيف تُستغل',
          type: 'text',
          content:
            'Reflected / Stored / DOM XSS مع أمثلة، ولماذا يجب ترميز المخرجات (Output Encoding) واستخدام CSP.',
        },
      ],
      createdAt: now - 1000 * 60 * 60 * 24 * 2,
    },
  ]

  const tools: ToolItem[] = [
    {
      id: uid('tool'),
      name: 'Nmap',
      description: 'أداة مسح الشبكات واكتشاف الخدمات والمنافذ مع سكربتات NSE.',
      os: ['Linux', 'Windows', 'macOS'],
      url: 'https://nmap.org/download.html',
      createdAt: now - 1000 * 60 * 60 * 24 * 3,
    },
    {
      id: uid('tool'),
      name: 'Wireshark',
      description: 'تحليل الحزم (Packet Analysis) لفهم حركة الشبكة واستكشاف المشاكل.',
      os: ['Linux', 'Windows', 'macOS'],
      url: 'https://www.wireshark.org/download.html',
      createdAt: now - 1000 * 60 * 60 * 24 * 4,
    },
  ]

  const library: LibraryItem[] = [
    {
      id: uid('book'),
      title: 'OWASP Top 10 (Overview)',
      description: 'ملخص سريع لأهم 10 مخاطر على تطبيقات الويب وكيفية التعامل معها.',
      url: 'https://owasp.org/www-project-top-ten/',
      createdAt: now - 1000 * 60 * 60 * 24 * 5,
    },
  ]

  const notifications: NotificationItem[] = [
    {
      id: uid('notif'),
      type: 'course',
      title: 'تم إضافة كورس: Web App Security: XSS و CSRF',
      createdAt: now - 1000 * 60 * 20,
      read: false,
    },
  ]

  return {
    users,
    courses,
    tools,
    library,
    notifications,
    auth: { currentUserId: null },
  }
}

export function loadDB(): DB {
  const raw = localStorage.getItem(LS_KEY)
  if (!raw) {
    const db = seed()
    localStorage.setItem(LS_KEY, JSON.stringify(db))
    return db
  }
  try {
    return JSON.parse(raw) as DB
  } catch {
    const db = seed()
    localStorage.setItem(LS_KEY, JSON.stringify(db))
    return db
  }
}

export function saveDB(db: DB) {
  localStorage.setItem(LS_KEY, JSON.stringify(db))
}

export function createEmptyDB(): DB {
  const db = seed()
  saveDB(db)
  return db
}

export { uid }
