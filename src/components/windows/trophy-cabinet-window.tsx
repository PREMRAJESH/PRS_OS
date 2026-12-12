'use client'

import { useCallback, useEffect, useMemo, useRef, useState, type ReactNode } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { ExternalLink, LayoutGrid, List, X } from 'lucide-react'
import { certificates, type CertificateData } from '@/data/credentials'

type View = 'cabinet' | 'list'

const KIND_LABEL: Record<CertificateData['kind'], string> = {
  badge: 'Badge',
  program: 'Program',
  academic: 'Academic',
}

function initials(title: string): string {
  return title
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((word) => word[0])
    .join('')
    .toUpperCase()
}

function Spotlight() {
  return (
    <span
      aria-hidden="true"
      className="pointer-events-none absolute -top-5 left-1/2 h-24 w-20 -translate-x-1/2 rounded-full bg-[radial-gradient(ellipse_at_top,rgba(255,216,150,0.34),rgba(255,186,116,0.12)_46%,transparent_72%)] opacity-70 blur-[2px] transition-opacity duration-300 group-hover:opacity-100 group-focus-visible:opacity-100"
    />
  )
}

function Label({ children }: { children: string }) {
  return (
    <span className="mt-2 w-full break-words text-[12px] font-medium leading-snug text-[#f1e4cf]">
      {children}
    </span>
  )
}

function Medallion({
  item,
  onSelect,
  size,
}: {
  item: CertificateData
  onSelect: (el: HTMLButtonElement) => void
  size: 'large' | 'small'
}) {
  const small = size === 'small'

  return (
    <button
      type="button"
      onClick={(event) => onSelect(event.currentTarget)}
      aria-label={`${item.title} — ${item.issuer}`}
      className="group relative flex min-h-[44px] w-full min-w-0 flex-col items-center text-center focus:outline-none focus-visible:ring-2 focus-visible:ring-[#e6c48c]/60 rounded-sm"
    >
      <Spotlight />

      <span className="relative flex w-full flex-col items-center transition-transform duration-300 ease-out group-hover:-translate-y-1.5 group-focus-visible:-translate-y-1.5">
        <span className="relative flex flex-col items-center">
          {/* ribbon */}
          <svg
            aria-hidden="true"
            viewBox="0 0 64 96"
            className="absolute -top-1 h-[86%] w-[56%] overflow-visible"
          >
            <path d="M20 46 L13 90 L32 79 L51 90 L44 46 Z" fill="#7c2f2b" />
            <path d="M26 46 L23 84 L32 78 L41 84 L38 46 Z" fill="#a8443c" opacity="0.75" />
          </svg>

          {/* medallion */}
          <span
            className={`relative flex aspect-square w-full items-center justify-center rounded-full border-[3px] border-[#efd3a0]/80 bg-[radial-gradient(circle_at_34%_28%,#f4dcae,#c29557_52%,#7c5a32)] shadow-[0_3px_6px_rgba(0,0,0,0.55),inset_0_1px_2px_rgba(255,255,255,0.65)] ${
              small ? 'max-w-[56px]' : 'max-w-[72px]'
            }`}
          >
            <span className="flex h-[80%] w-[80%] items-center justify-center overflow-hidden rounded-full bg-[#2a1f18] ring-1 ring-[#3a2a1c]">
              {item.imagePath ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img
                  src={item.imagePath}
                  alt={item.title}
                  loading="lazy"
                  className="h-full w-full object-cover"
                />
              ) : (
                <span
                  className={`font-mono tracking-wide text-[#e6c48c] ${small ? 'text-[10px]' : 'text-[12px]'}`}
                >
                  {initials(item.title)}
                </span>
              )}
            </span>
          </span>

          {/* brass stand */}
          <span
            aria-hidden="true"
            className={`-mt-1 rounded-[1px] bg-[linear-gradient(180deg,#e0bf8b,#9a7343_55%,#6d4f2d)] shadow-[0_1px_2px_rgba(0,0,0,0.65)] ${
              small ? 'h-1.5 w-5' : 'h-2 w-7'
            }`}
          />

          {/* contact shadow */}
          <span
            aria-hidden="true"
            className={`pointer-events-none absolute -bottom-1.5 left-1/2 h-1.5 -translate-x-1/2 rounded-full bg-black/60 blur-[2px] transition-all duration-300 group-hover:bg-black/40 ${
              small ? 'w-8' : 'w-10'
            }`}
          />
        </span>

        <Label>{item.title}</Label>
      </span>
    </button>
  )
}

