'use client'

import { useEffect, useMemo, useState } from 'react'
import {
  ArrowLeft,
  ExternalLink,
  Play,
  Search,
  Share2,
  ThumbsUp,
  Youtube,
} from 'lucide-react'
import type { YouTubeChannel, YouTubeVideo } from '@/app/api/youtube/route'

function formatDate(iso: string): string {
  if (!iso) return ''
  try {
    return new Date(iso).toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric',
    })
  } catch {
    return ''
  }
}

export function YouTubeWindow() {
  const [channel, setChannel] = useState<YouTubeChannel>({
    title: 'Merged PRs',
    handle: '@Merged_PRs',
    url: 'https://www.youtube.com/@Merged_PRs',
  })
  const [videos, setVideos] = useState<YouTubeVideo[]>([])
  const [loading, setLoading] = useState(true)
  const [search, setSearch] = useState('')
  const [activeVideo, setActiveVideo] = useState<YouTubeVideo | null>(null)
  const [likedIds, setLikedIds] = useState<Record<string, boolean>>({})
  const [subscribed, setSubscribed] = useState(false)

  useEffect(() => {
    let mounted = true
    fetch('/api/youtube')
      .then((r) => r.json())
      .then((data) => {
        if (!mounted) return
        if (data?.channel) setChannel(data.channel)
        if (Array.isArray(data?.videos)) setVideos(data.videos)
      })
      .catch(() => {})
      .finally(() => {
        if (mounted) setLoading(false)
      })
    return () => {
      mounted = false
    }
  }, [])

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase()
    if (!q) return videos
    return videos.filter(
      (v) =>
        v.title.toLowerCase().includes(q) ||
        v.description.toLowerCase().includes(q)
    )
  }, [videos, search])

  return (
    <div className="h-full flex flex-col bg-background text-foreground font-sans">
      {/* YouTube Top Bar */}
      <header className="px-4 py-2.5 border-b border-hairline flex items-center justify-between gap-3 shrink-0 bg-card/60">
        <div className="flex items-center gap-2">
          {activeVideo && (
            <button
              type="button"
              onClick={() => setActiveVideo(null)}
              aria-label="Back to channel"
              className="p-1.5 rounded-full hover:bg-foreground/[0.06] cursor-pointer"
            >
              <ArrowLeft className="w-4 h-4" />
            </button>
          )}
          <button
            type="button"
            onClick={() => setActiveVideo(null)}
            className="flex items-center gap-1.5 cursor-pointer"
          >
            <span className="flex h-6 w-8 items-center justify-center rounded-md bg-[#FF0000] text-white">
              <Play className="w-3.5 h-3.5 fill-white" />
            </span>
            <span className="font-semibold tracking-tight text-sm">YouTube</span>
          </button>
        </div>

        <div className="flex-1 max-w-md relative">
          <Search className="w-3.5 h-3.5 text-muted-foreground absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search @Merged_PRs videos..."
            className="w-full h-8 rounded-full border border-hairline bg-background pl-9 pr-3 text-xs text-foreground placeholder:text-muted-foreground/60 focus:outline-none focus:border-primary/50"
          />
        </div>

        <a
          href={channel.url}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 rounded-full border border-hairline px-3 py-1 text-xs font-medium hover:border-primary/40"
        >
          <Youtube className="w-3.5 h-3.5 text-[#FF0000]" />
          <span className="hidden sm:inline">{channel.handle}</span>
          <ExternalLink className="w-3 h-3 text-muted-foreground" />
        </a>
      </header>

      {/* Main Content */}
      <div className="flex-1 overflow-y-auto custom-scrollbar">
        {activeVideo ? (
          /* Watch Page */
          <div className="p-4 sm:p-6 grid grid-cols-1 lg:grid-cols-12 gap-6 max-w-6xl mx-auto">
            <div className="lg:col-span-8">
              <div className="aspect-video w-full overflow-hidden rounded-xl bg-black border border-hairline">
                <iframe
                  src={`https://www.youtube.com/embed/${activeVideo.id}?autoplay=1&rel=0`}
                  title={activeVideo.title}
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                  className="w-full h-full border-0"
                />
              </div>

              <h1 className="mt-4 text-lg sm:text-xl font-semibold leading-snug">
                {activeVideo.title}
              </h1>

              <div className="mt-3 flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-hairline">
                <div className="flex items-center gap-3">
                  <div className="w-9 h-9 rounded-full overflow-hidden bg-card border border-hairline flex items-center justify-center font-semibold text-xs">
                    {channel.avatar ? (
                      <img src={channel.avatar} alt={channel.title} className="w-full h-full object-cover" />
                    ) : (
                      'MP'
                    )}
                  </div>
                  <div>
                    <p className="text-sm font-medium">{channel.title}</p>
                    <p className="text-[11px] text-muted-foreground">
                      {channel.subscribers ? `${channel.subscribers} subscribers` : channel.handle}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => setSubscribed((s) => !s)}
                    className={`ml-2 rounded-full px-3.5 py-1.5 text-xs font-medium transition-colors cursor-pointer ${
                      subscribed
                        ? 'bg-card border border-hairline text-foreground'
                        : 'bg-foreground text-background hover:opacity-90'
                    }`}
                  >
                    {subscribed ? 'Subscribed' : 'Subscribe'}
                  </button>
                </div>

                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() =>
                      setLikedIds((prev) => ({ ...prev, [activeVideo.id]: !prev[activeVideo.id] }))
                    }
                    className={`inline-flex items-center gap-1.5 rounded-full border border-hairline px-3 py-1.5 text-xs cursor-pointer ${
                      likedIds[activeVideo.id] ? 'bg-primary/15 border-primary/40 text-primary' : 'bg-card'
                    }`}
                  >
                    <ThumbsUp className="w-3.5 h-3.5" />
                    Like
                  </button>
                  <a
                    href={`https://www.youtube.com/watch?v=${activeVideo.id}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-full border border-hairline bg-card px-3 py-1.5 text-xs hover:border-primary/40"
                  >
                    <Share2 className="w-3.5 h-3.5" />
                    Watch on YT
                  </a>
                </div>
              </div>

              <div className="mt-4 rounded-xl bg-card p-3.5 text-xs leading-relaxed text-muted-foreground whitespace-pre-wrap">
                <p className="font-mono text-[11px] text-foreground/80 mb-1.5">
                  {formatDate(activeVideo.publishedAt)}
                  {activeVideo.views ? ` · ${Number(activeVideo.views).toLocaleString()} views` : ''}
                </p>
                {activeVideo.description || 'No description provided.'}
              </div>
            </div>

            {/* Up Next */}
            <aside className="lg:col-span-4 space-y-3">
              <p className="font-mono text-[11px] uppercase tracking-wider text-muted-foreground">
                Up next
              </p>
              {videos
                .filter((v) => v.id !== activeVideo.id)
                .slice(0, 8)
                .map((v) => (
                  <button
                    key={v.id}
                    type="button"
                    onClick={() => setActiveVideo(v)}
                    className="w-full flex gap-2.5 text-left group cursor-pointer"
                  >
                    <div className="w-36 aspect-video shrink-0 overflow-hidden rounded-lg bg-card border border-hairline">
                      <img
                        src={v.thumbnail}
                        alt={v.title}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform"
                      />
                    </div>
                    <div className="min-w-0 flex-1">
                      <p className="text-xs font-medium leading-snug line-clamp-2 group-hover:text-primary transition-colors">
                        {v.title}
                      </p>
                      <p className="mt-1 text-[10.5px] text-muted-foreground">
                        {channel.title}
                      </p>
                      <p className="text-[10px] text-muted-foreground/75">
                        {formatDate(v.publishedAt)}
                      </p>
                    </div>
                  </button>
                ))}
            </aside>
          </div>
        ) : (
          /* Channel Home & Video Grid */
          <div className="p-5 sm:p-6 max-w-6xl mx-auto">
            {/* Channel Header */}
            <div className="flex flex-wrap items-center justify-between gap-4 pb-6 border-b border-hairline">
              <div className="flex items-center gap-4">
                <div className="w-16 h-16 rounded-full overflow-hidden bg-card border border-hairline flex items-center justify-center font-display text-xl">
                  {channel.avatar ? (
                    <img src={channel.avatar} alt={channel.title} className="w-full h-full object-cover" />
                  ) : (
                    'MP'
                  )}
                </div>
                <div>
                  <h2 className="text-xl font-bold tracking-tight">{channel.title}</h2>
                  <p className="text-xs text-muted-foreground mt-0.5">
                    {channel.handle}
                    {channel.subscribers ? ` · ${channel.subscribers} subscribers` : ''}
                    {videos.length > 0 ? ` · ${videos.length} videos` : ''}
                  </p>
                </div>
              </div>

              <button
                type="button"
                onClick={() => setSubscribed((s) => !s)}
                className={`rounded-full px-4 py-2 text-xs font-medium transition-colors cursor-pointer ${
                  subscribed
                    ? 'bg-card border border-hairline text-foreground'
                    : 'bg-foreground text-background hover:opacity-90'
                }`}
              >
                {subscribed ? 'Subscribed' : 'Subscribe'}
              </button>
            </div>

            {/* Videos Grid */}
            {loading ? (
              <div className="py-16 text-center text-xs font-mono text-muted-foreground">
                Loading @Merged_PRs videos…
              </div>
            ) : filtered.length === 0 ? (
              <div className="py-16 text-center">
                <p className="text-sm text-muted-foreground">No videos found.</p>
                <a
                  href={channel.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-3 inline-flex items-center gap-1.5 text-xs text-primary hover:underline"
                >
                  Visit {channel.handle} on YouTube
                  <ExternalLink className="w-3 h-3" />
                </a>
              </div>
            ) : (
              <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
                {filtered.map((video) => (
                  <button
                    key={video.id}
                    type="button"
                    onClick={() => setActiveVideo(video)}
                    className="group text-left cursor-pointer"
                  >
                    <div className="relative aspect-video w-full overflow-hidden rounded-xl bg-card border border-hairline">
                      <img
                        src={video.thumbnail}
                        alt={video.title}
                        loading="lazy"
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                      />
                      <div className="absolute inset-0 bg-black/0 group-hover:bg-black/25 transition-colors flex items-center justify-center">
                        <span className="w-10 h-10 rounded-full bg-black/75 text-white flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                          <Play className="w-4 h-4 fill-white ml-0.5" />
                        </span>
                      </div>
                    </div>
                    <h3 className="mt-2.5 text-sm font-medium leading-snug line-clamp-2 group-hover:text-primary transition-colors">
                      {video.title}
                    </h3>
                    <p className="mt-1 text-[11px] text-muted-foreground">
                      {formatDate(video.publishedAt)}
                      {video.views ? ` · ${Number(video.views).toLocaleString()} views` : ''}
                    </p>
                  </button>
                ))}
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  )
}
