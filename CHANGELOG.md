# Changelog

Todos los cambios notables de este proyecto se documentan en este archivo. El
formato sigue [Keep a Changelog](https://keepachangelog.com/es-ES/1.1.0/) y el
proyecto adhiere a [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [1.1.7-2] - 2026-12-28

### Added

- Añade capturas del flujo de verificación en Windows (hash con `certutil`, huella PGP, verificación con `gpg` en PowerShell, importación y resultado en Kleopatra, ejemplo de certificación de llave).
- Añade notas de alcance sobre PGP/OpenPGP y sobre la certificación de llaves en Kleopatra.

### Changed

- Ajusta la lección 1.2 para centrar el flujo de verificación en Windows y aclarar los pasos de hash y firma.
- Actualiza la versión del proyecto a `1.1.7-2` en `package.json`, `package-lock.json` y `README.md`.

### Fixed

- Corrige el espaciado de encabezados `h4/h5/h6` en el contenido de lecciones (`.leccion`) y normaliza los selectores de encabezados en `.prose`.

## [1.1.7] - 2026-12-27

### Added

- Publica la lección 1.2 de «Cómo instalar Arch Linux» (`descargar-verificar-iso`): descarga oficial, verificación de integridad con SHA-256/BLAKE2b y validación de firma PGP con GnuPG/Kleopatra en Windows, Linux y macOS, con metadatos reales de video y capítulos.
- Añade capturas de la página oficial de Arch y capturas de terminal ilustrativas para los pasos de `sha256sum` y `gpg --verify`.
- Añade un plugin rehype para abrir enlaces externos del contenido Markdown en una pestaña nueva con `rel="noopener noreferrer"`.

### Changed

- Reestructura la lección 1.2 para dejar un índice navegable (H1/H2/H3), deduplicar explicaciones de flags y compactar las secciones de hash, firma PGP e instalación de GnuPG.
- Actualiza la versión del proyecto a `1.1.7` en `package.json`, `package-lock.json` y `README.md`.

### Fixed

- Corrige enlaces externos en plantillas que no abrían en pestaña nueva (`BaseLayout` Ko-fi y `404` issue).

## [1.1.6] - 2026-12-14

### Changed

- Publica el sitio en el dominio custom `https://wiki.netenebrae.me/` (producción en raíz) y mantiene el staging en `/dev/` dentro del mismo despliegue de GitHub Pages.
- Centraliza la URL y la base por defecto en `site.config.mjs` y normaliza los redirects con `withBase()`.
- Actualiza workflows de deploy/link-check, CNAME y documentación para el nuevo dominio/base.

### Fixed

- Migra rutas hardcodeadas `/neCyberWiki/` en lecciones de Bandit, script de importación y tests para evitar enlaces rotos en la base raíz.

## [1.1.5-1] - 2026-12-13

### Fixed

- Corrige formato/contenido de la lección 1.1 de Arch Linux.
- Corrige el enlace de Ko-Fi para apuntar al perfil correcto.

## [1.1.5] - 2026-12-13

### Added

- Banners de los canales de Discord en `public/comunidad/banners/` (13 PNG y 13 SVG en 1500x500, más una versión grande en `xl/` a 1920x640) junto a los tiers de Ko-Fi.

### Changed

- Actualiza la lección 1.1 de «Cómo instalar Arch Linux» (`que-es-arch-linux.md`) con el contenido definitivo y corrige su frontmatter YAML.
- Deja solo la lección 1.1 publicada; el resto de lecciones del curso Arch pasan a `en-construccion` con plantilla de construcción.
- Hace más visible el cambio de ruta en la lección: el FAB «Temario» muestra un chip con el delta (`+N/-M clases`), resalte con glow/halo y salida suave al adaptar dificultad/entorno/arranque.
- Mantiene el feedback accesible: actualiza el `aria-label` del FAB temporalmente y respeta `prefers-reduced-motion` con un estado estático.

### Fixed

- Ajusta el test del catálogo para reflejar el nuevo estado de publicación (1 publicada / 21 en construcción).

## [1.1.4] - 2026-11-26

### Changed

- Reestructura el hero de la portada en dos columnas con un panel de datos
  derivados (cursos, lecciones y categorías), CTA «Explorar cursos» hacia
  `#cursos`, enlaces a GitHub y YouTube, y una señal de scroll («Sigue bajando»)
  con animación breve.
- Diferencia la portada de curso de la lección con una etiqueta de contexto
  reutilizable (`CURSO` / `LECCIÓN`) y una barra de estado «CURSO GRATIS» con
  progreso real de `localStorage`, con los conteos de lecciones y módulos bajo
  el título (PR #105).
- Completa las migas `Cursos / Categoría / Curso / Módulo / Lección` con
  `aria-current="page"` y coloca el `<h1>` de la lección antes del reproductor
  (PR #105).
- Sustituye la navegación inferior por una tarjeta de contexto del módulo con
  progreso guardado, «Volver al temario» en la primera lección y «Fin del curso»
  en la última (PR #105).
- Quita la versión del badge de staging en el README para no tener que
  actualizarlo en cada integración en `dev` (PR #105).

## [1.1.3] - 2026-11-24

### Added

- Video de introducción de «Cómo instalar Arch Linux» en el hero del curso,
  embebido desde YouTube con `VideoEmbed` (reproductor `youtube-nocookie`).

### Changed

- Copy del hero del curso: badge único «INTRO» y rótulo «INTRODUCCIÓN: Como
  funciona la neCyberWiki».

### Documentation

- Bump de versión a 1.1.3 y badge de staging actualizado en el README.

## [1.1.2] - 2026-11-24

### Added

- Integración de la navbar con el emblema de marca: SVG inline en header y
  drawer (`BrandMark.astro`), favicon con la marca, tokens `--header-h`,
  `--header-gap` y `--header-offset`, y animaciones de tema, drawer y navegación
  (PR #80).

### Documentation

- Botones de versión del README con las versiones desplegadas: en producción
  (`main`) en staging (`dev`) PR #68

## [1.1.1] - 2026-11-21

### Security

- Añade `.github/CODEOWNERS` para exigir revisión del responsable en los PRs.
- Activa la protección de `main` y `dev` con checks obligatorios, aprobación y
  sin force push; restringe las Actions permitidas y activa las actualizaciones
  de seguridad de Dependabot.

### Fixed

- Corrige el párrafo de writeups de terceros en `NOTICE.md`.
- Excluye del chequeo de enlaces los hosts que bloquean a los checkers
  (`gnu.org`, `polimetro.com`).

## [1.1.0] - 2026-11-21

### Added

- Curso adaptable de Arch Linux con configurador de dificultad, entorno y
  arranque, rutas Fácil y Avanzada y progreso por variante (#59, #61, #64).
- Publicación de `dev` como staging en `/neCyberWiki/dev/` (#63).
- Documentación de arquitectura, desarrollo, pruebas y CI/CD, además de
  plantillas de PR e issues renovadas (#65).
- Gobernanza legal: `TRADEMARK.md`, `LICENSE-CONTENT.md`, `CREDITS.md` y
  cláusula inbound en las contribuciones (#65).

### Changed

- Licencia del código migrada de AGPL-3.0 a GPL-3.0-or-later; el contenido
  permanece en CC BY-NC-SA 4.0 (#65).
- Los writeups salen del repositorio y pasan a vivir en el vault de Obsidian.

### Fixed

- Enlaces muertos de Bandit y normalización del formato Markdown.
- Chequeo de enlaces sobre el sitio construido: se elimina la recursión del
  symlink y los canonicals se resuelven contra el build; `gnu.org` se excluye
  por respuestas 429 y timeouts recurrentes.
- Dominio `site` y enlaces públicos apuntan a `netenebrae-sec.github.io`.

## [1.0.0] - 2026-11-18

### Added

- MVP v1 en GitHub Pages: homepage, buscador Pagefind servido desde el header,
  bitácora, roadmap, perfil local y aviso legal (#57).