function Rosette({
  item,
  onSelect,
}: {
  item: CertificateData
  onSelect: (el: HTMLButtonElement) => void
}) {
  return (
    <button
      type="button"
      onClick={(event) => onSelect(event.currentTarget)}
      aria-label={`${item.title} — ${item.issuer}`}
      className="group relative flex min-h-[44px] w-full min-w-0 flex-col items-center text-center focus:outline-none focus-visible:ring-2 focus-visible:ring-[#e6c48c]/60 rounded-sm"
    >
      <Spotlight />

      <span className="relative flex w-full flex-col items-center transition-transform duration-300 ease-out group-hover:-translate-y-1.5 group-focus-visible:-translate-y-1.5">
        <span className="relative flex flex-col items-center">
          {/* small ribbon */}
          <svg aria-hidden="true" viewBox="0 0 64 96" className="absolute -top-1 h-[80%] w-[48%] overflow-visible">
            <path d="M24 44 L18 86 L32 77 L46 86 L40 44 Z" fill="#6f332c" />
          </svg>

          {/* pleated rosette */}
          <span className="relative flex aspect-square w-full max-w-[56px] items-center justify-center rounded-full bg-[repeating-conic-gradient(from_0deg,#d9b981_0deg_13deg,#8b6539_13deg_26deg)] shadow-[0_2px_5px_rgba(0,0,0,0.55),inset_0_1px_1px_rgba(255,255,255,0.4)]">
            <span className="flex h-[68%] w-[68%] items-center justify-center overflow-hidden rounded-full border border-[#efd3a0]/60 bg-[#2a1f18]">
              {item.imagePath ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img
                  src={item.imagePath}
                  alt={item.title}
                  loading="lazy"
                  className="h-full w-full object-cover"
                />
              ) : (
                <span className="font-mono text-[9px] tracking-wide text-[#e6c48c]">
                  {initials(item.title)}
                </span>
              )}
            </span>
          </span>

          <span
            aria-hidden="true"
            className="-mt-1 h-1.5 w-4 rounded-[1px] bg-[linear-gradient(180deg,#e0bf8b,#9a7343_55%,#6d4f2d)] shadow-[0_1px_2px_rgba(0,0,0,0.65)]"
          />

          <span
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-1.5 left-1/2 h-1.5 w-8 -translate-x-1/2 rounded-full bg-black/60 blur-[2px] transition-all duration-300 group-hover:bg-black/40"
          />
        </span>

        <Label>{item.title}</Label>
      </span>
    </button>
  )
}

const FRAME_TILT = ['-rotate-2', 'rotate-1', '-rotate-1', 'rotate-2'] as const

