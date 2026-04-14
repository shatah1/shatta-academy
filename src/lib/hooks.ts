import { useEffect, useMemo, useState } from 'react'
import { loadDB, saveDB, type DB } from './storage'

export function useDB() {
  const [db, setDB] = useState<DB>(() => loadDB())

  useEffect(() => {
    saveDB(db)
  }, [db])

  return { db, setDB }
}

export function useMediaQuery(query: string) {
  const m = useMemo(() => window.matchMedia(query), [query])
  const [matches, setMatches] = useState(m.matches)
  useEffect(() => {
    const onChange = () => setMatches(m.matches)
    m.addEventListener('change', onChange)
    return () => m.removeEventListener('change', onChange)
  }, [m])
  return matches
}
