import { useRef, useState, useEffect, type ReactNode, useCallback } from 'react'
import { motion, useMotionValue, useSpring, useTransform, useVelocity } from 'framer-motion'
import { useOSStore, type Window, type WindowType } from '@/store/os-store'
import {
  X,
  Minus,
  Square,
  Copy,
  FolderOpen,
  Terminal,
  FileText,
  Code2,
  History,
  Settings,
  Sparkles,
  User,
  Github,
  Globe,
  Mail,
  GraduationCap,
  Briefcase,
  Award,
  Trophy,
  Youtube,
} from 'lucide-react'

const WINDOW_ICONS: Record<WindowType, typeof FolderOpen> = {
  projects: FolderOpen,
  terminal: Terminal,
  resume: FileText,
  skills: Code2,
  timeline: History,
  settings: Settings,
  'ai-assistant': Sparkles,
  about: User,
  github: Github,
  runtime: Globe,
  'quick-links': Mail,
  education: GraduationCap,
  experience: Briefcase,
  certifications: Award,
  'trophy-cabinet': Trophy,
  youtube: Youtube,
}

/* â”€â”€â”€ Constants â”€â”€â”€ */
const TITLE_BAR_H = 40
const MIN_W = 320
const MIN_H = 240
const EDGE_SNAP = 24  // Pixels from edge to snap
const MIN_VISIBLE_HEADER = 100 // Minimum width of titlebar that must stay visible

interface OSWindowProps {
  window: Window
  children: ReactNode
}

