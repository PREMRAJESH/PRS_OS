'use client'

import { useEffect } from 'react'
import { Download, ExternalLink, FileText, X } from 'lucide-react'
import { useOSStore } from '@/store/os-store'

export function PdfViewerModal() {
  const pdfUrl = useOSStore((s) => s.pdfUrl)
  const pdfTitle = useOSStore((s) => s.pdfTitle)
  const clearPdf = useOSStore((s) => s.clearPdf)

  useEffect(() => {
    if (!pdfUrl) return
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') clearPdf()
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [pdfUrl, clearPdf])

  if (!pdfUrl) return null

  return (
    <div className="fixed inset-0 z-[90] flex flex-col bg-black/75 backdrop-blur-md p-3 sm:p-6">
      <div className="mx-auto flex h-full w-full max-w-5xl flex-col overflow-hidden rounded-xl border border-hairline-strong bg-card shadow-2xl">
        <header className="flex items-center justify-between gap-3 border-b border-hairline px-4 py-2.5 shrink-0">
          <div className="flex items-center gap-2 min-w-0">
            <FileText className="h-4 w-4 text-primary shrink-0" />
            <span className="truncate font-mono text-xs font-medium text-foreground">
              {pdfTitle || 'Document'}
            </span>
          </div>
          <div className="flex items-center gap-2">
            <a
              href={pdfUrl}
              download
              className="inline-flex items-center gap-1.5 rounded-md border border-hairline px-2.5 py-1 text-xs font-mono text-foreground/85 hover:border-primary/40"
            >
              <Download className="h-3.5 w-3.5" />
              <span className="hidden sm:inline">Download</span>
            </a>
            <a
              href={pdfUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-md border border-hairline px-2.5 py-1 text-xs font-mono text-foreground/85 hover:border-primary/40"
            >
              <ExternalLink className="h-3.5 w-3.5" />
              <span className="hidden sm:inline">New Tab</span>
            </a>
            <button
              type="button"
              onClick={clearPdf}
              aria-label="Close PDF viewer"
              className="rounded-md border border-hairline p-1.5 text-muted-foreground hover:text-foreground cursor-pointer"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        </header>

        <iframe
          src={pdfUrl}
          title={pdfTitle || 'PDF Viewer'}
          className="flex-1 w-full bg-background border-0"
        />
      </div>
    </div>
  )
}
