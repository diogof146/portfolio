import feLoopImage from "./images/fe-loop.webp"
import studymatchLoopImage from "./images/studymatch-loop.webp"
import wanoLoopImage from "./images/wano-loop.webp"
import aiLoopImage from "./images/ai-loop.webp"
import androidLoopImage from "./images/android-loop.webp"
import minigamesLoopImage from "./images/minigames-loop.webp"
import nvimLoopImage from "./images/nvim-loop.webp"
import accLoopImage from "./images/acc-loop.webp"
import pepeLoopImage from "./images/pepe-loop.webp"
import dotfilesImage from "./images/dotfiles.webp"
import vivreLoopImage from "./images/vivre-loop.webp"
import portfolioLoopImage from "./images/portfolio-loop.webp"
import riffheroImage from "./images/riffhero.webp"
import farmersmarketImage from "./images/farmersmarket.webp"
import fbsimImage from "./images/fbsim.webp"
import pmsImage from "./images/pms.webp"

export const projects = [
  {
    slug: "forsaken-elegy",
    title: "Forsaken Elegy",
    kind: "game",
    year: 2026,
    stack: ["Unity", "C#", "Blender"],
    image: feLoopImage,
    loop: "/videos/loops/fe.mp4",
    video: { src: "/videos/fe.mp4", poster: "/videos/fe.webp", sound: true },
    github: "https://github.com/diogof146/forsaken-elegy",
    live: "https://diogof146.itch.io/forsaken-elegy",
    itchId: 4684152,
    platforms: ["windows", "mac", "linux"],
    command: "forsakenelegy",
  },
  {
    slug: "studymatch",
    title: "StudyMatch",
    kind: "backend",
    year: 2026,
    stack: ["Java", "Spring Boot", "PostgreSQL", "Spring Security", "React", "TypeScript", "three.js", "SonarQube"],
    image: studymatchLoopImage,
    loop: "/videos/loops/studymatch.mp4",
    video: { src: "/videos/studymatch.mp4", poster: "/videos/studymatch.webp" },
    github: "https://github.com/Cipher-Pol-UPT/StudyMatch",
    command: "studymatch",
  },
  {
    slug: "wano-university",
    title: "Wano University",
    kind: "web",
    year: 2026,
    stack: ["Figma", "React", "Express.js", "Prisma", "PostgreSQL", "PLY", "FastAPI"],
    image: wanoLoopImage,
    loop: "/videos/loops/wano.mp4",
    video: { src: "/videos/wano.mp4", poster: "/videos/wano.webp" },
    github: "https://github.com/Wano-University/wano-university",
    live: "https://wano-university.vercel.app",
    command: "wano",
  },
  {
    slug: "ai-challenges",
    title: "AI Challenges",
    kind: "ai",
    year: 2026,
    stack: ["Python", "NumPy", "pandas", "scikit-learn"],
    image: aiLoopImage,
    loop: "/videos/loops/ai.mp4",
    video: { src: "/videos/ai.mp4", poster: "/videos/ai.webp" },
    github: "https://github.com/diogof146/AI-Challenges",
    command: "ai",
  },
  {
    slug: "android-apps",
    title: "Android Apps",
    kind: "app",
    year: 2026,
    stack: ["Java", "Android SDK", "SQLite", "osmdroid"],
    image: androidLoopImage,
    loop: "/videos/loops/android.mp4",
    video: { src: "/videos/android.mp4", poster: "/videos/android.webp" },
    github: "https://github.com/diogof146/android-apps",
    command: "android",
  },
  {
    slug: "minigames",
    title: "MiniGames",
    kind: "game",
    year: 2026,
    stack: ["Unity", "C#", "Blender"],
    image: minigamesLoopImage,
    loop: "/videos/loops/minigames.mp4",
    video: { src: "/videos/minigames.mp4", poster: "/videos/minigames.webp" },
    github: "https://github.com/diogof146/unity-minigames",
    live: "https://diogof146.itch.io/minigames",
    itchId: 5710197,
    platforms: ["windows", "mac", "linux"],
    command: "minigames",
  },
  {
    slug: "nvim-config",
    title: "Neovim Configuration",
    kind: "tools",
    year: 2025,
    stack: ["Lua", "Neovim", "Unix"],
    image: nvimLoopImage,
    loop: "/videos/loops/nvim.mp4",
    video: { src: "/videos/nvim.mp4", poster: "/videos/nvim.webp" },
    github: "https://github.com/diogof146/nvim-config",
    command: "nvim",
  },
  {
    slug: "animal-care-centre",
    title: "Animal Care Centre",
    kind: "backend",
    year: 2025,
    stack: ["Java", "Spring Boot", "Hibernate", "MySQL", "Spring Security", "JavaFX"],
    image: accLoopImage,
    loop: "/videos/loops/acc.mp4",
    video: { src: "/videos/acc.mp4", poster: "/videos/acc.webp" },
    github: "https://github.com/Animal-Care-UPT/AnimalCareCentre",
    command: "acc",
  },
  {
    slug: "pepe-tours",
    title: "PePe Tours & Travels",
    kind: "web",
    year: 2025,
    freelance: true,
    stack: ["HTML/CSS", "Bootstrap", "JavaScript"],
    image: pepeLoopImage,
    loop: "/videos/loops/pepe.mp4",
    video: { src: "/videos/pepe.mp4", poster: "/videos/pepe.webp" },
    github: "https://github.com/diogof146/pepe-tours-travels",
    live: "https://diogof146.github.io/pepe-tours-travels/",
    command: "pepe",
  },
  {
    slug: "dotfiles",
    title: "Dotfiles",
    kind: "tools",
    year: 2025,
    stack: ["Bash", "Unix"],
    image: dotfilesImage,
    github: "https://github.com/diogof146/dotfiles",
    command: "dotfiles",
  },
  {
    slug: "vivre-bar",
    title: "Vivre Bar",
    kind: "app",
    year: 2025,
    stack: ["Swift", "AppKit", "macOS"],
    image: vivreLoopImage,
    loop: "/videos/loops/vivre.mp4",
    video: { src: "/videos/vivre.mp4", poster: "/videos/vivre.webp" },
    github: "https://github.com/diogof146/vivre-bar",
    command: "vivre",
  },
  {
    slug: "portfolio",
    title: "Personal Website",
    kind: "web",
    year: 2026,
    stack: ["Next.js", "React", "GSAP", "WebGL"],
    image: portfolioLoopImage,
    loop: "/videos/loops/portfolio.mp4",
    video: { src: "/videos/portfolio.mp4", poster: "/videos/portfolio.webp" },
    github: "https://github.com/diogof146/portfolio",
    command: "portfolio",
  },
  {
    slug: "riff-hero",
    title: "Riff Hero",
    kind: "game",
    year: 2025,
    stack: ["Java", "FXGL", "Mido"],
    image: riffheroImage,
    github: "https://github.com/diogof146/riff-hero",
    command: "riff",
  },
  {
    slug: "farmers-market",
    title: "Farmers Market",
    kind: "backend",
    year: 2025,
    stack: ["Java", "JavaFX", "SCRUM"],
    image: farmersmarketImage,
    github: "https://github.com/Farmers-Market-UPT/farmers-market",
    command: "farmers",
  },
  {
    slug: "fbsim",
    title: "Penalty Shootout Simulator",
    kind: "game",
    year: 2025,
    early: true,
    stack: ["Python", "Pygame"],
    image: fbsimImage,
    github: "https://github.com/diogof146/fbsim",
    command: "fbsim",
  },
  {
    slug: "pms",
    title: "Pollution Management System",
    kind: "cli",
    year: 2025,
    early: true,
    stack: ["Python", "CLI"],
    image: pmsImage,
    github: "https://github.com/diogof146/pollution-management-system",
    command: "pms",
  },
]

export const featured = [
  "forsaken-elegy",
  "studymatch",
  "wano-university",
  "nvim-config",
  "vivre-bar",
  "pepe-tours",
]

export function findProject(slug) {
  for (const project of projects) {
    if (project.slug === slug) return project
  }
  return null
}

export function projectsInOrder() {
  const main = []
  const early = []
  for (const project of projects) {
    if (project.early) {
      early.push(project)
    } else {
      main.push(project)
    }
  }
  main.sort(function (a, b) {
    return b.year - a.year
  })
  return main.concat(early)
}
