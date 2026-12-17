const sections = [
  { id: "work", label: "work" },
  { id: "stack", label: "stack" },
  { id: "experience", label: "experience" },
  { id: "off-the-clock", label: "off the clock" },
]

export function Nav() {
  return (
    <nav className="mx-auto flex max-w-[1320px] flex-wrap items-center justify-between gap-3 px-8 py-[22px] font-mono text-sm">
      <a href="#top" className="py-2.5 text-lg font-bold">
        11a55an<span className="text-ink">.dev</span>
      </a>
      <div className="flex flex-wrap gap-1">
        {sections.map(({ id, label }) => (
          <a key={id} href={`#${id}`} className="underline-grow px-2.5 py-3 text-body">
            {label}
          </a>
        ))}
        <a href="#contact" className="ml-2 rounded-full bg-primary px-[18px] py-3 font-bold text-primary-foreground">
          hire me
        </a>
      </div>
    </nav>
  )
}
