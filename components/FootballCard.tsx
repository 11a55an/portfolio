import Image from "next/image"
import { football } from "@/lib/content"
import { getTeamMatches, type Match, type MatchResult, type Side } from "@/lib/football"
import { LocalKickoff } from "./LocalKickoff"

const resultStyles: Record<MatchResult, string> = {
  W: "bg-white text-united",
  D: "bg-white/30 text-white",
  L: "bg-black/35 text-white",
}

const matchLabel = "font-mono text-xs tracking-[1.5px] uppercase"

function Crest({ side, size }: { side: Side; size: number }) {
  if (!side.crestUrl) return null
  return <Image src={side.crestUrl} alt="" width={size} height={size} className="flex-none object-contain" style={{ width: size, height: size }} />
}

function FormGuide({ form }: { form: MatchResult[] }) {
  return (
    <div className="flex items-center gap-1.5" aria-label={`Last ${form.length} results: ${form.join(" ")}`}>
      {form.map((result, index) => (
        <span key={index} className={`flex size-6 items-center justify-center rounded font-mono text-[11px] font-bold ${resultStyles[result]}`}>
          {result}
        </span>
      ))}
    </div>
  )
}

function LastResult({ match }: { match: Match }) {
  return (
    <div className="flex flex-col gap-1.5 text-[15px]">
      <span className="font-mono text-xs opacity-80">
        Last result · {match.competition}
      </span>
      <span className="flex items-center gap-2 font-semibold">
        <Crest side={match.home} size={20} />
        {match.home.name} {match.home.score}–{match.away.score} {match.away.name}
        <Crest side={match.away} size={20} />
      </span>
    </div>
  )
}

function Fixture({ match }: { match: Match }) {
  const isLive = match.state === "in"

  return (
    <div className="mt-auto flex flex-col gap-3 rounded-[14px] bg-white p-[18px] text-foreground">
      <div className={`flex justify-between text-body ${matchLabel}`}>
        <span>{isLive ? "Live now" : "Next match"}</span>
        <span>
          <span className="pulse-dot text-united">●</span> {isLive ? match.clock : <LocalKickoff isoDate={match.kickoff} part="date" />}
        </span>
      </div>
      <div className="flex items-center justify-between gap-3 text-lg font-semibold">
        <span className="flex min-w-0 items-center gap-2">
          <Crest side={match.home} size={28} />
          <span className="truncate">{match.home.name}</span>
        </span>
        <span className="flex-none font-mono text-base">{isLive ? `${match.home.score}–${match.away.score}` : "vs"}</span>
        <span className="flex min-w-0 items-center justify-end gap-2 text-right">
          <span className="truncate">{match.away.name}</span>
          <Crest side={match.away} size={28} />
        </span>
      </div>
      <div className="font-mono text-xs text-body">
        {match.competition}
        {!isLive && (
          <>
            {" · "}
            <LocalKickoff isoDate={match.kickoff} part="time" />
          </>
        )}
        {match.venue && ` · ${match.venue}`}
      </div>
    </div>
  )
}

export async function FootballCard() {
  const matches = await getTeamMatches(football.espnTeamId)
  const featuredFixture = matches?.live ?? matches?.next

  return (
    <div className="lift flex min-w-0 flex-[1_1_340px] flex-col gap-5 rounded-3xl border border-united bg-united p-7 text-white">
      <div className="flex items-center justify-between gap-3">
        <span className="font-display text-[34px] uppercase">Football</span>
        {matches && matches.form.length > 0 && <FormGuide form={matches.form} />}
      </div>
      <div className="font-display text-[64px] leading-[0.9] uppercase">
        {football.club[0]}
        <br />
        {football.club[1]}
      </div>
      {matches?.last && <LastResult match={matches.last} />}
      {featuredFixture ? (
        <Fixture match={featuredFixture} />
      ) : (
        <p className={`mt-auto m-0 ${matchLabel}`}>No fixtures scheduled right now</p>
      )}
    </div>
  )
}
