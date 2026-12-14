import { useEffect, useState } from 'react'

// Public, RLS-protected anon key (same one the mobile app ships). Safe in the
// browser: it can only read what Row Level Security allows (profile counts are
// public). Overridable via Vite env if ever rotated.
const SUPABASE_URL  = import.meta.env.VITE_SUPABASE_URL  || 'https://kowhauefkqbmjgecltsh.supabase.co'
const SUPABASE_ANON = import.meta.env.VITE_SUPABASE_ANON_KEY ||
  'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Imtvd2hhdWVma3FibWpnZWNsdHNoIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NzgzNzczNjMsImV4cCI6MjA5Mzk1MzM2M30.huFTICD1AgLBRmiUsdT1DvB7AXilk6z1oGgGkbQ4wyI'

// Count rows without downloading them: PostgREST returns the exact total in the
// Content-Range header (count=exact), which the API's row limit never caps.
async function countProfiles(filter = '') {
  try {
    const res = await fetch(`${SUPABASE_URL}/rest/v1/profiles?select=id${filter}`, {
      headers: {
        apikey: SUPABASE_ANON,
        Authorization: `Bearer ${SUPABASE_ANON}`,
        Prefer: 'count=exact',
        Range: '0-0',
      },
    })
    const total = parseInt((res.headers.get('content-range') || '').split('/')[1], 10)
    return Number.isFinite(total) ? total : null
  } catch {
    return null
  }
}

// Round DOWN so a displayed "1,800+" is always true, and still ticks up as the
// real number grows past the next hundred.
const floorTo = (n, step) => Math.max(step, Math.floor(n / step) * step)

// Fetches live counts once on mount. Returns rounded figures, or null until loaded.
export function useLiveCounts() {
  const [counts, setCounts] = useState({ users: null, renters: null, landlords: null })
  useEffect(() => {
    let active = true
    ;(async () => {
      const [users, renters, landlords] = await Promise.all([
        countProfiles(''),
        countProfiles('&role=eq.student'),
        countProfiles('&role=eq.landlord'),
      ])
      if (!active) return
      setCounts({
        users:     users     == null ? null : floorTo(users, 100),
        renters:   renters   == null ? null : floorTo(renters, 100),
        landlords: landlords == null ? null : floorTo(landlords, 10),
      })
    })()
    return () => { active = false }
  }, [])
  return counts
}

// Shows a placeholder immediately (no layout shift), then smoothly animates to
// the live value once it loads. If the fetch fails it just keeps the placeholder.
export function LiveStat({ value, placeholderNum = 0, suffix = '+', className = 'stat-num-live' }) {
  const [display, setDisplay] = useState(placeholderNum)
  useEffect(() => {
    if (value == null || value === display) return
    const from = display
    const diff = value - from
    const dur = 900
    const start = performance.now()
    let raf
    const tick = now => {
      const p = Math.min(1, (now - start) / dur)
      const eased = 1 - Math.pow(1 - p, 3)
      setDisplay(Math.round(from + diff * eased))
      if (p < 1) raf = requestAnimationFrame(tick)
    }
    raf = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(raf)
  }, [value]) // eslint-disable-line react-hooks/exhaustive-deps
  return <span className={className}>{display.toLocaleString() + suffix}</span>
}
