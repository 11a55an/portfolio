"use client"

import { useState } from "react"
import { links, profile } from "@/lib/content"

const rotatingWords = ["ships.", "scales.", "works.", "ships."]
const pillButton = "inline-flex min-h-[54px] items-center rounded-full px-[26px] text-base font-medium"
const outlinedPill = `${pillButton} border border-border bg-card`
const floatingCard = "absolute rounded-xl border border-line bg-card shadow-[0_16px_30px_-16px_rgba(17,16,20,.3)]"

function HandleDecoder() {
  const [decoded, setDecoded] = useState(false)

  return (
    <button
      type="button"
      onClick={() => setDecoded(!decoded)}
      aria-label="Decode my handle"
      className="cursor-pointer rounded-lg border border-dashed border-ink bg-card px-2.5 py-0.5 font-mono text-[19px] text-ink"
    >
      {decoded ? profile.decodedHandle : profile.handle}
    </button>
  )
}

function CodeWindow() {
  const keyword = "text-syntax-keyword"
  const string = "text-syntax-string"

  return (
    <div className="float relative overflow-hidden rounded-[18px] bg-editor font-mono text-[15px] text-editor-text shadow-[0_30px_60px_-20px_rgba(17,16,20,.35)]">
      <div className="flex items-center gap-2 bg-editor-bar px-4 py-3">
        <span className="size-[11px] rounded-full bg-[#ff5f57]" />
        <span className="size-[11px] rounded-full bg-[#febc2e]" />
        <span className="size-[11px] rounded-full bg-[#28c840]" />
        <span className="ml-3 rounded-md bg-editor px-3 py-1 text-xs">hassan.ts</span>
        <span className="text-xs text-editor-tab">README.md</span>
      </div>
      <div className="flex gap-[18px] px-5 pt-[22px] pb-6 leading-[1.75]">
        <div aria-hidden="true" className="text-right text-editor-gutter">
          {Array.from({ length: 9 }, (_, index) => (
            <div key={index}>{index + 1}</div>
          ))}
        </div>
        <pre className="m-0 min-w-0 overflow-hidden font-mono">
          <span className={keyword}>const</span> <span className="text-syntax-name">hassan</span> = {"{\n"}
          {"  handle: "}<span className={string}>&apos;{profile.handle}&apos;</span>{",\n"}
          {"  role: "}<span className={string}>&apos;{profile.role}&apos;</span>{",\n"}
          {"  stack: ["}<span className={string}>&apos;Python&apos;</span>, <span className={string}>&apos;Playwright&apos;</span>{"],\n"}
          {"  offTheClock: ["}<span className={string}>&apos;films&apos;</span>, <span className={string}>&apos;playlists&apos;</span>, <span className={string}>&apos;Man United&apos;</span>{"],\n"}
          {"  fuel: "}<span className={string}>&apos;chai&apos;</span>{",\n"}
          {"};\n\n"}
          <span className={keyword}>export default</span> hassan;<span className="blink text-highlight">▍</span>
        </pre>
      </div>
    </div>
  )
}

export function Hero() {
  return (
    <header id="top" className="mx-auto flex max-w-[1320px] flex-wrap items-center gap-14 px-8 pt-14 pb-24">
      <div className="flex min-w-0 flex-[1.25_1_560px] flex-col gap-[30px]">
        <div className="rise-in inline-flex items-center gap-2.5 self-start rounded-full border border-line bg-card py-2 pr-4 pl-3 font-mono text-[13px] text-body">
          <span className="pulse-dot size-2 rounded-full bg-online" />
          {profile.availability}
        </div>

        <h1 className="rise-in display-heading text-[clamp(72px,8.6vw,132px)] tracking-[-0.5px]">
          I build
          <br />
          software
          <br />
          that{" "}
          <span className="-ml-[0.04em] inline-block h-[0.98em] overflow-hidden rounded-[0.08em] bg-highlight px-[0.12em] align-top">
            <span className="word-rotate flex flex-col">
              {rotatingWords.map((word, index) => (
                <span key={index} className="h-[0.98em]">
                  {word}
                </span>
              ))}
            </span>
          </span>
        </h1>

        <p className="rise-in m-0 max-w-[600px] text-[21px] leading-normal text-body">
          I&apos;m <b className="text-foreground">{profile.name}</b>, a {profile.role} building backend systems and
          automation that scale quietly, run reliably, and reduce manual work to zero. Online I go by <HandleDecoder />{" "}
          <span className="font-mono text-sm text-subtle">← tap to decode</span>
        </p>

        <div className="rise-in flex flex-wrap gap-3">
          <a href="#work" className={`${pillButton} bg-primary px-7 font-semibold text-primary-foreground`}>
            View my work →
          </a>
          <a href={links.github} target="_blank" rel="noreferrer" className={outlinedPill}>
            GitHub ↗
          </a>
          <a href={links.linkedin} target="_blank" rel="noreferrer" className={outlinedPill}>
            LinkedIn ↗
          </a>
        </div>
      </div>

      <div className="relative min-w-0 flex-[1_1_440px] pt-9 pb-11">
        <div aria-hidden="true" className="absolute top-0 right-[8%] h-[86%] w-[70%] rotate-[4deg] rounded-[32px] bg-highlight" />
        <CodeWindow />
        <div className={`${floatingCard} float-offset bottom-1.5 -left-6 flex items-center gap-2.5 rounded-[14px] px-4 py-3 font-mono text-[13px]`}>
          <span className="inline-flex size-[22px] items-center justify-center rounded-full bg-primary text-[13px] text-primary-foreground">✓</span>
          build passing · deployed
        </div>
        <div className={`${floatingCard} float top-1 -right-3 flex flex-col gap-0.5 px-3.5 py-2.5 text-[13px]`}>
          <span className="font-mono text-[11px] text-subtle">status</span>
          <span className="font-semibold">{profile.status}</span>
        </div>
      </div>
    </header>
  )
}
