import { Badge } from "@/components/ui/badge"

export function Projects() {
  const projects = [
    {
      title: "resume-matcher",
      description: "Score resume based on a given Job Description.",
      tech: ["Python"],
      links: {
        github: "https://github.com/11a55an/ecommerce",
        demo: "#"
      }
    },
  ]

  return (
    <section id="projects" className="section-divider">
      <h2 className="text-2xl font-bold mb-8 flex items-center gap-3">
        <span className="terminal-accent font-mono">{'$'}</span> projects
      </h2>

      <div className="space-y-8">
        {projects.map((project, index) => (
          <div key={index} className="border border-border rounded-sm p-6 hover:bg-card/50 transition-colors">
            <div className="mb-3">
              <h3 className="text-lg font-mono text-primary mb-2">{project.title}</h3>
              <p className="text-muted-foreground leading-relaxed">{project.description}</p>
            </div>
            
            <div className="flex flex-wrap gap-2 mb-4">
              {project.tech.map((tech) => (
                <Badge key={tech} variant="outline" className="text-xs border-primary/30 text-primary/80">
                  {tech}
                </Badge>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}