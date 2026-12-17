import { jobs } from "@/lib/content"
import { SectionHeading } from "./SectionHeading"

export function Experience() {
  return (
    <section id="experience" className="mx-auto flex max-w-[1320px] flex-col gap-10 px-8 pt-36">
      <SectionHeading index="03" label="experience">
        Where I&apos;ve worked
      </SectionHeading>
      <div className="flex flex-col">
        {jobs.map((job, index) => (
          <div key={index} className="flex flex-wrap gap-x-10 gap-y-3 border-t border-border py-[30px]">
            <div className="flex-[0_0_200px] pt-1.5 font-mono text-sm text-subtle">{job.when}</div>
            <div className="flex flex-[1_1_300px] flex-col gap-1.5">
              <span className="text-[26px] font-semibold tracking-[-0.5px]">{job.role}</span>
              <span className="text-base text-ink">@ {job.company}</span>
            </div>
            <p className="m-0 flex-[1.3_1_360px] text-base leading-[1.6] text-body">{job.summary}</p>
          </div>
        ))}
      </div>
    </section>
  )
}
