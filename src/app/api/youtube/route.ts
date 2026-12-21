import { NextResponse } from 'next/server'

const HANDLE = '@Merged_PRs'

export interface YouTubeVideo {
  id: string
  title: string
  publishedAt: string
  thumbnail: string
  description: string
  views?: string
}

export interface YouTubeChannel {
  title: string
  handle: string
  url: string
  avatar?: string
  subscribers?: string
  videoCount?: string
}

async function fetchFromYouTubeAPI(apiKey: string) {
  const chRes = await fetch(
    `https://www.googleapis.com/youtube/v3/channels?part=snippet,statistics,contentDetails&forHandle=${encodeURIComponent(HANDLE)}&key=${apiKey}`,
    { next: { revalidate: 300 } }
  )
  const chData = await chRes.json()
  const item = chData?.items?.[0]
  if (!item) return null

  const uploadsId = item.contentDetails?.relatedPlaylists?.uploads
  const channel: YouTubeChannel = {
    title: item.snippet?.title || 'Merged PRs',
    handle: HANDLE,
    url: `https://www.youtube.com/${HANDLE}`,
    avatar: item.snippet?.thumbnails?.medium?.url,
    subscribers: item.statistics?.subscriberCount,
    videoCount: item.statistics?.videoCount,
  }

  let videos: YouTubeVideo[] = []
  if (uploadsId) {
    const plRes = await fetch(
      `https://www.googleapis.com/youtube/v3/playlistItems?part=snippet&maxResults=24&playlistId=${uploadsId}&key=${apiKey}`,
      { next: { revalidate: 300 } }
    )
    const plData = await plRes.json()
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    videos = (plData?.items || []).map((v: any) => ({
      id: v.snippet?.resourceId?.videoId,
      title: v.snippet?.title || 'Untitled',
      publishedAt: v.snippet?.publishedAt || '',
      thumbnail:
        v.snippet?.thumbnails?.high?.url ||
        v.snippet?.thumbnails?.medium?.url ||
        `https://i.ytimg.com/vi/${v.snippet?.resourceId?.videoId}/hqdefault.jpg`,
      description: v.snippet?.description || '',
    }))
  }

  return { channel, videos }
}

async function fetchFromPublicFeed() {
  const pageRes = await fetch(`https://www.youtube.com/${HANDLE}`, {
    headers: {
      'User-Agent':
        'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/124.0.0.0 Safari/537.36',
      'Accept-Language': 'en-US,en;q=0.9',
    },
    next: { revalidate: 600 },
  })
  const html = await pageRes.text()
  const idMatch =
    html.match(/channel_id=(UC[a-zA-Z0-9_-]{22})/) ||
    html.match(/"(?:externalId|channelId|browseId)":"(UC[a-zA-Z0-9_-]{22})"/)
  const channelId = idMatch?.[1]
  const avatarMatch = html.match(/<meta property="og:image" content="([^"]+)"/)
  const titleMatch = html.match(/<meta property="og:title" content="([^"]+)"/)

  const channel: YouTubeChannel = {
    title: titleMatch?.[1] || 'Merged PRs',
    handle: HANDLE,
    url: `https://www.youtube.com/${HANDLE}`,
    avatar: avatarMatch?.[1],
  }

  if (!channelId) {
    return { channel, videos: [] as YouTubeVideo[] }
  }

  const rssRes = await fetch(
    `https://www.youtube.com/feeds/videos.xml?channel_id=${channelId}`,
    { next: { revalidate: 300 } }
  )
  const xml = await rssRes.text()
  const entries = Array.from(xml.matchAll(/<entry>([\s\S]*?)<\/entry>/g))

  const videos: YouTubeVideo[] = entries.map((m) => {
    const block = m[1]
    const id = block.match(/<yt:videoId>(.*?)<\/yt:videoId>/)?.[1] || ''
    const title = block.match(/<title>([\s\S]*?)<\/title>/)?.[1] || 'Untitled'
    const publishedAt = block.match(/<published>(.*?)<\/published>/)?.[1] || ''
    const description =
      block.match(/<media:description>([\s\S]*?)<\/media:description>/)?.[1] || ''
    const views = block.match(/views="(\d+)"/)?.[1]

    return {
      id,
      title: title.replace(/&amp;/g, '&').replace(/&quot;/g, '"').replace(/&#39;/g, "'"),
      publishedAt,
      thumbnail: `https://i.ytimg.com/vi/${id}/hqdefault.jpg`,
      description,
      views,
    }
  })

  return { channel, videos }
}

export async function GET() {
  try {
    const apiKey = process.env.YOUTUBE_API_KEY
    if (apiKey) {
      const apiResult = await fetchFromYouTubeAPI(apiKey)
      if (apiResult) return NextResponse.json(apiResult)
    }

    const rssResult = await fetchFromPublicFeed()
    return NextResponse.json(rssResult)
  } catch (error) {
    console.error('YouTube fetch error:', error)
    return NextResponse.json(
      {
        channel: {
          title: 'Merged PRs',
          handle: HANDLE,
          url: `https://www.youtube.com/${HANDLE}`,
        },
        videos: [],
      },
      { status: 200 }
    )
  }
}
