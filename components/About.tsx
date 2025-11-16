export function About() {
  return (
    <section id="about" className="mb-8">
      <h2 className="text-2xl font-bold mb-8 flex items-center gap-3">
        <span className="terminal-accent font-mono">{'$'}</span> about
      </h2>
      
      <div className="space-y-6 text-muted-foreground leading-relaxed font-mono text-sm">
        <p>
          I design systems that scale quietly, automate reliably, and reduce manual work to zero.
        </p>

        <div className="mt-8">
          <p className="text-foreground font-semibold mb-4">{'> skills'}</p>
          <div className="space-y-3">
            <div>
              <p className="text-primary mb-2">• Backend Engineering:</p>
              <p className="pl-4 text-muted-foreground">REST APIs, scalable services, reliable databases, and server-side code that doesn't crash (usually).</p>
            </div>
            <div>
              <p className="text-primary mb-2">• Automation Engineering:</p>
              <p className="pl-4 text-muted-foreground">Playwright & Scrapy bots, workflow orchestration, data pipelines, and making computers do the boring stuff so I don't have to..</p>
            </div>
            <div>
              <p className="text-primary mb-2">• Cloud & Infrastructure:</p>
              <p className="pl-4 text-muted-foreground">AWS, Firebase, Google Cloud, Apify, self-hosted stacks, and all the stuff that makes backend systems actually run in the wild.</p>
            </div>
          </div>
        </div>

        <div className="mt-8">
          <p className="text-foreground font-semibold mb-4">{'> interests'}</p>
          <div className="space-y-2 text-muted-foreground">
            <p>• Music - always in the background while coding</p>
            <p>• Football & cricket - playing, watching, and arguing about both</p>
            <p>• Movies - Letterboxd lurker</p>
          </div>
        </div>
        
        <div className="mt-8">
          <p className="text-primary font-semibold mb-4">{'> status'}</p>
          <div className="space-y-2 text-muted-foreground">
            <p className="text-foreground mt-2">Automating. Optimizing. Shipping.</p>
          </div>
        </div>
      </div>
    </section>
  )
}