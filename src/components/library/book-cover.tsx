'use client'

import type { ProjectData } from '@/data/projects'

function CoverPattern({ id }: { id: string }) {
  switch (id) {
    case 'yojanasaathi':
      return (
        <svg viewBox="0 0 120 120" className="w-full h-full opacity-35" fill="none">
          <circle cx="60" cy="60" r="38" stroke="currentColor" strokeWidth="1.4" />
          <circle cx="60" cy="60" r="24" stroke="currentColor" strokeWidth="1" strokeDasharray="3 3" />
          {Array.from({ length: 12 }).map((_, i) => {
            const angle = (i * 30 * Math.PI) / 180
            return (
              <line
                key={i}
                x1="60"
                y1="60"
                x2={60 + Math.cos(angle) * 38}
                y2={60 + Math.sin(angle) * 38}
                stroke="currentColor"
                strokeWidth="1"
              />
            )
          })}
        </svg>
      )
    case 'fairlens':
      return (
        <svg viewBox="0 0 120 120" className="w-full h-full opacity-35" fill="none">
          <circle cx="60" cy="60" r="34" stroke="currentColor" strokeWidth="1.4" />
          <path d="M60 26 A34 34 0 0 1 60 94 Z" fill="currentColor" fillOpacity="0.22" />
          <line x1="22" y1="60" x2="98" y2="60" stroke="currentColor" strokeWidth="1.2" />
        </svg>
      )
    case 'software-mri':
      return (
        <svg viewBox="0 0 120 120" className="w-full h-full opacity-35" fill="none">
          <line x1="30" y1="35" x2="88" y2="42" stroke="currentColor" strokeWidth="1.2" />
          <line x1="88" y1="42" x2="64" y2="88" stroke="currentColor" strokeWidth="1.2" />
          <line x1="30" y1="35" x2="64" y2="88" stroke="currentColor" strokeWidth="1.2" />
          <line x1="30" y1="35" x2="26" y2="78" stroke="currentColor" strokeWidth="1" />
          <circle cx="30" cy="35" r="4.5" fill="currentColor" />
          <circle cx="88" cy="42" r="5.5" fill="currentColor" />
          <circle cx="64" cy="88" r="5" fill="currentColor" />
          <circle cx="26" cy="78" r="3.5" fill="currentColor" />
        </svg>
      )
    case 'neuroscan':
      return (
        <svg viewBox="0 0 120 120" className="w-full h-full opacity-35" fill="none">
          {[18, 28, 38, 48].map((r) => (
            <ellipse
              key={r}
              cx="60"
              cy="60"
              rx={r}
              ry={r * 0.72}
              stroke="currentColor"
              strokeWidth="1.2"
              strokeDasharray={r === 28 ? '4 2' : undefined}
            />
          ))}
          <line x1="12" y1="60" x2="108" y2="60" stroke="currentColor" strokeWidth="0.9" />
        </svg>
      )
    case 'darkguard-ai':
      return (
        <svg viewBox="0 0 120 120" className="w-full h-full opacity-35" fill="none">
          <path
            d="M60 18 L92 30 V58 C92 78 77 94 60 102 C43 94 28 78 28 58 V30 L60 18 Z"
            stroke="currentColor"
            strokeWidth="1.4"
          />
          <line x1="34" y1="48" x2="86" y2="48" stroke="currentColor" strokeWidth="0.9" strokeDasharray="3 3" />
          <line x1="34" y1="64" x2="86" y2="64" stroke="currentColor" strokeWidth="0.9" strokeDasharray="3 3" />
          <line x1="60" y1="24" x2="60" y2="96" stroke="currentColor" strokeWidth="0.9" />
        </svg>
      )
    case 'tend':
      return (
        <svg viewBox="0 0 120 120" className="w-full h-full opacity-35" fill="none">
          <circle cx="50" cy="60" r="24" stroke="currentColor" strokeWidth="1.3" />
          <circle cx="70" cy="60" r="24" stroke="currentColor" strokeWidth="1.3" />
          <path d="M60 82 V46" stroke="currentColor" strokeWidth="1.2" />
          <path d="M60 54 C60 44 72 40 76 46 C72 52 64 54 60 54 Z" stroke="currentColor" strokeWidth="1.1" />
        </svg>
      )
    case 'omni-mentor':
      return (
        <svg viewBox="0 0 120 120" className="w-full h-full opacity-35" fill="none">
          <circle cx="60" cy="60" r="14" stroke="currentColor" strokeWidth="1.4" />
          {[0, 60, 120, 180, 240, 300].map((deg) => {
            const rad = (deg * Math.PI) / 180
            const x1 = 60 + Math.cos(rad) * 14
            const y1 = 60 + Math.sin(rad) * 14
            const x2 = 60 + Math.cos(rad) * 36
            const y2 = 60 + Math.sin(rad) * 36
            return (
              <g key={deg}>
                <line x1={x1} y1={y1} x2={x2} y2={y2} stroke="currentColor" strokeWidth="1.1" />
                <circle cx={x2} cy={y2} r="3.5" fill="currentColor" />
              </g>
            )
          })}
        </svg>
      )
    case 'codeviz':
      return (
        <svg viewBox="0 0 120 120" className="w-full h-full opacity-35" fill="none">
          <path d="M38 36 L22 60 L38 84" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M82 36 L98 60 L82 84" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
          <circle cx="60" cy="40" r="4" fill="currentColor" />
          <circle cx="48" cy="72" r="4" fill="currentColor" />
          <circle cx="72" cy="72" r="4" fill="currentColor" />
          <line x1="60" y1="40" x2="48" y2="72" stroke="currentColor" strokeWidth="1.1" />
          <line x1="60" y1="40" x2="72" y2="72" stroke="currentColor" strokeWidth="1.1" />
        </svg>
      )
    case 'page-pulse':
      return (
        <svg viewBox="0 0 120 120" className="w-full h-full opacity-35" fill="none">
          <rect x="30" y="22" width="60" height="76" rx="4" stroke="currentColor" strokeWidth="1.4" />
          <path
            d="M36 62 H48 L54 46 L62 76 L68 56 L74 62 H84"
            stroke="currentColor"
            strokeWidth="1.6"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      )
    default:
      return (
        <svg viewBox="0 0 120 120" className="w-full h-full opacity-30" fill="none">
          <rect x="24" y="24" width="72" height="72" rx="4" stroke="currentColor" strokeWidth="1.2" />
        </svg>
      )
  }
}

