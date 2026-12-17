import Image from "next/image"
import { football, letterboxdUsername, links, spotifyPlaylistId } from "@/lib/content"
import { getRecentlyWatched, type DiaryEntry } from "@/lib/letterboxd"
import { getShuffledPlaylist } from "@/lib/spotify"
import { SectionHeading } from "./SectionHeading"

const posterColors = ["bg-poster-sand", "bg-highlight", "bg-poster-blue", "bg-poster-pink", "bg-poster-yellow"]
const playlistColors = ["bg-poster-blue", "bg-highlight", "bg-poster-pink", "bg-poster-yellow"]
const cardTitle = "font-display text-[34px] uppercase"
const caption = "font-mono text-xs text-subtle"
const footerLink = "underline-grow self-start py-1.5 font-mono text-[13px] text-ink"

function Poster({ film, fallbackColor }: { film: DiaryEntry; fallbackColor: string }) {
  return (
    <a
      href={film.filmUrl}
      target="_blank"
      rel="noreferrer"
      title={`${film.title} (${film.year})`}
      className={`relative box-border flex h-[165px] w-[110px] flex-none flex-col justify-between overflow-hidden rounded-md p-2.5 text-[#0b0b0f] ${fallbackColor}`}
    >
      {film.posterUrl && (
        <>
          <Image src={film.posterUrl} alt={`${film.title} poster`} fill sizes="110px" className="object-cover" />
          <span className="absolute inset-0 bg-linear-to-b from-black/70 via-transparent to-transparent" />
        </>
      )}
      <span className={`relative font-mono text-[11px] ${film.posterUrl ? "text-white" : ""}`}>
        {film.rating}
        {film.liked && <span className="ml-1 text-[#ff8000]">♥</span>}
      </span>
      {!film.posterUrl && <span className="relative font-display text-lg leading-none uppercase">{film.title}</span>}
    </a>
  )
}

async function FilmsCard() {
  const recentlyWatched = await getRecentlyWatched(letterboxdUsername)
  const [latest] = recentlyWatched
  const reel = [...recentlyWatched, ...recentlyWatched]

  return (
    <div className="lift flex min-w-0 flex-[1_1_340px] flex-col gap-[22px] overflow-hidden rounded-3xl border border-line bg-card py-7">
      <div className="flex items-center justify-between px-7">
        <span className={cardTitle}>Films</span>
        <span className={caption}>recently watched</span>
      </div>
      {latest ? (
        <>
          <div className="reel overflow-hidden">
            <div className="marquee marquee-slow flex w-max gap-3 pl-7">
              {reel.map((film, index) => (
                <Poster key={index} film={film} fallbackColor={posterColors[index % posterColors.length]} />
              ))}
            </div>
          </div>
          <div className="flex flex-col gap-1.5 px-7 text-[15px]">
            <span className="text-subtle">Last watched · {latest.watchedOn}</span>
            <span className="font-semibold">
              {latest.title} <span className="font-normal text-subtle">({latest.year})</span> {latest.rating}
            </span>
          </div>
        </>
      ) : (
        <p className="m-0 px-7 text-[15px] text-subtle">The diary is on a break. Catch up on Letterboxd.</p>
      )}
      <a href={links.letterboxd} target="_blank" rel="noreferrer" className={`${footerLink} mx-7`}>
        letterboxd.com/{letterboxdUsername} ↗
      </a>
    </div>
  )
}