export function OSWindow({ window: win, children }: OSWindowProps) {
  const {
    closeWindow,
    focusWindow,
    minimizeWindow,
    maximizeWindow,
    activeWindow,
    updateWindowPosition,
    updateWindowSize,
    workArea,
  } = useOSStore()

  const windowRef = useRef<HTMLDivElement>(null)
  const [isDragging, setIsDragging] = useState(false)
  const [isResizing, setIsResizing] = useState(false)
  const isActive = activeWindow === win.id

  // â”€â”€ Motion values: isolated from React render cycle â”€â”€
  const x = useMotionValue(win.position.x)
  const y = useMotionValue(win.position.y)
  const w = useMotionValue(win.size.width)
  const h = useMotionValue(win.size.height)

  // Velocity for physics effects
  const xVel = useVelocity(x)
  const rotY = useTransform(xVel, [-3000, 0, 3000], [-2.5, 0, 2.5])
  const smoothRotY = useSpring(rotY, { stiffness: 150, damping: 25 })

  // Sync motion values from store when not interacting
  useEffect(() => {
    if (!isDragging && !isResizing) {
      x.set(win.position.x)
      y.set(win.position.y)
      w.set(win.size.width)
      h.set(win.size.height)
    }
  }, [win.position.x, win.position.y, win.size.width, win.size.height, isDragging, isResizing, x, y, w, h])

  // â”€â”€ Viewport clamping & Snapping â”€â”€
  // Window x/y are LOCAL to the desktop <main> (its offset parent), so the
  // usable space spans [0..workArea.width] Ã— [0..workArea.height].
  const getClampedPos = useCallback((rawX: number, rawY: number): [number, number] => {
    const { width: areaW, height: areaH } = workArea
    const curW = w.get()
    const curH = h.get()

    let cx = rawX
    let cy = rawY

    // Snapping logic (relative to the work area edges)
    if (Math.abs(cx) < EDGE_SNAP) cx = 0
    if (Math.abs(cx + curW - areaW) < EDGE_SNAP) cx = areaW - curW
    if (Math.abs(cy) < EDGE_SNAP) cy = 0
    if (Math.abs(cy + curH - areaH) < EDGE_SNAP) cy = areaH - curH

    // Hard constraints: never lose the window within the work area
    cx = Math.min(Math.max(0, cx), Math.max(0, areaW - MIN_VISIBLE_HEADER))
    cy = Math.min(Math.max(0, cy), Math.max(0, areaH - TITLE_BAR_H))

    return [cx, cy]
  }, [w, h, workArea])

  // â”€â”€ Drag handler â”€â”€
  const handleDragStart = useCallback((e: React.PointerEvent) => {
    if (win.isMaximized || isResizing || win.isMinimized) return
    e.preventDefault()
    e.stopPropagation()
    setIsDragging(true)
    focusWindow(win.id)

    const startX = x.get()
    const startY = y.get()
    const offsetX = e.clientX - startX
    const offsetY = e.clientY - startY

    const onMove = (ev: PointerEvent) => {
      const [cx, cy] = getClampedPos(ev.clientX - offsetX, ev.clientY - offsetY)
      x.set(cx)
      y.set(cy)
    }

    const onUp = () => {
      setIsDragging(false)
      updateWindowPosition(win.id, { x: x.get(), y: y.get() })
      window.removeEventListener('pointermove', onMove)
      window.removeEventListener('pointerup', onUp)
    }

    window.addEventListener('pointermove', onMove)
    window.addEventListener('pointerup', onUp)
  }, [win.isMaximized, win.isMinimized, win.id, isResizing, x, y, focusWindow, updateWindowPosition, getClampedPos])

  // â”€â”€ Resize handler â”€â”€
  const handleResizeStart = useCallback((e: React.PointerEvent, edges: string) => {
    if (win.isMinimized) return
    e.stopPropagation()
    e.preventDefault()
    setIsResizing(true)
    focusWindow(win.id)

    const startMX = e.clientX
    const startMY = e.clientY
    const startW = w.get()
    const startH = h.get()
    const startX = x.get()
    const startY = y.get()

    const onMove = (ev: PointerEvent) => {
      const dx = ev.clientX - startMX
      const dy = ev.clientY - startMY

      if (edges.includes('e')) w.set(Math.max(MIN_W, startW + dx))
      if (edges.includes('s')) h.set(Math.max(MIN_H, startH + dy))
      if (edges.includes('w')) {
        const newW = Math.max(MIN_W, startW - dx)
        w.set(newW)
        x.set(startX + (startW - newW))
      }
      if (edges.includes('n')) {
        const newH = Math.max(MIN_H, startH - dy)
        h.set(newH)
        y.set(startY + (startH - newH))
      }
    }

    const onUp = () => {
      setIsResizing(false)
      updateWindowPosition(win.id, { x: x.get(), y: y.get() })
      updateWindowSize(win.id, { width: w.get(), height: h.get() })
      window.removeEventListener('pointermove', onMove)
      window.removeEventListener('pointerup', onUp)
    }

    window.addEventListener('pointermove', onMove)
    window.addEventListener('pointerup', onUp)
  }, [win.id, win.isMinimized, w, h, x, y, focusWindow, updateWindowPosition, updateWindowSize])

  // â”€â”€ Animation Setup â”€â”€
  const dockRect = win.dockRect
  // Dock rect is measured in screen coords; convert to <main>-local space so the
  // minimized window flies toward the actual dock icon.
  const dockX = dockRect ? dockRect.x + dockRect.width / 2 - workArea.left : workArea.width / 2
  const dockY = dockRect ? dockRect.y + dockRect.height / 2 - workArea.top : workArea.height

  const variants: any = {
    standard: {
      opacity: 1,
      scale: 1,
      x: x.get(),
      y: y.get(),
      width: w.get(),
      height: h.get(),
      borderRadius: 11,
      filter: 'blur(0px) brightness(1)',
      pointerEvents: 'auto',
      transition: {
        type: 'spring',
        stiffness: 380,
        damping: 30,
        mass: 0.8,
      }
    },
    maximized: {
      opacity: 1,
      scale: 1,
      // Windows are absolute-positioned inside the desktop <main>, so local
      // origin (0,0) maps to the top-left of that <main>. Filling its measured
      // width/height guarantees the window never overflows the work area.
      x: 0,
      y: 0,
      width: workArea.width,
      height: workArea.height,
      borderRadius: 0,
      filter: 'blur(0px) brightness(1)',
      pointerEvents: 'auto',
      transition: {
        type: 'spring',
        stiffness: 300,
        damping: 32,
      }
    },
    minimized: {
      opacity: 0,
      scale: 0.1,
      x: dockX - (win.size.width / 2),
      y: dockY - (win.size.height / 2),
      filter: 'blur(4px) brightness(0.7)',
      pointerEvents: 'none',
      transition: {
        type: 'spring',
        stiffness: 400,
        damping: 38,
        mass: 1,
      }
    },
    inactive: {
      opacity: 1,
      scale: 0.995,
      x: x.get(),
      y: y.get(),
      width: w.get(),
      height: h.get(),
      borderRadius: 11,
      filter: 'brightness(0.92) saturate(0.94)',
      pointerEvents: 'auto',
      transition: { duration: 0.4 }
    }
  }

  const currentState = win.isMinimized 
    ? 'minimized' 
    : (win.isMaximized ? 'maximized' : (isActive ? 'standard' : 'inactive'))

  const triggerPos = win.triggerPosition
  const Icon = WINDOW_ICONS[win.type] ?? FileText

  return (
    <motion.div
      ref={windowRef}
      initial={triggerPos ? {
        opacity: 0,
        scale: 0.2,
        // triggerPos is screen coords from the dock icon; convert to <main>-local space
        x: triggerPos.x - workArea.left - win.size.width/2,
        y: triggerPos.y - workArea.top - win.size.height/2
      } : 'minimized'}
      animate={currentState}
      variants={variants}
      style={{
        position: 'absolute',
        top: 0,
        left: 0,
        zIndex: win.zIndex,
        rotateY: isDragging ? smoothRotY : 0,
        perspective: 1000,
        willChange: 'transform, width, height, opacity',
      } as any}
      onPointerDown={() => focusWindow(win.id)}
      className={`
        flex flex-col overflow-hidden absolute window-surface
        transition-shadow duration-500 ease-out
        ${isActive
          ? 'shadow-[var(--shadow-window)] ring-1 ring-foreground/[0.13]'
          : 'shadow-[var(--shadow-window-inactive)] ring-1 ring-foreground/[0.07]'
        }
        ${isDragging || isResizing
          ? 'shadow-[0_60px_130px_-24px_rgba(10,7,4,0.9)] transition-none'
          : ''
        }
      `}
    >
      {/* â”€â”€ Title bar â”€â”€ */}
      <div
        className={`
          relative h-10 flex items-center justify-between px-3 shrink-0
          border-b border-hairline
          ${isActive ? 'bg-window-chrome/80' : 'bg-transparent'}
          select-none touch-none
          ${win.isMaximized ? 'cursor-default' : isDragging ? 'cursor-grabbing' : 'cursor-grab'}
        `}
        onPointerDown={handleDragStart}
        onDoubleClick={() => maximizeWindow(win.id)}
      >
        <div className="flex items-center gap-2 min-w-0 pointer-events-none">
          <Icon
            className={`w-3.5 h-3.5 shrink-0 transition-colors ${
              isActive ? 'text-primary/80' : 'text-muted-foreground/45'
            }`}
          />
          <span
            className={`text-[11.5px] font-medium tracking-tight truncate transition-colors ${
              isActive ? 'text-foreground/80' : 'text-muted-foreground/50'
            }`}
          >
            {win.title}
          </span>
        </div>

        <div className="flex items-center gap-0.5">
          <button
            onPointerDown={(e) => e.stopPropagation()}
            onClick={(e) => { e.stopPropagation(); minimizeWindow(win.id) }}
            className="w-6 h-6 rounded-md flex items-center justify-center text-muted-foreground/55 hover:text-foreground hover:bg-foreground/[0.06] active:scale-95 transition-all"
            aria-label="Minimize window"
          >
            <Minus className="w-3 h-3" />
          </button>
          <button
            onPointerDown={(e) => e.stopPropagation()}
            onClick={(e) => { e.stopPropagation(); maximizeWindow(win.id) }}
            className="w-6 h-6 rounded-md flex items-center justify-center text-muted-foreground/55 hover:text-foreground hover:bg-foreground/[0.06] active:scale-95 transition-all"
            aria-label={win.isMaximized ? 'Restore window' : 'Maximize window'}
          >
            {win.isMaximized
              ? <Copy className="w-2.5 h-2.5" />
              : <Square className="w-2.5 h-2.5" />
            }
          </button>
          <button
            onPointerDown={(e) => e.stopPropagation()}
            onClick={(e) => { e.stopPropagation(); closeWindow(win.id) }}
            className="w-6 h-6 rounded-md flex items-center justify-center text-muted-foreground/55 hover:text-destructive hover:bg-destructive/15 active:scale-95 transition-all"
            aria-label="Close window"
          >
            <X className="w-3 h-3" />
          </button>
        </div>
      </div>

      {/* â”€â”€ Content â”€â”€ */}
      <div className="flex-1 overflow-hidden bg-transparent relative">
        <div className={`w-full h-full ${win.isMinimized ? 'pointer-events-none' : ''}`}>
          {children}
        </div>
      </div>

      {/* â”€â”€ Resize handles (all edges + corners) â”€â”€ */}
      {!win.isMaximized && !win.isMinimized && (
        <>
          {/* Edges */}
          <div className="absolute right-0 top-10 bottom-0 w-2 cursor-e-resize z-20 group" onPointerDown={(e) => handleResizeStart(e, 'e')}>
             <div className="w-full h-full hover:bg-primary/5 transition-colors" />
          </div>
          <div className="absolute left-0 top-10 bottom-0 w-2 cursor-w-resize z-20 group" onPointerDown={(e) => handleResizeStart(e, 'w')}>
             <div className="w-full h-full hover:bg-primary/5 transition-colors" />
          </div>
          <div className="absolute bottom-0 left-0 right-0 h-2 cursor-s-resize z-20 group" onPointerDown={(e) => handleResizeStart(e, 's')}>
             <div className="w-full h-full hover:bg-primary/5 transition-colors" />
          </div>
          {/* Corners */}
          <div className="absolute bottom-0 right-0 w-6 h-6 cursor-se-resize z-30" onPointerDown={(e) => handleResizeStart(e, 'se')} />
          <div className="absolute bottom-0 left-0 w-6 h-6 cursor-sw-resize z-30" onPointerDown={(e) => handleResizeStart(e, 'sw')} />
        </>
      )}
    </motion.div>
  )
}


