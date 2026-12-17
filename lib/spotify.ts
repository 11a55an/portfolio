export type PlaylistTrack = {
  title: string
  artists: string
  url: string
}

export type Playlist = {
  name: string
  coverUrl: string | null
  url: string
  tracks: PlaylistTrack[]
}

type EmbedTrack = {
  uri: string
  title: string
  subtitle: string
  isPlayable: boolean
}

const ONE_HOUR_IN_SECONDS = 60 * 60
const revalidateHourly = { next: { revalidate: ONE_HOUR_IN_SECONDS } }

function playlistUrl(playlistId: string) {
  return `https://open.spotify.com/playlist/${playlistId}`
}

function trackUrl(trackUri: string) {
  return `https://open.spotify.com/track/${trackUri.split(":").pop()}`
}

async function fetchPlaylistSummary(playlistId: string) {
  const response = await fetch(
    `https://open.spotify.com/oembed?url=${encodeURIComponent(playlistUrl(playlistId))}`,
    revalidateHourly,
  )
  if (!response.ok) return null

  const summary: { title: string; thumbnail_url?: string } = await response.json()
  return { name: summary.title, coverUrl: summary.thumbnail_url ?? null }
}

async function fetchPlaylistTracks(playlistId: string): Promise<PlaylistTrack[]> {
  try {
    const response = await fetch(`https://open.spotify.com/embed/playlist/${playlistId}`, revalidateHourly)
    if (!response.ok) return []

    const page = await response.text()
    const pageData = page.match(/<script id="__NEXT_DATA__" type="application\/json">([\s\S]*?)<\/script>/)?.[1]
    if (!pageData) return []

    const embedTracks: EmbedTrack[] = JSON.parse(pageData).props?.pageProps?.state?.data?.entity?.trackList ?? []
    return embedTracks
      .filter((track) => track.isPlayable)
      .map((track) => ({ title: track.title, artists: track.subtitle.replace(/ /g, " "), url: trackUrl(track.uri) }))
  } catch {
    return []
  }
}

function pickAtRandom<T>(items: T[], count: number) {
  const shuffled = [...items]
  for (let index = shuffled.length - 1; index > 0; index--) {
    const swapIndex = Math.floor(Math.random() * (index + 1))
    ;[shuffled[index], shuffled[swapIndex]] = [shuffled[swapIndex], shuffled[index]]
  }
  return shuffled.slice(0, count)
}

export async function getShuffledPlaylist(playlistId: string, trackCount = 4): Promise<Playlist | null> {
  try {
    const [summary, tracks] = await Promise.all([fetchPlaylistSummary(playlistId), fetchPlaylistTracks(playlistId)])
    if (!summary) return null

    return { ...summary, url: playlistUrl(playlistId), tracks: pickAtRandom(tracks, trackCount) }
  } catch {
    return null
  }
}
