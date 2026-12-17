export type DiaryEntry = {
  title: string
  year: string
  rating: string
  liked: boolean
  posterUrl: string | null
  filmUrl: string
  watchedOn: string
}

const ONE_HOUR_IN_SECONDS = 60 * 60
const FULL_STAR = "★"
const HALF_STAR = "½"

const htmlEntities: Record<string, string> = {
  "&amp;": "&",
  "&lt;": "<",
  "&gt;": ">",
  "&quot;": '"',
  "&#039;": "'",
  "&apos;": "'",
}

function decodeEntities(text: string) {
  return text.replace(/&(amp|lt|gt|quot|#039|apos);/g, (entity) => htmlEntities[entity])
}

function readTag(itemXml: string, tag: string) {
  const match = itemXml.match(new RegExp(`<${tag}>([\\s\\S]*?)</${tag}>`))
  return match ? decodeEntities(match[1].trim()) : ""
}

function toStars(memberRating: string) {
  const rating = Number(memberRating)
  if (!rating) return ""
  return FULL_STAR.repeat(Math.floor(rating)) + (rating % 1 ? HALF_STAR : "")
}

function formatWatchedDate(isoDate: string) {
  return new Date(`${isoDate}T00:00:00Z`).toLocaleDateString("en-GB", {
    day: "numeric",
    month: "short",
    year: "numeric",
    timeZone: "UTC",
  })
}

function toDiaryEntry(itemXml: string): DiaryEntry | null {
  const title = readTag(itemXml, "letterboxd:filmTitle")
  if (!title) return null

  return {
    title,
    year: readTag(itemXml, "letterboxd:filmYear"),
    rating: toStars(readTag(itemXml, "letterboxd:memberRating")),
    liked: readTag(itemXml, "letterboxd:memberLike") === "Yes",
    posterUrl: itemXml.match(/<img src="([^"]+)"/)?.[1] ?? null,
    filmUrl: readTag(itemXml, "link"),
    watchedOn: formatWatchedDate(readTag(itemXml, "letterboxd:watchedDate")),
  }
}

export async function getRecentlyWatched(username: string, limit = 10): Promise<DiaryEntry[]> {
  try {
    const response = await fetch(`https://letterboxd.com/${username}/rss/`, {
      next: { revalidate: ONE_HOUR_IN_SECONDS },
    })
    if (!response.ok) return []

    const feed = await response.text()
    const items = feed.match(/<item>[\s\S]*?<\/item>/g) ?? []

    return items
      .map(toDiaryEntry)
      .filter((entry): entry is DiaryEntry => entry !== null)
      .slice(0, limit)
  } catch {
    return []
  }
}
