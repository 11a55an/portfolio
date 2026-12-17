export type MatchResult = "W" | "D" | "L"

export type Side = {
  name: string
  crestUrl: string | null
  score: string | null
}

export type Match = {
  id: string
  kickoff: string
  competition: string
  venue: string | null
  state: "pre" | "in" | "post"
  clock: string
  home: Side
  away: Side
  result: MatchResult | null
}

export type TeamMatches = {
  live: Match | null
  next: Match | null
  last: Match | null
  form: MatchResult[]
}

type EspnCompetitor = {
  homeAway: "home" | "away"
  winner?: boolean
  score?: { displayValue?: string }
  team: { id: string; shortDisplayName: string; logos?: { href: string }[] }
}

type EspnEvent = {
  id: string
  date: string
  league?: { shortName?: string; name?: string }
  competitions: {
    venue?: { fullName?: string }
    status: { displayClock: string; type: { state: Match["state"] } }
    competitors: EspnCompetitor[]
  }[]
}

const FIVE_MINUTES_IN_SECONDS = 5 * 60
const FORM_LENGTH = 5
const scheduleUrl = (teamId: string) => `https://site.api.espn.com/apis/site/v2/sports/soccer/all/teams/${teamId}/schedule`

async function fetchEvents(url: string): Promise<EspnEvent[]> {
  const response = await fetch(url, { next: { revalidate: FIVE_MINUTES_IN_SECONDS } })
  if (!response.ok) return []
  const schedule: { events?: EspnEvent[] } = await response.json()
  return schedule.events ?? []
}

function toSide(competitor: EspnCompetitor | undefined): Side {
  return {
    name: competitor?.team.shortDisplayName ?? "TBC",
    crestUrl: competitor?.team.logos?.[0]?.href ?? null,
    score: competitor?.score?.displayValue ?? null,
  }
}

function resultFor(teamId: string, competitors: EspnCompetitor[], state: Match["state"]): MatchResult | null {
  if (state !== "post") return null
  const team = competitors.find((competitor) => competitor.team.id === teamId)
  const opponent = competitors.find((competitor) => competitor.team.id !== teamId)
  if (team?.winner) return "W"
  if (opponent?.winner) return "L"
  return "D"
}

function toMatch(teamId: string, event: EspnEvent): Match {
  const [competition] = event.competitions
  const state = competition.status.type.state
  const findSide = (side: EspnCompetitor["homeAway"]) => competition.competitors.find((competitor) => competitor.homeAway === side)

  return {
    id: event.id,
    kickoff: event.date,
    competition: event.league?.shortName ?? event.league?.name ?? "",
    venue: competition.venue?.fullName ?? null,
    state,
    clock: competition.status.displayClock,
    home: toSide(findSide("home")),
    away: toSide(findSide("away")),
    result: resultFor(teamId, competition.competitors, state),
  }
}

export async function getTeamMatches(teamId: string): Promise<TeamMatches | null> {
  try {
    const [results, fixtures] = await Promise.all([
      fetchEvents(scheduleUrl(teamId)),
      fetchEvents(`${scheduleUrl(teamId)}?fixture=true`),
    ])
    const uniqueEvents = new Map([...results, ...fixtures].map((event) => [event.id, event]))
    const matches = [...uniqueEvents.values()]
      .map((event) => toMatch(teamId, event))
      .sort((first, second) => first.kickoff.localeCompare(second.kickoff))
    if (matches.length === 0) return null

    const finished = matches.filter((match) => match.state === "post")
    return {
      live: matches.find((match) => match.state === "in") ?? null,
      next: matches.find((match) => match.state === "pre") ?? null,
      last: finished.at(-1) ?? null,
      form: finished.slice(-FORM_LENGTH).map((match) => match.result as MatchResult),
    }
  } catch {
    return null
  }
}
