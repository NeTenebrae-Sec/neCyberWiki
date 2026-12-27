// Plugin rehype mínimo: abre en una pestaña nueva los enlaces externos del
// contenido Markdown y añade `noopener noreferrer` a su `rel`. Los enlaces
// internos, relativos y de ancla se quedan igual. Evita depender de
// `unist-util-visit`.
import { URL } from "node:url"
import { SITE_URL } from "../../site.config.mjs"

const visit = (node, callback) => {
  callback(node)
  if (!Array.isArray(node.children)) return
  for (const child of node.children) visit(child, callback)
}

const isExternal = (href, origin) => {
  if (typeof href !== "string" || href === "") return false
  try {
    const url = new URL(href, origin)
    return (url.protocol === "http:" || url.protocol === "https:") && url.origin !== origin
  } catch {
    return false
  }
}

export default function rehypeExternalLinks() {
  const origin = new URL(SITE_URL).origin
  return (tree) => {
    visit(tree, (node) => {
      if (node.type !== "element" || node.tagName !== "a") return
      const props = (node.properties = node.properties || {})
      if (!isExternal(props.href, origin)) return
      props.target = "_blank"
      const current = Array.isArray(props.rel) ? props.rel.join(" ") : String(props.rel || "")
      const rel = new Set(current.split(/\s+/).filter(Boolean))
      rel.add("noopener")
      rel.add("noreferrer")
      props.rel = [...rel].join(" ")
    })
  }
}
