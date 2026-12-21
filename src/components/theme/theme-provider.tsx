'use client'

import { useEffect } from 'react'
import { useOSStore } from '@/store/os-store'
import { getThemeById, THEMES, type ThemeId } from '@/lib/themes'

export function ThemeProvider({ children }: { children: React.ReactNode }) {
  const currentTheme = useOSStore((s) => s.currentTheme)
  const setTheme = useOSStore((s) => s.setTheme)

  // Hydrate theme from localStorage or prefers-color-scheme on first visit
  useEffect(() => {
    try {
      const saved = window.localStorage.getItem('prs-os-theme') as ThemeId | null
      if (saved && THEMES.some((t) => t.id === saved)) {
        if (saved !== currentTheme) setTheme(saved)
        return
      }
      const prefersLight = window.matchMedia('(prefers-color-scheme: light)').matches
      if (prefersLight) {
        setTheme('daylight')
      }
    } catch {}
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  // Apply CSS variables, className, and meta theme-color
  useEffect(() => {
    const theme = getThemeById(currentTheme)
    const root = document.documentElement

    // Remove all theme-* classes and apply current
    THEMES.forEach((t) => root.classList.remove(`theme-${t.id}`))
    root.classList.add(`theme-${theme.id}`)
    root.dataset.themeMode = theme.mode

    Object.entries(theme.vars).forEach(([key, value]) => {
      root.style.setProperty(key, value)
    })
    root.style.setProperty('--background', theme.vars['--bg'])
    root.style.setProperty('--foreground', theme.vars['--text'])
    root.style.setProperty('--card', theme.vars['--surface'])
    root.style.setProperty('--card-foreground', theme.vars['--text'])
    root.style.setProperty('--popover', theme.vars['--paper'])
    root.style.setProperty('--popover-foreground', theme.vars['--text'])
    root.style.setProperty('--primary', theme.vars['--accent'])
    root.style.setProperty('--primary-foreground', theme.mode === 'light' ? '#fffdf9' : '#151310')
    root.style.setProperty('--muted-foreground', theme.vars['--muted'])
    root.style.setProperty('--sidebar', theme.vars['--surface'])
    root.style.setProperty('--window-chrome', theme.vars['--surface'])
    root.style.setProperty('--window', theme.vars['--paper'])
    root.style.setProperty('--window-bg', theme.vars['--paper'])
    root.style.setProperty(
      '--glass',
      theme.mode === 'light' ? 'rgba(255, 253, 249, 0.82)' : 'rgba(22, 19, 16, 0.78)'
    )
    root.style.setProperty(
      '--glass-bg',
      theme.mode === 'light' ? 'rgba(255, 253, 249, 0.82)' : 'rgba(22, 19, 16, 0.78)'
    )

    let meta = document.querySelector('meta[name="theme-color"]') as HTMLMetaElement | null
    if (!meta) {
      meta = document.createElement('meta')
      meta.name = 'theme-color'
      document.head.appendChild(meta)
    }
    meta.content = theme.metaColor
  }, [currentTheme])

  return (
    <>
      {/* Hidden SVG turbulence filter for water-spread theme transition */}
      <svg aria-hidden="true" className="pointer-events-none fixed h-0 w-0 overflow-hidden">
        <defs>
          <filter id="prs-water-ripple" x="-20%" y="-20%" width="140%" height="140%">
            <feTurbulence
              type="fractalNoise"
              baseFrequency="0.015"
              numOctaves="3"
              seed="7"
              result="noise"
            />
            <feDisplacementMap
              in="SourceGraphic"
              in2="noise"
              scale="18"
              xChannelSelector="R"
              yChannelSelector="G"
            />
          </filter>
        </defs>
      </svg>
      {children}
    </>
  )
}
