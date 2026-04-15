import { createContext, useContext, useState, useEffect } from 'react'

const defaults = {
  name: 'Bantu Market',
  domain: 'ricomarket.rw',
  tagline: "Rwanda's Digital Market Platform",
  supportPhone: '+250 788 000 000',
}

const PlatformContext = createContext({ settings: defaults, updateSettings: () => {} })

export function PlatformProvider({ children }) {
  const [settings, setSettings] = useState(() => {
    try {
      const stored = localStorage.getItem('bantu_platform_settings')
      return stored ? { ...defaults, ...JSON.parse(stored) } : defaults
    } catch {
      return defaults
    }
  })

  // Keep document title in sync
  useEffect(() => {
    document.title = `${settings.name} — ${settings.tagline}`
  }, [settings.name, settings.tagline])

  function updateSettings(next) {
    setSettings(next)
    localStorage.setItem('bantu_platform_settings', JSON.stringify(next))
  }

  return (
    <PlatformContext.Provider value={{ settings, updateSettings }}>
      {children}
    </PlatformContext.Provider>
  )
}

export function usePlatform() {
  return useContext(PlatformContext)
}

/** Renders the brand name with the last word in accent color */
export function BrandName({ className }) {
  const { settings } = usePlatform()
  const parts = settings.name.trim().split(' ')
  const first = parts.slice(0, -1).join(' ')
  const last  = parts[parts.length - 1]
  return (
    <span className={className}>
      {first && <>{first}</>}
      <span style={{ color: 'var(--accent)' }}>{last}</span>
    </span>
  )
}
