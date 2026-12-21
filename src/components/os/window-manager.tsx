'use client'

import { AnimatePresence } from 'framer-motion'
import { useOSStore } from '@/store/os-store'
import { OSWindow } from './os-window'
import { LibraryWindow } from '../library/library-window'
import { TerminalWindow } from '../terminal/terminal-window'
import { ResumeViewer } from '../resume/resume-viewer'
import { SkillsWindow } from '../windows/skills-window'
import { TimelineWindow } from '../windows/timeline-window'
import { SettingsWindow } from '../windows/settings-window'
import { GithubWorkspace } from '../github/github-workspace'
import { AIAssistantWindow } from '../ai/ai-assistant-window'
import { YouTubeWindow } from '../windows/youtube-window'
import { AboutWindow } from '../windows/about-window'
import { RuntimeBrowser } from '../runtime/runtime-browser'
import { QuickLinksWindow } from '../windows/quick-links-window'
import { EducationWindow } from '../windows/education-window'
import { ExperienceWindow } from '../windows/experience-window'
import { TrophyCabinetWindow } from '../windows/trophy-cabinet-window'

export function WindowManager() {
  const { windows } = useOSStore()

  return (
    <AnimatePresence mode="popLayout">
      {windows.map((window) => (
        <OSWindow key={window.id} window={window}>
          <WindowContent type={window.type} initialQuery={window.initialQuery} />
        </OSWindow>
      ))}
    </AnimatePresence>
  )
}

function WindowContent({ type, initialQuery }: { type: string; initialQuery?: string | null }) {
  switch (type) {
    case 'projects':
      return <LibraryWindow />
    case 'github':
      return <GithubWorkspace />
    case 'terminal':
      return <TerminalWindow />
    case 'resume':
      return <ResumeViewer />
    case 'skills':
      return <SkillsWindow />
    case 'timeline':
      return <TimelineWindow />
    case 'settings':
      return <SettingsWindow />
    case 'ai-assistant':
      return <AIAssistantWindow initialQuery={initialQuery} />
    case 'youtube':
      return <YouTubeWindow />
    case 'about':
      return <AboutWindow />
    case 'runtime':
      return <RuntimeBrowser />
    case 'quick-links':
      return <QuickLinksWindow />
    case 'education':
      return <EducationWindow />
    case 'experience':
      return <ExperienceWindow />
    case 'trophy-cabinet':
      return <TrophyCabinetWindow />
    default:
      return (
        <div className="flex items-center justify-center h-full text-muted-foreground">
          Unknown window type
        </div>
      )
  }
}
