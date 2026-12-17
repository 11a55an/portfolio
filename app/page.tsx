import { Nav } from "../components/Nav"
import { Hero } from "../components/Hero"
import { Ticker } from "../components/Ticker"
import { Work } from "../components/Work"
import { Stack } from "../components/Stack"
import { Experience } from "../components/Experience"
import { OffTheClock } from "../components/OffTheClock"
import { Contact } from "../components/Contact"
import { Footer } from "../components/Footer"

export default function PortfolioPage() {
  return (
    <div className="min-h-screen overflow-hidden bg-background text-foreground">
      <Nav />
      <Hero />
      <Ticker />
      <Work />
      <Stack />
      <Experience />
      <OffTheClock />
      <Contact />
      <Footer />
    </div>
  )
}
