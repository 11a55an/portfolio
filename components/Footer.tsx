import { Mail } from 'lucide-react'
import { Button } from "@/components/ui/button"

export function Footer() {
  return (
    <section className="section-divider py-0">
      <div className="text-center py-12">
        <p className="text-muted-foreground terminal-header font-mono mb-4">interested in working together?</p>
        <Button size="lg" className="gap-2 bg-primary text-primary-foreground hover:bg-primary/90">
          <Mail className="h-4 w-4" />
          Get In Touch
        </Button>
      </div>
    </section>
  )
}