'use client'

import { useEffect, useMemo, useState } from 'react'
import { BookOpen, ListTree, Search } from 'lucide-react'
import { projectsData, type ProjectData } from '@/data/projects'
import { useOSStore } from '@/store/os-store'
import { Bookshelf } from './bookshelf'
import { PageFlipReader } from './page-flip-reader'

type CategoryFilter = 'All' | 'Full Stack' | 'AI/ML' | 'Developer Tooling'

function matchesCategory(project: ProjectData, category: CategoryFilter): boolean {
  if (category === 'All') return true
  const cats = project.stack.map((s) => s.category)
  if (category === 'AI/ML') return cats.includes('ai')
  if (category === 'Developer Tooling') return cats.includes('tools')
  return cats.includes('frontend') || cats.includes('backend')
}

export function LibraryWindow() {
  const selectedBookId = useOSStore((s) => s.selectedBookId)
  const clearSelectedBook = useOSStore((s) => s.clearSelectedBook)

  const [search, setSearch] = useState('')
  const [category, setCategory] = useState<CategoryFilter>('All')
  const [showIndex, setShowIndex] = useState(false)
  const [activeBook, setActiveBook] = useState<{ project: ProjectData; index: number } | null>(null)
  const [bookmarkedIds, setBookmarkedIds] = useState<string[]>([])

  useEffect(() => {
    try {
      const saved = JSON.parse(window.localStorage.getItem('prs-library-ribbons') || '[]')
      if (Array.isArray(saved)) setBookmarkedIds(saved)
    } catch {}
  }, [])

  useEffect(() => {
    if (!selectedBookId) return
    const idx = projectsData.findIndex((p) => p.id === selectedBookId)
    if (idx !== -1) {
      openBook(projectsData[idx], idx)
    }
    clearSelectedBook()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [selectedBookId])

  const openBook = (project: ProjectData, index: number) => {
    setActiveBook({ project, index })
    setBookmarkedIds((prev) => {
      const next = prev.includes(project.id) ? prev : [...prev, project.id]
      try {
        window.localStorage.setItem('prs-library-ribbons', JSON.stringify(next))
      } catch {}
      return next
    })
  }

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase()
    return projectsData.filter((p) => {
      if (!matchesCategory(p, category)) return false
      if (!q) return true
      return (
        p.name.toLowerCase().includes(q) ||
        p.tagline.toLowerCase().includes(q) ||
        p.stack.some((s) => s.name.toLowerCase().includes(q))
      )
    })
  }, [search, category])

  return (
    <div className="h-full flex flex-col font-sans">
      {/* Librarian Toolbar */}
      <div className="px-5 py-3.5 border-b border-hairline flex flex-wrap items-center justify-between gap-3 shrink-0">
        <span className="font-mono text-[11px] text-muted-foreground/70">
          {filtered.length} volumes
        </span>

        <div className="flex flex-wrap items-center gap-2">
          <div className="relative">
            <Search className="w-3.5 h-3.5 text-muted-foreground/60 absolute left-2.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search volumes..."
              className="h-7 w-44 rounded-md border border-hairline bg-background/60 pl-8 pr-2.5 text-xs text-foreground placeholder:text-muted-foreground/50 focus:outline-none focus:border-primary/50"
            />
          </div>

          {(['All', 'Full Stack', 'AI/ML', 'Developer Tooling'] as CategoryFilter[]).map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setCategory(cat)}
              className={`h-7 rounded-md px-2.5 font-mono text-[10.5px] transition-colors cursor-pointer ${
                category === cat
                  ? 'bg-primary text-primary-foreground'
                  : 'border border-hairline bg-card text-muted-foreground hover:text-foreground'
              }`}
            >
              {cat}
            </button>
          ))}

          <button
            type="button"
            onClick={() => setShowIndex((v) => !v)}
            className="h-7 inline-flex items-center gap-1.5 rounded-md border border-hairline px-2.5 font-mono text-[10.5px] text-muted-foreground hover:text-foreground cursor-pointer"
          >
            <ListTree className="w-3 h-3" />
            Index
          </button>
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-1 flex overflow-hidden">
        {showIndex && (
          <aside className="w-52 shrink-0 border-r border-hairline bg-surface/40 overflow-y-auto custom-scrollbar p-3">
            <p className="text-eyebrow mb-2">Index</p>
            <div className="space-y-1">
              {projectsData.map((p, idx) => (
                <button
                  key={p.id}
                  type="button"
                  onClick={() => openBook(p, idx)}
                  className="w-full text-left rounded px-2 py-1.5 text-xs text-muted-foreground hover:bg-foreground/[0.04] hover:text-foreground truncate cursor-pointer"
                >
                  {String(idx + 1).padStart(2, '0')}. {p.name}
                </button>
              ))}
            </div>
          </aside>
        )}

        <div className="flex-1 overflow-y-auto custom-scrollbar p-6">
          <Bookshelf
            projects={filtered}
            bookmarkedIds={bookmarkedIds}
            onOpenBook={openBook}
          />
        </div>
      </div>

      {activeBook && (
        <PageFlipReader
          project={activeBook.project}
          volumeIndex={activeBook.index}
          onClose={() => setActiveBook(null)}
          onNextBook={() => {
            const nextIdx = (activeBook.index + 1) % projectsData.length
            openBook(projectsData[nextIdx], nextIdx)
          }}
        />
      )}
    </div>
  )
}
