import { Sidebar } from "../components/Sidebar"
import { About } from "../components/About"
import { Projects } from "../components/Projects"
import { Blog } from "../components/Blog"
import { Footer } from "../components/Footer"

export default function PortfolioPage() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <div className="flex flex-col md:flex-row">
        <Sidebar />
        <main className="flex-1 p-8 md:p-12 lg:p-16 max-w-4xl">
          <About />
          <Projects />
          <Blog />
          <Footer />
        </main>
      </div>
    </div>
  )
}
