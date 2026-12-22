export const profile = {
  name: "Hassan Tahir",
  handle: "11a55an",
  decodedHandle: "H·a·ss·a·n",
  role: "software engineer",
  availability: "Ready to collaborate",
  status: "Automating. Optimizing. Shipping.",
  email: "iamhassantahir@gmail.com",
}

export const letterboxdUsername = "11a55an"

export const spotifyPlaylistId = "1BdFdltJ4d44P4dpzL3Zeu"

export const links = {
  github: "https://github.com/11a55an",
  linkedin: "https://linkedin.com/in/11a55an",
  x: "https://x.com/11a55an",
  letterboxd: `https://letterboxd.com/${letterboxdUsername}`,
  spotify: `https://open.spotify.com/playlist/${spotifyPlaylistId}`,
}

export const tickerWords = ["Build", "Ship", "Debug", "Refactor", "Repeat"]

export const featuredProject = {
  name: "JobSensei",
  description:
    "An AI-powered toolset that takes the grind out of job applications: a Python CLI that scores your resume against a job description with deep analytical feedback, and a Chrome extension that fills out application forms for you.",
  stack: ["TypeScript", "Python", "Chrome Extension"],
  source: "https://github.com/11a55an/jobsensei",
}

export const projects = [
  {
    name: "iris-bvvg-tenders-harvester",
    description: "Python scraper that harvests tender listings from the BVVG portal.",
    stack: ["Python", "Scraping"],
    url: "https://github.com/11a55an/iris-bvvg-tenders-harvester",
  },
  {
    name: "music-recommendation-system",
    description: "Music recommendation desktop app built on the Spotify API.",
    stack: ["Python", "PyQt6"],
    url: "https://github.com/11a55an/music-recommendation-system",
  },
  {
    name: "the-notch-app",
    description: "A native Swift app.",
    stack: ["Swift"],
    url: "https://github.com/11a55an/the-notch-app",
  },
]

export const stackIntro =
  "Making computers do the boring stuff so I don't have to: reliable services, bots that don't break, and infrastructure that runs in the wild."

export const stackGroups = [
  { title: "Backend", items: ["Python", "REST APIs", "Databases", "Scalable services"] },
  { title: "Automation", items: ["Playwright", "Scrapy", "Data pipelines", "Workflow orchestration"] },
  { title: "Cloud & infra", items: ["AWS", "Google Cloud", "Firebase", "Apify", "Self-hosted"] },
]

export const jobs: { when: string; role: string; company: string; summary?: string }[] = [
  {
    when: "May 2025 — Present",
    role: "Software Engineer",
    company: "Linked Matrix",
    summary: "Joined as an Associate Software Engineer and was promoted to Software Engineer in May 2026.",
  },
  {
    when: "Oct 2024 — Apr 2025",
    role: "Python Developer",
    company: "Crective",
    summary:
      "Built AI-driven automation and content generation in Python, Scrapy and Playwright data pipelines, Celery and Redis background jobs, real-time integrations over WebSockets and REST, and Docker-based CI/CD.",
  },
  {
    when: "Nov 2023 — Apr 2024",
    role: "Machine Learning Engineer",
    company: "The Junk Tech",
  },
]

export const football = {
  club: ["Manchester", "United"],
  espnTeamId: "360",
}
