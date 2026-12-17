import { links, profile } from "@/lib/content"

const socials = [
  { label: "GitHub", href: links.github },
  { label: "LinkedIn", href: links.linkedin },
  { label: "X", href: links.x },
  { label: "Letterboxd", href: links.letterboxd },
  { label: "Spotify", href: links.spotify },
]

export function Contact() {
  return (
    <section id="contact" className="mx-auto flex max-w-[1320px] flex-col gap-8 px-8 pt-40 pb-[72px]">
      <div className="eyebrow">(05) contact</div>
      <h2 className="display-heading text-[clamp(64px,10vw,150px)] leading-[0.9]">
        Let&apos;s build
        <br />
        something<span className="text-ink">.</span>
      </h2>
      <div className="flex flex-wrap items-center justify-between gap-6">
        <a href={`mailto:${profile.email}`} className="underline-grow py-1.5 text-[clamp(20px,3vw,32px)] font-medium tracking-[-0.5px] break-all">
          {profile.email}
        </a>
        <div className="flex flex-wrap gap-2.5 font-mono text-sm">
          {socials.map(({ label, href }) => (
            <a
              key={label}
              href={href}
              target="_blank"
              rel="noreferrer"
              className="lift inline-flex min-h-11 items-center rounded-full border border-line-strong px-[18px]"
            >
              {label}
            </a>
          ))}
        </div>
      </div>
    </section>
  )
}
