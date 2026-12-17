import { profile } from "@/lib/content"

export function Footer() {
  return (
    <footer className="border-t border-border">
      <div className="mx-auto flex max-w-[1320px] flex-wrap justify-between gap-3 px-8 py-[26px] font-mono text-[13px] text-subtle">
        <span>
          © {new Date().getFullYear()} {profile.name}
        </span>
        <span>11 = H · 55 = SS · built with code &amp; chai</span>
      </div>
    </footer>
  )
}
