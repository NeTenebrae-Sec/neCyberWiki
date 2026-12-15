import { DEFAULT_BASE } from "../../site.config.mjs"

// Datos globales del sitio. Las URLs que todavía no existen se dejan vacías
// y la interfaz oculta su bloque en lugar de mostrar un enlace roto.
export const site = {
  nombre: "neCyberWiki",
  tagline: "Bitácora de ciberseguridad: Linux, redes y ofensiva",
  descripcion:
    "Cursos, notas de laboratorio y bitácora sobre Linux, redes y ciberseguridad en español. Sin cuentas, sin backend y con el progreso guardado en tu navegador.",
  // `import.meta.env` existe en Vite/Astro, no en Node (los tests importan este módulo).
  // El valor por defecto vive en site.config.mjs.
  base: (import.meta.env as ImportMetaEnv | undefined)?.PUBLIC_NCW_BASE || DEFAULT_BASE,
  redes: {
    github: "https://github.com/NeTenebrae-Sec/neCyberWiki",
    youtube: "https://www.youtube.com/@netenebrae",
  },
  koFi: "https://ko-fi.com/netenebrae",
}