function FramedRecord({
  item,
  onSelect,
  index,
}: {
  item: CertificateData
  onSelect: (el: HTMLButtonElement) => void
  index: number
}) {
  return (
    <button
      type="button"
      onClick={(event) => onSelect(event.currentTarget)}
      aria-label={`${item.title} — ${item.issuer}`}
      className="group relative flex min-h-[44px] w-full min-w-0 flex-col items-center text-center focus:outline-none focus-visible:ring-2 focus-visible:ring-[#e6c48c]/60 rounded-sm"
    >
      <Spotlight />

      <span
        className={`relative block w-[88%] max-w-[112px] origin-bottom transition-transform duration-300 ease-out group-hover:-translate-y-1.5 group-hover:rotate-0 group-focus-visible:-translate-y-1.5 ${FRAME_TILT[index % FRAME_TILT.length]}`}
      >
        <span className="block rounded-[3px] border-[2px] border-[#8b6b46]/80 bg-[linear-gradient(160deg,#fbf6ec,#eadcc3)] p-[4px] shadow-[0_6px_14px_rgba(0,0,0,0.65),inset_0_1px_0_rgba(255,255,255,0.85)]">
          <span className="flex aspect-[3/4] flex-col items-center justify-between border border-[#bfa882]/80 px-1.5 py-2 text-center">
            <span className="flex h-5 w-5 items-center justify-center rounded-full border border-[#8a683c]/50 bg-[#8a683c]/15 font-mono text-[8px] font-bold text-[#5c4221]">
              {initials(item.issuer)}
            </span>
            <span className="line-clamp-3 text-[8.5px] font-semibold leading-[1.15] text-[#2b2116]">
              {item.title}
            </span>
            <span className="w-full truncate border-t border-[#bfa882]/60 pt-1 font-mono text-[7px] uppercase tracking-wider text-[#6e5638]">
              {item.issuer.split('×')[0].trim()}
            </span>
          </span>
        </span>

        <span
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-1.5 left-1/2 h-1.5 w-[68%] -translate-x-1/2 rounded-full bg-black/60 blur-[2px] transition-all duration-300 group-hover:bg-black/40"
        />
      </span>

      <Label>{item.title}</Label>
    </button>
  )
}

function Shelf({ label, children }: { label: string; children: ReactNode }) {
  return (
    <div className="relative">
      <div className="mb-1 flex items-center justify-center gap-2">
        <span aria-hidden="true" className="h-px w-6 bg-[#c9a06a]/20" />
        <span className="font-mono text-[7px] uppercase tracking-[0.3em] text-[#c9a06a]/55">
          {label}
        </span>
        <span aria-hidden="true" className="h-px w-6 bg-[#c9a06a]/20" />
      </div>

      <div className="relative mx-1 grid grid-cols-4 items-end justify-items-center gap-1 px-1 pb-2 pt-1 sm:gap-2.5">
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-2 top-0 h-16 rounded-[50%] bg-[radial-gradient(ellipse_at_top,rgba(255,214,150,0.16),transparent_70%)]"
        />
        {children}
      </div>

      {/* thick wooden ledge + shadow underneath */}
      <div
        aria-hidden="true"
        className="relative h-[11px] w-full rounded-[1px] bg-[linear-gradient(180deg,#8d6944_0%,#5d422b_52%,#3b2918_100%)] shadow-[0_5px_8px_rgba(0,0,0,0.65),inset_0_1px_0_rgba(255,225,180,0.18)]"
      >
        <span className="absolute inset-x-0 -bottom-[7px] h-[7px] bg-[linear-gradient(180deg,rgba(0,0,0,0.6),transparent)]" />
      </div>
    </div>
  )
}

