import { tickerWords } from "@/lib/content"

const loopedWords = [...tickerWords, ...tickerWords]

export function Ticker() {
  return (
    <div aria-hidden="true" className="-mx-5 mt-2 -rotate-[1.5deg] overflow-hidden bg-primary py-3.5 text-primary-foreground">
      <div className="marquee flex w-max whitespace-nowrap font-display text-[44px] uppercase">
        {loopedWords.map((word, index) => (
          <span key={index}>
            <span className="px-[22px]">{word}</span>
            <span className="opacity-50">/</span>
          </span>
        ))}
      </div>
    </div>
  )
}
