import { Github, Linkedin, Twitter, Mail } from 'lucide-react'
import Link from "next/link"
import { Button } from "@/components/ui/button"

export function Sidebar() {
  return (
    <aside className="w-full md:w-64 md:sticky md:top-0 md:h-screen bg-card border-r border-border p-8 md:overflow-y-auto">
      <div className="mb-12">
        <div className="text-primary font-mono text-sm mb-2">{'~/portfolio'}</div>
        <h1 className="text-3xl font-bold mb-1">Hassan</h1>
        <p className="text-muted-foreground terminal-header">Software Engineer</p>
      </div>

      <nav className="space-y-6 mb-12">
        <div>
          <a href="#about" className="terminal-accent hover:text-primary/80 transition-colors font-mono text-sm mb-2 block">
            {'> about'}
          </a>
        </div>
        <div>
          <a href="#projects" className="terminal-accent hover:text-primary/80 transition-colors font-mono text-sm mb-2 block">
            {'> projects'}
          </a>
        </div>
        <div>
          <a href="#blog" className="terminal-accent hover:text-primary/80 transition-colors font-mono text-sm mb-2 block">
            {'> blog'}
          </a>
        </div>
      </nav>

      <div className="space-y-3">
        <p className="text-xs terminal-header font-mono">social</p>
        <div className="flex gap-3">
          <Button variant="ghost" size="sm" asChild className="hover:text-primary">
            <Link href="https://github.com/11a55an" target="_blank">
              <Github className="h-4 w-4" />
            </Link>
          </Button>
          <Button variant="ghost" size="sm" asChild className="hover:text-primary">
            <Link href="https://linkedin.com/in/11a55an" target="_blank">
              <Linkedin className="h-4 w-4" />
            </Link>
          </Button>
          <Button variant="ghost" size="sm" asChild className="hover:text-primary">
            <Link href="https://twitter.com/11a55an" target="_blank">
              <Twitter className="h-4 w-4" />
            </Link>
          </Button>
          <Button variant="ghost" size="sm" asChild className="hover:text-primary">
            <Link href="mailto:iamhassantahir@gmail.com">
              <Mail className="h-4 w-4" />
            </Link>
          </Button>
        </div>
      </div>

      <div className="mt-12 pt-8 border-t border-border">
        <p className="text-xs terminal-header font-mono mb-2">@11a55an:~$</p>
        <p className="text-xs text-muted-foreground font-mono">Ready to collaborate</p>
      </div>
    </aside>
  )
}