async function MusicCard() {
  const equalizerDelays = ["0s", "-.3s", "-.6s", "-.15s"]
  const playlist = await getShuffledPlaylist(spotifyPlaylistId)

  return (
    <div className="lift flex min-w-0 flex-[1_1_340px] flex-col gap-5 rounded-3xl border border-line bg-card p-7">
      <div className="flex items-center justify-between">
        <span className={cardTitle}>Music</span>
        <div className="equalizer flex h-5 items-end gap-[3px]" aria-hidden="true">
          {equalizerDelays.map((delay) => (
            <span key={delay} className="h-5 w-1 bg-primary" style={{ animationDelay: delay }} />
          ))}
        </div>
      </div>
      <a href={links.spotify} target="_blank" rel="noreferrer" className="flex items-center gap-4">
        {playlist?.coverUrl ? (
          <Image src={playlist.coverUrl} alt={`${playlist.name} cover`} width={72} height={72} className="size-[72px] flex-none rounded-md object-cover" />
        ) : (
          <span className="size-[72px] flex-none rounded-md bg-highlight" />
        )}
        <span className="flex min-w-0 flex-col gap-1">
          <span className="font-display text-[28px] leading-none uppercase">{playlist?.name ?? "My playlist"}</span>
          <span className={caption}>everything I like, in one playlist</span>
        </span>
      </a>
      {playlist && playlist.tracks.length > 0 && (
        <div className="flex flex-col gap-1">
          <div className={`${caption} px-2 pb-1`}>on shuffle right now</div>
          {playlist.tracks.map((track, index) => (
            <a
              key={track.url}
              href={track.url}
              target="_blank"
              rel="noreferrer"
              className="hover-row flex items-center gap-3.5 rounded-[10px] px-2 py-2"
            >
              {track.coverUrl ? (
                <Image src={track.coverUrl} alt={`${track.title} cover`} width={40} height={40} className="size-10 flex-none rounded object-cover" />
              ) : (
                <span
                  className={`box-border flex size-10 flex-none items-end rounded p-[5px] font-display text-sm text-[#0b0b0f] ${playlistColors[index % playlistColors.length]}`}
                >
                  {String(index + 1).padStart(2, "0")}
                </span>
              )}
              <span className="flex min-w-0 flex-1 flex-col gap-0.5">
                <span className="truncate text-[15px] font-semibold">{track.title}</span>
                <span className="truncate font-mono text-xs opacity-70">{track.artists}</span>
              </span>
              <span className="hover-arrow" aria-hidden="true">
                →
              </span>
            </a>
          ))}
        </div>
      )}
      <a href={links.spotify} target="_blank" rel="noreferrer" className={`${footerLink} mt-auto`}>
        play it on Spotify ↗
      </a>
    </div>
  )
}

function FootballCard() {
  const { nextMatch } = football

  return (
    <div className="lift flex min-w-0 flex-[1_1_340px] flex-col gap-5 rounded-3xl border border-united bg-united p-7 text-white">
      <div className="flex items-center justify-between">
        <span className={cardTitle}>Football</span>
        <span className="font-mono text-xs">red since {football.supporterSince}</span>
      </div>
      <div className="font-display text-[64px] leading-[0.9] uppercase">
        {football.club[0]}
        <br />
        {football.club[1]}
      </div>
      <div className="mt-auto flex flex-col gap-2.5 rounded-[14px] bg-white p-[18px] text-foreground">
        <div className="flex justify-between font-mono text-xs tracking-[1.5px] text-body uppercase">
          <span>Next match</span>
          <span>
            <span className="pulse-dot text-united">●</span> {nextMatch.date}
          </span>
        </div>
        <div className="text-xl font-semibold">Man United vs {nextMatch.opponent}</div>
        <div className="font-mono text-xs text-body">
          {nextMatch.competition} · {nextMatch.kickOff}
        </div>
      </div>
    </div>
  )
}

export function OffTheClock() {
  return (
    <section id="off-the-clock" className="mx-auto flex max-w-[1320px] flex-col gap-10 px-8 pt-36">
      <div className="flex flex-wrap items-end justify-between gap-5">
        <SectionHeading index="04" label="off the clock" className="text-[clamp(48px,6vw,72px)]">
          When I&apos;m not coding
        </SectionHeading>
        <p className="m-0 max-w-[360px] text-[17px] leading-[1.55] text-body">
          Films, playlists and ninety minutes of Manchester United stress every weekend.
        </p>
      </div>
      <div className="flex flex-wrap gap-5">
        <FilmsCard />
        <MusicCard />
        <FootballCard />
      </div>
    </section>
  )
}