export function BookCover({
  project,
  volumeIndex,
  className = '',
}: {
  project: ProjectData
  volumeIndex: number
  className?: string
}) {
  return (
    <div
      className={`relative flex flex-col justify-between overflow-hidden rounded-r-lg rounded-l-[3px] border border-hairline-strong bg-card p-4 text-foreground select-none ${className}`}
      style={{
        backgroundImage:
          'radial-gradient(circle at 50% 45%, rgba(255,255,255,0.06), transparent 70%), repeating-linear-gradient(45deg, rgba(128,128,128,0.03) 0px, rgba(128,128,128,0.03) 1px, transparent 1px, transparent 3px)',
      }}
    >
      {/* Left spine crease */}
      <div className="pointer-events-none absolute inset-y-0 left-0 w-3 bg-gradient-to-r from-black/20 via-white/10 to-transparent" />
      {/* Foil-stamp hover shine */}
      <div className="pointer-events-none absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 bg-gradient-to-tr from-transparent via-primary/10 to-transparent" />

      {/* Top: Edition + Title */}
      <div className="relative z-10 text-center pl-1.5">
        <div className="flex items-center justify-between text-[9px] font-mono uppercase tracking-[0.14em] text-muted-foreground/85">
          <span>Vol. {String(volumeIndex + 1).padStart(2, '0')} · 2026</span>
          <span className="rounded border border-primary/40 px-1.5 py-0.5 text-[8px] font-semibold text-primary">
            PRS
          </span>
        </div>
        <h3 className="mt-2.5 font-display text-[1.25rem] leading-[1.1] tracking-[-0.01em] text-foreground break-words">
          {project.name}
        </h3>
      </div>

      {/* Center: Geometric artwork */}
      <div className="relative z-10 mx-auto my-auto h-24 w-24 text-primary pl-1.5">
        <CoverPattern id={project.id} />
      </div>

      {/* Bottom: Author */}
      <div className="relative z-10 border-t border-hairline pt-2 text-center pl-1.5">
        <span className="font-mono text-[9.5px] uppercase tracking-[0.18em] text-muted-foreground/85">
          Prem Sargara
        </span>
      </div>
    </div>
  )
}
