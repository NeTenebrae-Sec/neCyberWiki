// Tests del plugin rehype que abre enlaces externos en una pestaña nueva.
import test from "node:test"
import assert from "node:assert/strict"
import rehypeExternalLinks from "../src/lib/rehype-external-links.mjs"

const anchor = (href, properties = {}) => ({
  type: "element",
  tagName: "a",
  properties: { href, ...properties },
  children: [],
})

const run = (tree) => {
  rehypeExternalLinks()(tree)
  return tree
}

test("los enlaces externos reciben target _blank y rel noopener noreferrer", () => {
  const node = anchor("https://archlinux.org/download/")
  run({ type: "root", children: [node] })
  assert.equal(node.properties.target, "_blank")
  assert.equal(node.properties.rel, "noopener noreferrer")
})

test("los enlaces al mismo dominio del sitio no se abren fuera", () => {
  const node = anchor("https://wiki.netenebrae.me/cursos/")
  run({ type: "root", children: [node] })
  assert.equal(node.properties.target, undefined)
  assert.equal(node.properties.rel, undefined)
})

test("los enlaces relativos, anclas y mailto quedan intactos", () => {
  const nodes = [anchor("/cursos/"), anchor("#temario"), anchor("mailto:hola@example.com")]
  run({ type: "root", children: nodes })
  for (const node of nodes) {
    assert.equal(node.properties.target, undefined)
    assert.equal(node.properties.rel, undefined)
  }
})

test("se conservan los valores de rel existentes y no se duplican", () => {
  const node = anchor("https://example.com/", { rel: "noopener nofollow" })
  run({ type: "root", children: [node] })
  assert.equal(node.properties.target, "_blank")
  const rel = node.properties.rel.split(" ")
  assert.deepEqual(rel.sort(), ["nofollow", "noopener", "noreferrer"])
})
