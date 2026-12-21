// Tests de los helpers puros de la bitácora (fechas, lectura, numeración y etiquetas).
import test from "node:test"
import assert from "node:assert/strict"
import {
  collectTags,
  entryNumber,
  formatLongDate,
  formatShortDate,
  postSlug,
  readingMinutes,
} from "../src/lib/blog.ts"

test("postSlug toma el último segmento del id", () => {
  assert.equal(postSlug("arch-linux-roadmap"), "arch-linux-roadmap")
  assert.equal(postSlug("notas/arch-linux-roadmap"), "arch-linux-roadmap")
})

test("las fechas se formatean en es-MX y UTC", () => {
  const date = new Date("2026-12-20T00:00:00Z")
  assert.equal(formatLongDate(date), "20 de diciembre de 2026")
  assert.equal(formatShortDate(date), "20 dic 2026")
})

test("readingMinutes cuenta palabras sin comentarios ni código y devuelve al menos 1", () => {
  assert.equal(readingMinutes(""), 1)
  assert.equal(readingMinutes("palabra ".repeat(401)), 3)
  const body = "<!-- comentario -->\n```bash\nno contar\n```\n" + "texto ".repeat(200)
  assert.equal(readingMinutes(body), 1)
})

test("readingMinutes ignora etiquetas HTML", () => {
  const body = '<span class="status">Publicada</span> ' + "texto ".repeat(199)
  assert.equal(readingMinutes(body), 1)
})

test("entryNumber numera de más reciente a más antigua", () => {
  assert.equal(entryNumber(0, 1), "01")
  assert.equal(entryNumber(0, 6), "06")
  assert.equal(entryNumber(5, 6), "01")
  assert.equal(entryNumber(0, 0), "00")
})

test("collectTags cuenta y ordena etiquetas por frecuencia y nombre", () => {
  const posts = [
    { data: { tags: ["linux", "arch"] } },
    { data: { tags: ["linux"] } },
    { data: { tags: ["seguridad"] } },
  ]
  assert.deepEqual(collectTags(posts), [
    { tag: "linux", count: 2 },
    { tag: "arch", count: 1 },
    { tag: "seguridad", count: 1 },
  ])
})
