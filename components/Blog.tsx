export function Blog() {
  const articles = [
    {
      title: "Building Scalable React Applications with Next.js 14",
      excerpt: "Exploring the latest patterns and best practices for building performant, production-ready React applications using Next.js App Router and Server Components.",
      date: "Dec 15, 2024",
      readTime: "5 min",
    }
  ]

  return (
    <section id="blog" className="section-divider">
      <h2 className="text-2xl font-bold mb-8 flex items-center gap-3">
        <span className="terminal-accent font-mono">{'$'}</span> blog
      </h2>

      <div className="space-y-6">
        {articles.map((article, index) => (
          <article key={index} className="border-l-2 border-primary/30 pl-6 py-4 hover:border-primary transition-colors cursor-pointer">
            <h3 className="font-semibold text-foreground mb-2 hover:text-primary transition-colors">
              {article.title}
            </h3>
            <p className="text-muted-foreground text-sm mb-3">{article.excerpt}</p>
            <div className="flex gap-4 text-xs text-muted-foreground font-mono">
              <span>{article.date}</span>
              <span>{'·'}</span>
              <span>{article.readTime} read</span>
            </div>
          </article>
        ))}
      </div>
    </section>
  )
}