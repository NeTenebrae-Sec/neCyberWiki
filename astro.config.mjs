import { defineConfig } from "astro/config"
import tailwindcss from "@tailwindcss/vite"
import rehypeExternalLinks from "./src/lib/rehype-external-links.mjs"
import rehypeLazyImages from "./src/lib/rehype-lazy-images.mjs"
import { DEFAULT_BASE, SITE_URL } from "./site.config.mjs"

const base = process.env.PUBLIC_NCW_BASE || DEFAULT_BASE
const withBase = (path) => {
  const normalizedBase = base.endsWith("/") ? base : `${base}/`
  const normalizedPath = path.replace(/^\/+/, "")
  return `${normalizedBase}${normalizedPath}`
}

// Mapa de slugs antiguos (curso `arch-linux-facil`) a los nuevos del curso adaptable.
const archLecciones = {
  "01-que-es-arch-linux": "que-es-arch-linux",
  "02-usb-y-arranque": "crear-usb-instalacion",
  "03-archiso-red-y-ssh": "archiso-terminal-teclado-red",
  "04-archinstall-disco": "archinstall-disco-sistema-base",
  "05-archinstall-escritorio": "archinstall-escritorio-perfil",
  "06-primer-arranque-y-gnome": "primer-arranque-update",
  "07-pacman-aur-zram": "pacman-instalar-buscar-mantener",
  "08-seguridad-home-dotfiles": "ufw-dns",
}

const archRedirects = Object.fromEntries(
  ["/cursos/arch-linux-facil", "/cursos/linux-y-sistemas/arch-linux-facil"].flatMap((prefijo) => [
    [prefijo, withBase("/cursos/linux-y-sistemas/arch-linux/")],
    ...Object.entries(archLecciones).map(([antiguo, nuevo]) => [
      `${prefijo}/${antiguo}`,
      withBase(`/cursos/linux-y-sistemas/arch-linux/${nuevo}/`),
    ]),
  ]),
)

const banditRedirects = Object.fromEntries([
  ["/notas", withBase("/cursos/")],
  ["/notas/bandit", withBase("/cursos/linux-y-sistemas/bandit/")],
  ...Array.from({ length: 19 }, (_, nivel) => nivel).map((nivel) => [
    `/notas/bandit/${nivel}`,
    withBase(`/cursos/linux-y-sistemas/bandit/${nivel}/`),
  ]),
])

const blogRedirects = Object.fromEntries([["/blog", withBase("/bitacora/")]])

// https://astro.build/config
export default defineConfig({
  site: SITE_URL,
  base,
  redirects: {
    ...archRedirects,
    ...banditRedirects,
    ...blogRedirects,
    "/categorias": withBase("/cursos/"),
    "/certificados": withBase("/cursos/"),
    "/certificados/verificar": withBase("/cursos/"),
  },
  markdown: {
    rehypePlugins: [rehypeLazyImages, rehypeExternalLinks],
  },
  vite: {
    plugins: [tailwindcss()],
  },
})
