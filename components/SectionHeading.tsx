import type React from "react"

type SectionHeadingProps = {
  index: string
  label: string
  className?: string
  children: React.ReactNode
}

export function SectionHeading({ index, label, className = "text-[clamp(56px,8vw,96px)]", children }: SectionHeadingProps) {
  return (
    <div className="flex flex-col gap-5">
      <div className="eyebrow">
        ({index}) {label}
      </div>
      <h2 className={`display-heading ${className}`}>{children}</h2>
    </div>
  )
}
