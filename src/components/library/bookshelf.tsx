'use client'

import { motion } from 'framer-motion'
import { Bookmark } from 'lucide-react'
import type { ProjectData } from '@/data/projects'
import { BookCover } from './book-cover'

export function Book({
  project,
  volumeIndex,
  isCurrentlyReading,
  hasRibbon,
  onOpen,
}: {
  project: ProjectData
  volumeIndex: number
  isCurrentlyReading: boolean
  hasRibbon: boolean
  onOpen: () => void
}) {
  return (
    <motion.button
      type="button"
      layout
      onClick={onOpen}
      whileHover={{ y: -8, scale: 1.02 }}
      transition={{ type: 'spring', stiffness: 300, damping: 24 }}
      className="group relative flex h-[270px] w-[192px] shrink-0 flex-col text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-primary cursor-pointer"
    >
      {isCurrentlyReading && (
        <span className="absolute -top-2.5 left-3 z-20 rounded-full border border-primary/50 bg-primary px-2.5 py-0.5 font-mono text-[9px] font-semibold uppercase tracking-wider text-primary-foreground shadow">
          Currently Reading
        </span>
      )}

      {hasRibbon && (
        <span
          aria-label="Bookmarked"
          className="absolute -top-1 right-3 z-20 text-primary drop-shadow"
        >
          <Bookmark className="h-4 w-4 fill-primary" />
        </span>
      )}

      <BookCover
        project={project}
        volumeIndex={volumeIndex}
        className="h-full w-full shadow-[6px_14px_28px_rgba(0,0,0,0.45)]"
      />
    </motion.button>
  )
}

export function Bookshelf({
  projects,
  bookmarkedIds,
  onOpenBook,
}: {
  projects: ProjectData[]
  bookmarkedIds: string[]
  onOpenBook: (project: ProjectData, index: number) => void
}) {
  return (
    <div className="flex flex-wrap items-start gap-6 pt-3">
      {projects.map((project, idx) => (
        <Book
          key={project.id}
          project={project}
          volumeIndex={idx}
          isCurrentlyReading={idx === 0}
          hasRibbon={bookmarkedIds.includes(project.id)}
          onOpen={() => onOpenBook(project, idx)}
        />
      ))}
    </div>
  )
}
