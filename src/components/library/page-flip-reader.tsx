'use client'

import { forwardRef, useEffect, useRef, useState } from 'react'
import HTMLFlipBook from 'react-pageflip'
import {
  ArrowLeft,
  ArrowRight,
  ExternalLink,
  Github,
  Globe,
  Maximize2,
  Minimize2,
  Volume2,
  VolumeX,
  X,
} from 'lucide-react'
import type { ProjectData } from '@/data/projects'
import { useOSStore } from '@/store/os-store'

const Page = forwardRef<HTMLDivElement, { children: React.ReactNode; pageNumber: number }>(
  ({ children, pageNumber }, ref) => (
    <div
      ref={ref}
      style={{ height: '100%' }}
      className="relative h-full min-h-full w-full overflow-hidden border border-hairline bg-card p-7 sm:p-10 text-foreground shadow-[inset_0_0_24px_rgba(0,0,0,0.06)] flex flex-col justify-between"
    >
      <div className="flex-1 overflow-y-auto custom-scrollbar pr-1 text-[15.5px] leading-relaxed">
        {children}
      </div>
      <div className="mt-3 flex items-center justify-between border-t border-hairline pt-2 text-[11px] font-mono text-muted-foreground/75">
        <span>PRS-OS · Library</span>
        <span>p. {pageNumber}</span>
      </div>
    </div>
  )
)
Page.displayName = 'Page'