export function TrophyCabinetWindow() {
  const reduceMotion = useReducedMotion()
  const [view, setView] = useState<View>('cabinet')
  const [selected, setSelected] = useState<CertificateData | null>(null)
  const [doorSwing, setDoorSwing] = useState(false)
  const doorPlayed = useRef(false)
  const lastTrigger = useRef<HTMLButtonElement | null>(null)

  useEffect(() => {
    if (view !== 'cabinet' || doorPlayed.current || reduceMotion) return
    doorPlayed.current = true
    setDoorSwing(true)
    const timer = setTimeout(() => setDoorSwing(false), 2400)
    return () => clearTimeout(timer)
  }, [view, reduceMotion])

  useEffect(() => {
    const apply = () => {
      if (window.innerWidth < 768) setView('list')
    }
    apply()
  }, [])

  const featured = useMemo(
    () => certificates.filter((item) => item.shelf === 'featured'),
    []
  )
  const more = useMemo(
    () => certificates.filter((item) => item.shelf === 'more'),
    []
  )
  const records = useMemo(
    () => certificates.filter((item) => item.shelf === 'records'),
    []
  )

  const selectItem = useCallback((item: CertificateData, el: HTMLButtonElement) => {
    lastTrigger.current = el
    setSelected(item)
  }, [])

  const closeDetails = useCallback(() => {
    setSelected(null)
    requestAnimationFrame(() => lastTrigger.current?.focus())
  }, [])

  useEffect(() => {
    if (!selected) return
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') closeDetails()
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [selected, closeDetails])

  return (
    <div className="relative flex h-full flex-col font-sans">
      <header className="shrink-0 border-b border-hairline px-5 py-4 sm:px-7">
        <p className="text-eyebrow">Credentials</p>
        <div className="mt-1 flex flex-wrap items-end justify-between gap-3">
          <h2 className="font-display text-[1.9rem] leading-none tracking-[-0.02em]">
            Badges &amp; Records
          </h2>

          <div className="flex shrink-0 items-center gap-1 rounded-md border border-hairline p-0.5">
            <button
              type="button"
              onClick={() => setView('cabinet')}
              aria-pressed={view === 'cabinet'}
              aria-label="Cabinet view"
              className={`flex items-center gap-1.5 rounded px-2 py-1 text-[10px] font-mono transition-colors ${
                view === 'cabinet'
                  ? 'bg-foreground/[0.07] text-foreground'
                  : 'text-muted-foreground/50 hover:text-foreground/75'
              }`}
            >
              <LayoutGrid className="h-3 w-3" />
              Cabinet
            </button>
            <button
              type="button"
              onClick={() => setView('list')}
              aria-pressed={view === 'list'}
              aria-label="List view"
              className={`flex items-center gap-1.5 rounded px-2 py-1 text-[10px] font-mono transition-colors ${
                view === 'list'
                  ? 'bg-foreground/[0.07] text-foreground'
                  : 'text-muted-foreground/50 hover:text-foreground/75'
              }`}
            >
              <List className="h-3 w-3" />
              List
            </button>
          </div>
        </div>
      </header>

      <div className="flex-1 overflow-y-auto custom-scrollbar px-5 py-5 sm:px-7">
        {view === 'cabinet' ? (
          <div className="mx-auto flex w-full max-w-3xl flex-wrap items-start gap-4">
            <div className="min-w-[260px] flex-1">
              <div className="mx-auto w-full overflow-hidden rounded-[10px] border border-[#2b1d12] bg-[linear-gradient(180deg,#4c3522_0%,#362518_16%,#251a11_52%,#1a110a_100%)] p-3 shadow-[0_18px_40px_rgba(0,0,0,0.55),inset_0_1px_0_rgba(255,220,170,0.10),inset_0_-2px_6px_rgba(0,0,0,0.7)]">
                {/* bevelled inner edge */}
                <div className="relative rounded-[6px] border border-[#5c432b]/80 p-2 shadow-[inset_0_2px_6px_rgba(0,0,0,0.65),inset_0_-1px_0_rgba(255,225,180,0.08)]">
                  {/* cornice */}
                  <div className="relative mb-3">
                    <div
                      aria-hidden="true"
                      className="h-2.5 w-full rounded-[2px] bg-[linear-gradient(180deg,#6f5135_0%,#46301e_55%,#2f2014_100%)] shadow-[0_3px_4px_rgba(0,0,0,0.6),inset_0_1px_0_rgba(255,225,180,0.14)]"
                    />
                  </div>

                  {/* velvet back panel */}
                  <div
                    className="relative rounded-[4px] bg-[linear-gradient(180deg,#2a1e24_0%,#191013_58%,#120b0e_100%)] px-2 pb-1 pt-4 shadow-[inset_0_0_34px_rgba(0,0,0,0.85)]"
                    style={{ perspective: 1200 }}
                  >
                    <div className="relative z-0 space-y-1">
                      <Shelf label="Featured">
                        {featured.map((item) => (
                          <Medallion
                            key={item.id}
                            item={item}
                            size="large"
                            onSelect={(el) => selectItem(item, el)}
                          />
                        ))}
                      </Shelf>

                      <Shelf label="More">
                        {more.map((item) => (
                          <Rosette
                            key={item.id}
                            item={item}
                            onSelect={(el) => selectItem(item, el)}
                          />
                        ))}
                      </Shelf>

                      <Shelf label="Programs & Records">
                        {records.map((item, index) => (
                          <FramedRecord
                            key={item.id}
                            item={item}
                            index={index}
                            onSelect={(el) => selectItem(item, el)}
                          />
                        ))}
                      </Shelf>
                    </div>

                    {/* glass front — never intercepts pointers */}
                    <motion.div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 z-20 border border-white/10 bg-[linear-gradient(115deg,rgba(255,255,255,0.10)_0%,rgba(255,255,255,0.03)_20%,transparent_40%,rgba(255,255,255,0.045)_68%,transparent_84%)]"
                      style={{ transformOrigin: 'left center', transformStyle: 'preserve-3d' }}
                      initial={{ rotateY: 0 }}
                      animate={
                        doorSwing && !reduceMotion
                          ? { rotateY: [0, -78, -78, 0] }
                          : { rotateY: 0 }
                      }
                      transition={
                        doorSwing && !reduceMotion
                          ? { duration: 2.4, times: [0, 0.22, 0.52, 1], ease: [0.22, 1, 0.36, 1] }
                          : { duration: 0 }
                      }
                    >
                      <span className="absolute inset-y-0 left-0 w-[2px] bg-white/15" />
                    </motion.div>
                  </div>
                </div>
              </div>
            </div>

            {/* detail panel: right of the cabinet when wide, below it when narrow */}
            <AnimatePresence initial={false}>
              {selected && (
                <motion.aside
                  key="credential-details"
                  initial={reduceMotion ? false : { opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={reduceMotion ? { opacity: 0 } : { opacity: 0, y: 8 }}
                  transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
                  aria-label={`${selected.title} details`}
                  className="relative w-[240px] max-w-full shrink-0 overflow-hidden rounded-lg border border-[#f0d7a6]/45 bg-[linear-gradient(180deg,#ecd09a_0%,#c39a62_55%,#98703f_100%)] p-4 text-[#2a1c0f] shadow-[0_8px_20px_rgba(0,0,0,0.35),inset_0_1px_0_rgba(255,255,255,0.55)]"
                >
                  <button
                    type="button"
                    onClick={closeDetails}
                    aria-label="Close details"
                    className="absolute right-2 top-2 flex h-8 w-8 items-center justify-center rounded text-[#2a1c0f]/60 transition-colors hover:bg-[#2a1c0f]/10 hover:text-[#2a1c0f]"
                  >
                    <X className="h-4 w-4" />
                  </button>

                  <p className="mb-1.5 inline-block rounded-full border border-[#2a1c0f]/25 px-2 py-0.5 font-mono text-[9px] uppercase tracking-[0.12em] text-[#3a2814]/80">
                    {KIND_LABEL[selected.kind]}
                  </p>

                  <h3 className="pr-8 font-display text-[15px] leading-snug">{selected.title}</h3>
                  <p className="mt-1 text-[10.5px] font-mono text-[#4a351f]/85">{selected.issuer}</p>
                  {selected.date && (
                    <p className="mt-0.5 text-[10px] font-mono text-[#4a351f]/70">{selected.date}</p>
                  )}

                  {selected.relevance && (
                    <p className="mt-2.5 border-t border-[#2a1c0f]/15 pt-2.5 text-[11px] leading-relaxed text-[#33220f]/90">
                      {selected.relevance}
                    </p>
                  )}

                  {selected.verifyUrl && (
                    <a
                      href={selected.verifyUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-3 inline-flex items-center gap-1.5 rounded-full bg-[#2a1d10] px-3 py-1.5 text-[9.5px] font-mono uppercase tracking-[0.06em] text-[#e6c48c] shadow-[0_1px_2px_rgba(0,0,0,0.4)] transition-colors hover:bg-[#3a2814]"
                    >
                      Verify on Credly
                      <ExternalLink className="h-3 w-3" />
                    </a>
                  )}
                </motion.aside>
              )}
            </AnimatePresence>
          </div>
        ) : (
          <ul className="mx-auto max-w-3xl divide-y divide-hairline">
            {[...featured, ...more, ...records].map((item) => (
              <li key={item.id}>
                <button
                  type="button"
                  onClick={(event) => selectItem(item, event.currentTarget)}
                  aria-label={`${item.title} — ${item.issuer}`}
                  className="flex min-h-[44px] w-full items-center gap-3 py-3 text-left transition-colors hover:bg-foreground/[0.03] focus:outline-none focus-visible:ring-2 focus-visible:ring-primary/50 rounded-md px-1"
                >
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-[#c9a06a]/30 bg-[#c9a06a]/10 font-mono text-[10px] text-[#e0bd8a]">
                    {initials(item.title)}
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="block break-words text-[12.5px] leading-snug text-foreground/85">
                      {item.title}
                    </span>
                    <span className="block truncate text-[10px] font-mono text-muted-foreground/45">
                      {item.issuer}
                    </span>
                  </span>
                  {item.verifyUrl && (
                    <span className="shrink-0 text-[8.5px] font-mono uppercase tracking-[0.08em] text-accent/90">
                      Verified
                    </span>
                  )}
                  {item.date && (
                    <span className="shrink-0 text-[9.5px] font-mono text-muted-foreground/40">
                      {item.date}
                    </span>
                  )}
                </button>
              </li>
            ))}
          </ul>
        )}
      </div>

      <AnimatePresence>
        {selected && view === 'list' && (
          <motion.div
            initial={reduceMotion ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={reduceMotion ? { opacity: 0 } : { opacity: 0 }}
            transition={{ duration: 0.18 }}
            className="absolute inset-0 z-30 flex items-end justify-center bg-background/70 p-4 backdrop-blur-sm sm:items-center"
            onClick={closeDetails}
            role="presentation"
          >
            <motion.div
              initial={reduceMotion ? false : { y: 16, opacity: 0, scale: 0.98 }}
              animate={{ y: 0, opacity: 1, scale: 1 }}
              exit={reduceMotion ? { opacity: 0 } : { y: 12, opacity: 0, scale: 0.98 }}
              transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
              role="dialog"
              aria-modal="true"
              aria-label={selected.title}
              onClick={(event) => event.stopPropagation()}
              className="relative w-full max-w-md rounded-xl border border-hairline bg-window p-5 shadow-[var(--shadow-elevated)]"
            >
              <button
                type="button"
                onClick={closeDetails}
                aria-label="Close details"
                className="absolute right-3 top-3 flex h-7 w-7 items-center justify-center rounded-md text-muted-foreground/50 transition-colors hover:bg-foreground/[0.06] hover:text-foreground"
              >
                <X className="h-3.5 w-3.5" />
              </button>

              <div className="mb-4 flex h-14 w-14 items-center justify-center overflow-hidden rounded-full border border-[#c9a06a]/30 bg-[#c9a06a]/10 font-mono text-[15px] text-[#e0bd8a]">
                {selected.imagePath ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img src={selected.imagePath} alt={selected.title} className="h-full w-full object-cover" />
                ) : (
                  initials(selected.title)
                )}
              </div>

              <p className="mb-1.5 inline-block rounded-full border border-hairline px-2 py-0.5 text-[9px] font-mono uppercase tracking-[0.12em] text-muted-foreground/60">
                {KIND_LABEL[selected.kind]}
              </p>

              <h3 className="pr-8 text-[15px] leading-snug text-foreground/90">
                {selected.title}
              </h3>
              <p className="mt-1 text-[11px] font-mono text-muted-foreground/55">
                {selected.issuer}
                {selected.date ? ` · ${selected.date}` : ''}
              </p>

              {selected.relevance && (
                <p className="mt-3 border-t border-hairline pt-3 text-[11.5px] leading-relaxed text-muted-foreground/65">
                  {selected.relevance}
                </p>
              )}

              {selected.verifyUrl && (
                <a
                  href={selected.verifyUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-4 inline-flex items-center gap-1.5 text-[10px] font-mono text-primary/85 underline-offset-2 transition-colors hover:text-primary hover:underline"
                >
                  Verify on Credly
                  <ExternalLink className="h-3 w-3" />
                </a>
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
