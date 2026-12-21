'use client'

import { motion } from 'framer-motion'
import { useOSStore } from '@/store/os-store'
import { THEMES, getThemeById } from '@/lib/themes'
import { Check } from 'lucide-react'

const shortcuts = [
  { label: 'Command palette', keys: ['⌘', 'K'] },
  { label: 'Dismiss overlays', keys: ['Esc'] },
]

export function SettingsWindow() {
  const { currentTheme, setTheme } = useOSStore()
  const active = getThemeById(currentTheme)
  const darkThemes = THEMES.filter((t) => t.mode === 'dark')
  const lightThemes = THEMES.filter((t) => t.mode === 'light')

  return (
    <div className="h-full flex flex-col font-sans">
      <div className="px-6 py-5 border-b border-hairline shrink-0">
        <p className="text-eyebrow">Workspace</p>
        <div className="mt-1.5 flex items-end justify-between gap-4">
          <h2 className="font-display text-[2rem] leading-none tracking-[-0.02em]">
            Settings
          </h2>
          <span className="text-[11px] font-mono text-muted-foreground/60 pb-0.5">
            {active.name} · {active.mode}
          </span>
        </div>
        <p className="mt-2 text-[12px] text-muted-foreground/70">
          Choose a palette for the workspace. Window layout and content stay the same.
        </p>
      </div>

      <div className="flex-1 overflow-y-auto custom-scrollbar p-6 space-y-8">
        {[
          { title: 'Dark', items: darkThemes },
          { title: 'Light', items: lightThemes },
        ].map((group) => (
          <section key={group.title}>
            <p className="text-eyebrow mb-3">{group.title}</p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {group.items.map((theme) => {
                const isSelected = currentTheme === theme.id
                return (
                  <motion.button
                    key={theme.id}
                    type="button"
                    whileTap={{ scale: 0.99 }}
                    onClick={() => setTheme(theme.id)}
                    className={`group p-4 rounded-lg border text-left transition-all cursor-pointer ${
                      isSelected
                        ? 'border-primary/50 bg-primary/[0.06]'
                        : 'border-hairline bg-foreground/[0.015] hover:border-hairline-strong hover:bg-foreground/[0.03]'
                    }`}
                  >
                    <div className="flex items-start justify-between gap-3">
                      <div className="flex items-center gap-1.5">
                        <span
                          className="w-6 h-6 rounded-md border border-hairline-strong"
                          style={{ backgroundColor: theme.swatches[0] }}
                        />
                        <span
                          className="w-3.5 h-6 rounded-full"
                          style={{ backgroundColor: theme.swatches[1] }}
                        />
                        <span
                          className="w-3.5 h-6 rounded-full"
                          style={{ backgroundColor: theme.swatches[2] }}
                        />
                      </div>

                      {isSelected && (
                        <span className="w-5 h-5 rounded-full bg-primary text-primary-foreground flex items-center justify-center shrink-0">
                          <Check className="w-3 h-3" strokeWidth={2.5} />
                        </span>
                      )}
                    </div>

                    <div className="mt-3.5">
                      <div className="text-[13.5px] font-medium text-foreground/95">
                        {theme.name}
                      </div>
                      <p className="text-[11.5px] text-muted-foreground/65 mt-0.5 leading-snug">
                        {theme.description}
                      </p>
                    </div>
                  </motion.button>
                )
              })}
            </div>
          </section>
        ))}

        {/* Keyboard shortcuts */}
        <section>
          <p className="text-eyebrow mb-3">Keyboard</p>
          <div className="border border-hairline rounded-lg divide-y divide-hairline overflow-hidden">
            {shortcuts.map((s) => (
              <div
                key={s.label}
                className="flex items-center justify-between px-4 py-2.5 text-[12px]"
              >
                <span className="text-muted-foreground/75">{s.label}</span>
                <div className="flex items-center gap-1">
                  {s.keys.map((k) => (
                    <kbd
                      key={k}
                      className="px-1.5 py-0.5 text-[10px] font-mono rounded bg-foreground/[0.04] border border-hairline text-muted-foreground/75"
                    >
                      {k}
                    </kbd>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  )
}
