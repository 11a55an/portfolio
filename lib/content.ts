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
  name: "Swans Flag Crew",
  description:
    "The platform behind Swansea City AFC's official matchday flag crew. Squad sign-ups, junior crew onboarding and WhatsApp-first comms across a Flutter mobile app and a Next.js web app on Supabase, now offered to clubs everywhere as FlagCrew.",
  stack: ["Flutter", "Next.js", "Supabase", "TypeScript"],
  image: { src: "/projects/swans-flag-crew.png", alt: "Swans Flag Crew app on two phones with the tagline Organise. Sign up. Show." },
  links: [
    { label: "Live app", url: "https://swans.flagcrew.app" },
    { label: "FlagCrew", url: "https://www.flagcrew.app" },
  ],
}

export const projects: { name: string; description: string; stack: string[]; url?: string }[] = [
  {
    name: "JobSensei",
    description:
      "AI toolset for job hunting: a Python CLI that scores your resume against a job description, plus a Chrome extension that fills out application forms.",
    stack: ["TypeScript", "Python", "Chrome Extension"],
    url: "https://github.com/11a55an/jobsensei",
  },
  {
    name: "Music Recommendation System",
    description:
      "Desktop music player that recommends songs from your playlist using TF-IDF and cosine similarity, with Spotify playback and Genius lyrics.",
    stack: ["Python", "PyQt6", "Spotify API"],
    url: "https://github.com/11a55an/music-recommendation-system",
  },
  {
    name: "EnviroCast",
    description:
      "Real-time indoor and outdoor air monitoring with 7-day hourly pollutant forecasts from 1D-CNN models, fed by an Arduino and ESP32 sensor rig and surfaced in a Flutter app.",
    stack: ["Python", "Deep learning", "IoT", "Flutter"],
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
