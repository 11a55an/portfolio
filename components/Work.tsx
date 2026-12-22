import Image from "next/image"
import { featuredProject, links, projects } from "@/lib/content"
import { SectionHeading } from "./SectionHeading"

function FeaturedProject() {
  return (
    <article className="lift flex flex-wrap overflow-hidden rounded-3xl border border-line bg-card">
      <div className="box-border flex flex-[1_1_420px] flex-col gap-5 p-10">
        <div className="flex gap-2.5 font-mono text-xs tracking-[1.5px] uppercase">
          <span className="rounded-md bg-primary px-2.5 py-1.5 text-primary-foreground">Featured</span>
        </div>
        <h3 className="m-0 text-[44px] leading-[1.05] font-semibold tracking-[-1px]">{featuredProject.name}</h3>
        <p className="m-0 text-lg leading-[1.55] text-body">{featuredProject.description}</p>
        <div className="flex flex-wrap gap-2 font-mono text-[13px]">
          {featuredProject.stack.map((tech) => (
            <span key={tech} className="rounded-full bg-chip px-3 py-[7px]">
              {tech}
            </span>
          ))}
        </div>
        <div className="mt-auto flex gap-5 pt-3 font-mono text-sm">
          {featuredProject.links.map(({ label, url }) => (
            <a key={label} href={url} target="_blank" rel="noreferrer" className="underline-grow py-2 text-ink">
              {label} ↗
            </a>
          ))}
        </div>
      </div>
      <div className="relative min-h-[380px] flex-[1.3_1_480px] bg-editor">
        <Image
          src={featuredProject.image.src}
          alt={featuredProject.image.alt}
          fill
          sizes="(min-width: 1024px) 720px, 100vw"
          className="object-cover"
          priority
        />
      </div>
    </article>
  )
}

export function Work() {
  return (
    <section id="work" className="mx-auto flex max-w-[1320px] flex-col gap-10 px-8 pt-32">
      <div className="flex flex-wrap items-end justify-between gap-5">
        <SectionHeading index="01" label="work">
          Selected projects
        </SectionHeading>
        <a href={links.github} target="_blank" rel="noreferrer" className="underline-grow py-2.5 font-mono text-sm text-body">
          all repos on github.com/11a55an ↗
        </a>
      </div>

      <FeaturedProject />

      <div className="flex flex-col">
        {projects.map((project, index) => {
          const details = (
            <>
              <span className="w-8 font-mono text-sm opacity-70">{String(index + 2).padStart(2, "0")}</span>
              <span className="flex min-w-0 flex-[1_1_300px] flex-col gap-1.5">
                <span className="text-[28px] font-semibold tracking-[-0.5px] break-words">{project.name}</span>
                <span className="text-[15px] opacity-75">{project.description}</span>
              </span>
              <span className="font-mono text-[13px] opacity-75">{project.stack.join(" · ")}</span>
            </>
          )
          const rowLayout = "flex flex-wrap items-center gap-x-7 gap-y-3 border-t border-border px-2 py-[30px]"

          return project.url ? (
            <a key={project.name} href={project.url} target="_blank" rel="noreferrer" className={`hover-row ${rowLayout}`}>
              {details}
              <span className="hover-arrow text-[30px]" aria-hidden="true">
                →
              </span>
            </a>
          ) : (
            <div key={project.name} className={rowLayout}>
              {details}
            </div>
          )
        })}
      </div>
    </section>
  )
}
