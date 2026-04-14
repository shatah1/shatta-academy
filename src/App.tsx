import { useEffect, useState } from 'react'
import { Navigate, Route, Routes } from 'react-router-dom'
import Layout from './components/Layout'
import Home from './pages/Home'
import Login from './pages/Login'
import Signup from './pages/Signup'
import Courses from './pages/Courses'
import CourseDetails from './pages/CourseDetails'
import Tools from './pages/Tools'
import Library from './pages/Library'
import Notifications from './pages/Notifications'
import Roadmap from './pages/Roadmap'
import Admin from './pages/Admin'
import AdminLogin from './pages/AdminLogin'
import AdminExport from './pages/AdminExport'
import AdminImport from './pages/AdminImport'
import { useDB } from './lib/hooks'
import { initTheme, setTheme, type ThemeMode } from './lib/theme'
import { ADMIN_SECRET_PATH } from './lib/admin'

function App() {
  const { db, setDB } = useDB()
  const [theme, setThemeState] = useState<ThemeMode>('dark')

  useEffect(() => {
    initTheme()
    setThemeState((document.documentElement.dataset.theme as ThemeMode) || 'dark')
  }, [])

  // No demo accounts.

  function toggleTheme() {
    const next: ThemeMode = theme === 'dark' ? 'light' : 'dark'
    setTheme(next)
    setThemeState(next)
  }

  return (
    <Routes>
      <Route element={<Layout db={db} setDB={setDB} theme={theme} onToggleTheme={toggleTheme} />}>
        <Route index element={<Home db={db} />} />
        <Route path="/login" element={<Login db={db} setDB={setDB} />} />
        <Route path="/signup" element={<Signup db={db} setDB={setDB} />} />
        <Route path="/courses" element={<Courses db={db} />} />
        <Route path="/courses/:id" element={<CourseDetails db={db} />} />
        <Route path="/tools" element={<Tools db={db} />} />
        <Route path="/library" element={<Library db={db} />} />
        <Route path="/roadmap" element={<Roadmap />} />
        <Route path="/notifications" element={<Notifications db={db} setDB={setDB} />} />
        <Route path="/admin" element={<Admin db={db} setDB={setDB} />} />
        <Route path="/admin/export" element={<AdminExport db={db} />} />
        <Route path="/admin/import" element={<AdminImport db={db} setDB={setDB} />} />
        <Route path={`/s/${ADMIN_SECRET_PATH}`} element={<AdminLogin db={db} setDB={setDB} />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Route>
    </Routes>
  )
}

export default App
