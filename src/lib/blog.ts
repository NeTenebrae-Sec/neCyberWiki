// Helpers puros de la bitácora. Sin imports de Astro para poder testear con Node.

export interface BlogPostLike {
  id: string
  body?: string
  data: {
    date: Date
    tags: string[]
    title: string
    description: string
  }
}

const dateFormatter = (options: Intl.DateTimeFormatOptions) =>
  new Intl.DateTimeFormat("es-MX", { timeZone: "UTC", ...options })

const LONG_DATE = dateFormatter({ year: "numeric", month: "long", day: "numeric" })
const SHORT_DATE = dateFormatter({ year: "numeric", month: "short", day: "numeric" })

export const postSlug = (id: string) => id.split("/").pop() ?? id

export const formatLongDate = (date: Date) => LONG_DATE.format(date)

export const formatShortDate = (date: Date) => SHORT_DATE.format(date)

export const readingMinutes = (body = "") => {
  const text = body
    .replace(/<!--[\s\S]*?-->/g, " ")
    .replace(/```[\s\S]*?```/g, " ")
    .replace(/`[^`]*`/g, " ")
    .replace(/<[^>]+>/g, " ")
  const words = text.trim().split(/\s+/).filter(Boolean).length
  return Math.max(1, Math.ceil(words / 200))
}

export const entryNumber = (index: number, total: number) =>
  String(Math.max(0, total - index)).padStart(2, "0")

export const collectTags = (posts: Pick<BlogPostLike, "data">[]) => {
  const counts = new Map<string, number>()
  for (const post of posts) {
    for (const tag of post.data.tags) {
      counts.set(tag, (counts.get(tag) ?? 0) + 1)
    }
  }
  return [...counts.entries()]
    .map(([tag, count]) => ({ tag, count }))
    .sort((a, b) => b.count - a.count || a.tag.localeCompare(b.tag, "es"))
}