export function PageFlipReader({
  project,
  volumeIndex,
  onClose,
  onNextBook,
}: {
  project: ProjectData
  volumeIndex: number
  onClose: () => void
  onNextBook: () => void
}) {
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const bookRef = useRef<any>(null)
  const [pageIndex, setPageIndex] = useState(0)
  const [soundEnabled, setSoundEnabled] = useState(false)
  const [iframeLoaded, setIframeLoaded] = useState(false)
  const [iframeTimedOut, setIframeTimedOut] = useState(false)
  const [zoomed, setZoomed] = useState(false)
  const openBrowser = useOSStore((s) => s.openBrowser)

  useEffect(() => {
    setIframeLoaded(false)
    setIframeTimedOut(false)
  }, [project.id])

  useEffect(() => {
    if (!project.demo || iframeLoaded) return
    const timer = window.setTimeout(() => setIframeTimedOut(true), 6000)
    return () => window.clearTimeout(timer)
  }, [project.demo, iframeLoaded])

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        if (zoomed) setZoomed(false)
        else onClose()
      }
      if (e.key === 'ArrowRight') bookRef.current?.pageFlip()?.flipNext()
      if (e.key === 'ArrowLeft') bookRef.current?.pageFlip()?.flipPrev()
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [onClose, zoomed])

  return (
    <div className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-black/75 backdrop-blur-md p-4">
      {/* Top reader controls */}
      <div className="mb-3 flex w-full max-w-[1100px] items-center justify-between text-xs font-mono text-white/85">
        <span className="truncate">
          Vol. {String(volumeIndex + 1).padStart(2, '0')} — {project.name}
        </span>
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setSoundEnabled((v) => !v)}
            aria-label="Toggle page flip sound"
            className="rounded-md border border-white/20 bg-black/40 p-1.5 hover:border-primary/60 cursor-pointer"
          >
            {soundEnabled ? <Volume2 className="h-3.5 w-3.5" /> : <VolumeX className="h-3.5 w-3.5" />}
          </button>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close book"
            className="rounded-md border border-white/20 bg-black/40 p-1.5 hover:border-primary/60 cursor-pointer"
          >
            <X className="h-3.5 w-3.5" />
          </button>
        </div>
      </div>

      {/* Two-page spread */}
      <div className="relative flex w-full max-w-[1100px] items-center justify-center">
        {/* @ts-expect-error react-pageflip types */}
        <HTMLFlipBook
          ref={bookRef}
          width={520}
          height={640}
          size="stretch"
          minWidth={300}
          maxWidth={550}
          minHeight={400}
          maxHeight={680}
          showCover={false}
          maxShadowOpacity={0.22}
          flippingTime={650}
          mobileScrollSupport={true}
          onFlip={(e: { data: number }) => setPageIndex(e.data)}
          className="shadow-[0_28px_70px_rgba(0,0,0,0.65)]"
        >
          {/* Page 1: Title & ACTIVE Stamp */}
          <Page pageNumber={1}>
            <div className="flex h-full flex-col justify-between">
              <div className="flex items-center justify-between">
                <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-muted-foreground">
                  Vol. {String(volumeIndex + 1).padStart(2, '0')} · 2026
                </span>
                <span className="rotate-[-6deg] rounded border-2 border-primary px-2.5 py-0.5 font-mono text-[10.5px] font-bold uppercase tracking-widest text-primary">
                  {project.status}
                </span>
              </div>

              <div className="my-auto py-8">
                <h2 className="font-display text-4xl leading-tight text-foreground">
                  {project.name}
                </h2>
                <p className="mt-4 text-base leading-relaxed text-muted-foreground">
                  {project.tagline}
                </p>
              </div>

              <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-muted-foreground/85">
                Prem Sargara · PRS-OS
              </p>
            </div>
          </Page>

          {/* Page 2: THE PROBLEM */}
          <Page pageNumber={2}>
            <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-primary">
              Chapter I · The Problem
            </p>
            <h3 className="mt-2 font-display text-2xl text-foreground">Why it exists</h3>
            <p className="mt-4 text-[15px] leading-relaxed text-muted-foreground">
              {project.challenges[0] || project.tagline}
            </p>
            {project.challenges[1] && (
              <p className="mt-4 text-[14.5px] leading-relaxed text-muted-foreground/90">
                {project.challenges[1]}
              </p>
            )}
          </Page>

          {/* Page 3: WHAT SOLVES IT */}
          <Page pageNumber={3}>
            <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-primary">
              Chapter II · What Solves It
            </p>
            <h3 className="mt-2 font-display text-2xl text-foreground">Approach</h3>
            <p className="mt-4 text-[15px] leading-relaxed text-muted-foreground">
              {project.overview}
            </p>
          </Page>

          {/* Page 4: WHAT I MADE */}
          <Page pageNumber={4}>
            <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-primary">
              Chapter III · What I Made
            </p>
            <h3 className="mt-2 font-display text-2xl text-foreground">Architecture &amp; Stack</h3>
            <p className="mt-4 text-[15px] leading-relaxed text-muted-foreground">
              {project.architecture}
            </p>
            <div className="mt-5 flex flex-wrap gap-2">
              {project.stack.map((t) => (
                <span
                  key={t.name}
                  className="rounded border border-hairline bg-background/60 px-2.5 py-1 font-mono text-[11.5px] text-foreground/90"
                >
                  {t.name}
                </span>
              ))}
            </div>
          </Page>

          {/* Page 5: Plate I — Software Preview (1280x800 scaled) */}
          <Page pageNumber={5}>
            <div className="flex items-center justify-between gap-2">
              <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-primary">
                Plate I · Software Preview
              </p>
              <div className="flex items-center gap-2">
                {project.demo && (
                  <button
                    type="button"
                    onClick={() => setZoomed(true)}
                    aria-label="Zoom Plate I"
                    className="rounded border border-hairline p-1 text-muted-foreground hover:text-foreground cursor-pointer"
                  >
                    <Maximize2 className="h-3.5 w-3.5" />
                  </button>
                )}
                {project.demo && (
                  <button
                    type="button"
                    onClick={() => openBrowser(project.demo!, project.name)}
                    className="font-mono text-[11px] text-primary hover:underline cursor-pointer"
                  >
                    Open in Browser →
                  </button>
                )}
              </div>
            </div>

            {project.demo ? (
              <div className="mt-3 overflow-hidden rounded-lg border border-hairline-strong bg-background">
                <div className="flex items-center gap-2 border-b border-hairline px-3 py-1.5 text-[10.5px] font-mono text-muted-foreground">
                  <Globe className="h-3.5 w-3.5 text-primary shrink-0" />
                  <span className="truncate">{project.demo}</span>
                </div>
                <div className="relative h-[265px] w-full overflow-hidden bg-background">
                  {/* Static fallback / skeleton */}
                  <div className="absolute inset-0 flex flex-col items-center justify-center p-4 text-center">
                    <p className="font-display text-lg text-foreground/80">{project.name}</p>
                    <p className="mt-1 text-xs text-muted-foreground">
                      {iframeTimedOut
                        ? 'Live preview unavailable, open in browser'
                        : 'Loading 1280×800 live preview…'}
                    </p>
                  </div>
                  {pageIndex >= 2 && !iframeTimedOut && (
                    <iframe
                      src={project.demo}
                      title={`${project.name} Plate I`}
                      onLoad={() => setIframeLoaded(true)}
                      className={`relative z-10 h-[800px] w-[1280px] origin-top-left scale-[0.33] border-0 transition-opacity duration-300 ${
                        iframeLoaded ? 'opacity-100' : 'opacity-0'
                      }`}
                    />
                  )}
                </div>
              </div>
            ) : (
              <div className="mt-4 flex h-60 flex-col items-center justify-center rounded-lg border border-dashed border-hairline p-4 text-center">
                <p className="text-sm text-muted-foreground">
                  No live deployment URL configured for this project.
                </p>
              </div>
            )}
          </Page>

          {/* Page 6: Colophon & Actions */}
          <Page pageNumber={6}>
            <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-primary">
              Colophon · Links
            </p>
            <h3 className="mt-2 font-display text-2xl text-foreground">Explore {project.name}</h3>
            <div className="mt-6 flex flex-col gap-3">
              {project.demo && (
                <button
                  type="button"
                  onClick={() => openBrowser(project.demo!, project.name)}
                  className="inline-flex items-center justify-between rounded-lg bg-primary px-4 py-3 text-sm font-medium text-primary-foreground hover:opacity-90 cursor-pointer"
                >
                  <span>Open in Browser</span>
                  <ExternalLink className="h-4 w-4" />
                </button>
              )}
              <a
                href={project.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-between rounded-lg border border-hairline-strong bg-background px-4 py-3 text-sm font-medium text-foreground hover:border-primary/40"
              >
                <span>View on GitHub</span>
                <Github className="h-4 w-4" />
              </a>
              <button
                type="button"
                onClick={onNextBook}
                className="mt-2 inline-flex items-center justify-between rounded-lg border border-hairline px-4 py-3 text-sm font-mono text-muted-foreground hover:text-foreground hover:border-hairline-strong cursor-pointer"
              >
                <span>Next book</span>
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          </Page>
        </HTMLFlipBook>
      </div>

      {/* Bottom page navigation */}
      <div className="mt-3 flex items-center gap-3 text-xs font-mono text-white/85">
        <button
          type="button"
          onClick={() => bookRef.current?.pageFlip()?.flipPrev()}
          className="inline-flex items-center gap-1 rounded border border-white/20 bg-black/40 px-3 py-1.5 hover:border-primary/60 cursor-pointer"
        >
          <ArrowLeft className="h-3.5 w-3.5" /> Prev
        </button>
        <span>Page {pageIndex + 1} / 6</span>
        <button
          type="button"
          onClick={() => bookRef.current?.pageFlip()?.flipNext()}
          className="inline-flex items-center gap-1 rounded border border-white/20 bg-black/40 px-3 py-1.5 hover:border-primary/60 cursor-pointer"
        >
          Next <ArrowRight className="h-3.5 w-3.5" />
        </button>
      </div>

      {/* Zoomed Plate I Modal */}
      {zoomed && project.demo && (
        <div className="fixed inset-0 z-[60] flex flex-col bg-black/85 p-6">
          <div className="mb-3 flex items-center justify-between text-xs font-mono text-white">
            <span>Plate I — {project.name} ({project.demo})</span>
            <button
              type="button"
              onClick={() => setZoomed(false)}
              className="inline-flex items-center gap-1.5 rounded border border-white/20 px-2.5 py-1 hover:border-primary cursor-pointer"
            >
              <Minimize2 className="h-3.5 w-3.5" /> Close Zoom
            </button>
          </div>
          <iframe
            src={project.demo}
            title={`${project.name} Zoomed`}
            className="flex-1 w-full rounded-lg border border-white/15 bg-background"
          />
        </div>
      )}
    </div>
  )
}
