'use client'

import { useState } from 'react'
import { Moon, Sun } from 'lucide-react'
import { useOSStore } from '@/store/os-store'
import { getThemeById } from '@/lib/themes'

export function ThemeToggle() {
  const currentTheme = useOSStore((s) => s.currentTheme)
  const setTheme = useOSStore((s) => s.setTheme)
  const [ripple, setRipple] = useState<{ x: number; y: number; color: string } | null>(null)

  const theme = getThemeById(currentTheme)
  const isLight = theme.mode === 'light'
  const nextTheme = getThemeById(theme.twin)

  const handleToggle = (e: React.MouseEvent<HTMLButtonElement>) => {
    const rect = e.currentTarget.getBoundingClientRect()
    const x = e.clientX || rect.left + rect.width / 2
    const y = e.clientY || rect.top + rect.height / 2

    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (reduceMotion) {
      setTheme(nextTheme.id)
      return
    }

    const endRadius = Math.hypot(
      Math.max(x, window.innerWidth - x),
      Math.max(y, window.innerHeight - y)
    )

    const doc = document as Document & {
      startViewTransition?: (cb: () => void) => { ready: Promise<void> }
    }

    if (typeof doc.startViewTransition === 'function') {
      const transition = doc.startViewTransition(() => {
        setTheme(nextTheme.id)
      })

      transition.ready.then(() => {
        const clipFrom = `circle(0px at ${x}px ${y}px)`
        const clipTo = `circle(${endRadius}px at ${x}px ${y}px)`
        document.documentElement.animate(
          {
            clipPath: isLight ? [clipTo, clipFrom] : [clipFrom, clipTo],
          },
          {
            duration: 780,
            easing: 'cubic-bezier(0.4, 0, 0.2, 1)',
            pseudoElement: isLight
              ? '::view-transition-old(root)'
              : '::view-transition-new(root)',
          }
        )
      })
      return
    }

    // Fallback overlay for browsers without View Transitions API
    setRipple({ x, y, color: nextTheme.vars['--bg'] })
    window.setTimeout(() => {
      setTheme(nextTheme.id)
      window.setTimeout(() => setRipple(null), 420)
    }, 260)
  }

  return (
    <>
      <button
        type="button"
        onClick={handleToggle}
        aria-label={`Switch to ${nextTheme.name} (${nextTheme.mode}) theme`}
        title={`Switch to ${nextTheme.name}`}
        className="w-7 h-7 rounded-md flex items-center justify-center text-muted-foreground/70 hover:text-foreground hover:bg-foreground/[0.04] transition-colors cursor-pointer"
      >
        {isLight ? (
          <Moon className="w-3.5 h-3.5" strokeWidth={1.6} />
        ) : (
          <Sun className="w-3.5 h-3.5" strokeWidth={1.6} />
        )}
      </button>

      {ripple && (
        <div
          aria-hidden="true"
          className="pointer-events-none fixed inset-0 z-[9999] transition-opacity duration-300"
          style={{
            background: ripple.color,
            clipPath: `circle(150% at ${ripple.x}px ${ripple.y}px)`,
            filter: 'url(#prs-water-ripple)',
          }}
        />
      )}
    </>
  )
}
