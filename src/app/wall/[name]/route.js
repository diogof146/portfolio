import { cacheLife } from "next/cache"
import { projects, findProject } from "@/content/projects"
import { fileOf, printTile, PORTRAIT } from "@/og/assets"

const WIDTH = 480
const HEIGHT = 360

export function generateStaticParams() {
  const params = [{ name: "portrait.webp" }]
  for (const project of projects) {
    params.push({ name: project.slug + ".webp" })
  }
  return params
}

async function tile(slug) {
  "use cache"
  cacheLife("max")
  if (slug === "portrait") return new Uint8Array(await printTile(PORTRAIT, null, 1200))
  const project = findProject(slug)
  if (!project) return null
  return new Uint8Array(await printTile(fileOf(project.image), WIDTH, HEIGHT))
}

export async function GET(request, { params }) {
  const { name } = await params
  const picture = await tile(name.replace(".webp", ""))
  if (!picture) return new Response("Not found", { status: 404 })
  return new Response(picture, { headers: { "Content-Type": "image/webp", "Cache-Control": "public, max-age=86400" } })
}
