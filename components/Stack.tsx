import { stackGroups, stackIntro } from "@/lib/content"
import { SectionHeading } from "./SectionHeading"

export function Stack() {
  return (
    <section id="stack" className="mx-auto flex max-w-[1320px] flex-wrap gap-12 px-8 pt-36">
      <div className="flex flex-[1_1_360px] flex-col gap-5">
        <SectionHeading index="02" label="stack">
          Tools of
          <br />
          the trade
        </SectionHeading>
        <p className="m-0 max-w-[400px] text-[17px] leading-[1.55] text-body">{stackIntro}</p>
      </div>
      <div className="flex flex-[1.4_1_560px] flex-wrap gap-4">
        {stackGroups.map((group) => (
          <div key={group.title} className="lift flex flex-[1_1_220px] flex-col gap-[18px] rounded-[20px] border border-border p-7">
            <div className="font-mono text-[13px] tracking-[2px] text-subtle uppercase">{group.title}</div>
            <div className="flex flex-wrap gap-2 font-mono text-sm">
              {group.items.map((item) => (
                <span key={item} className="chip rounded-full bg-chip px-3.5 py-[9px]">
                  {item}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}
