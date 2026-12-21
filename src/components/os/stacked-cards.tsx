'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { ArrowUpRight } from 'lucide-react'

export interface StackedCardItem {
  id: string
  index: string
  title: string
  subtitle: string
  description: string
  metric?: string
  tags?: string[]
}

export function StackedCards({
  items,
  onSelect,
}: {
  items: StackedCardItem[]
  onSelect?: (item: StackedCardItem) => void
}) {
  const [hoveredId, setHoveredId] = useState<string | null>(null)
  const [expandedId, setExpandedId] = useState<string | null>(null)

  const activeId = hoveredId ?? expandedId

  return (
    <div
      className="mt-4 flex flex-col"
      onMouseLeave={() => setHoveredId(null)}
    >
      {items.map((item, idx) => {
        const isActive = activeId === item.id
        return (
          <motion.div
            key={item.id}
            layout
            transition={{ type: 'spring', stiffness: 360, damping: 30 }}
            onMouseEnter={() => setHoveredId(item.id)}
            onFocus={() => setHoveredId(item.id)}
            onBlur={() => setHoveredId(null)}
            style={{ zIndex: isActive ? 20 : items.length - idx }}
            className={`${idx === 0 ? '' : '-mt-2.5'} relative`}
          >
            <button
              type="button"
              onClick={() => {
                if (typeof window !== 'undefined' && window.innerWidth < 768) {
                  setExpandedId((prev) => (prev === item.id ? null : item.id))
                } else {
                  onSelect?.(item)
                }
              }}
              onKeyDown={(e) => {
                if (e.key === 'Escape') {
                  setHoveredId(null)
                  setExpandedId(null)
                }
              }}
              aria-expanded={isActive}
              className={`w-full text-left rounded-xl border px-4 sm:px-5 py-4 transition-all duration-200 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-primary/60 ${
                isActive
                  ? 'border-primary/45 bg-card shadow-[0_14px_34px_rgba(0,0,0,0.16),0_0_24px_rgba(217,154,91,0.12)] -translate-y-1 scale-[1.012]'
                  : 'border-hairline bg-card/90 hover:border-hairline-strong shadow-[0_4px_12px_rgba(0,0,0,0.08)]'
              }`}
            >
              <div className="flex items-center justify-between gap-4">
                <div className="flex items-baseline gap-3.5 min-w-0">
                  <span className="font-mono text-[11px] text-muted-foreground/50 tabular shrink-0">
                    {item.index}
                  </span>
                  <h3 className="font-display text-[1.2rem] sm:text-[1.35rem] leading-tight text-foreground truncate">
                    {item.title}
                  </h3>
                  <span className="hidden sm:inline font-mono text-[10.5px] uppercase tracking-[0.12em] text-muted-foreground/60 shrink-0">
                    {item.subtitle}
                  </span>
                </div>

                <div className="flex items-center gap-3 shrink-0">
                  {item.metric && (
                    <span className="hidden md:inline font-mono text-[11px] text-primary/90">
                      {item.metric}
                    </span>
                  )}
                  <ArrowUpRight
                    className={`w-4 h-4 transition-transform duration-200 ${
                      isActive
                        ? 'text-primary translate-x-0.5 -translate-y-0.5'
                        : 'text-muted-foreground/40'
                    }`}
                  />
                </div>
              </div>

              <AnimatePresence initial={false}>
                {isActive && (
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: 'auto' }}
                    exit={{ opacity: 0, height: 0 }}
                    transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
                    className="overflow-hidden"
                  >
                    <p className="mt-2.5 text-[13px] leading-relaxed text-muted-foreground/85 pl-7">
                      {item.description}
                    </p>
                    {item.tags && item.tags.length > 0 && (
                      <div className="mt-3 flex flex-wrap items-center gap-1.5 pl-7">
                        {item.tags.map((tag) => (
                          <span
                            key={tag}
                            className="rounded border border-hairline bg-background/60 px-2 py-0.5 font-mono text-[10.5px] text-foreground/80"
                          >
                            {tag}
                          </span>
                        ))}
                        {onSelect && (
                          <span
                            onClick={(e) => {
                              e.stopPropagation()
                              onSelect(item)
                            }}
                            className="ml-auto md:hidden font-mono text-[11px] text-primary underline"
                          >
                            Open book →
                          </span>
                        )}
                      </div>
                    )}
                  </motion.div>
                )}
              </AnimatePresence>
            </button>
          </motion.div>
        )
      })}
    </div>
  )
}
