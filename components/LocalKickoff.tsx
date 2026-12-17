"use client"

import { useEffect, useState } from "react"

const UK_TIME_ZONE = "Europe/London"

function formatKickoff(isoDate: string, timeZone?: string) {
  const kickoff = new Date(isoDate)
  const date = kickoff.toLocaleDateString("en-GB", { weekday: "short", day: "numeric", month: "short", timeZone })
  const time = kickoff.toLocaleTimeString("en-GB", { hour: "2-digit", minute: "2-digit", timeZone })
  return { date, time }
}

export function LocalKickoff({ isoDate, part }: { isoDate: string; part: "date" | "time" }) {
  const [viewerTimeZone, setViewerTimeZone] = useState<string>(UK_TIME_ZONE)

  useEffect(() => {
    setViewerTimeZone(Intl.DateTimeFormat().resolvedOptions().timeZone)
  }, [])

  return <time dateTime={isoDate}>{formatKickoff(isoDate, viewerTimeZone)[part]}</time>
}
