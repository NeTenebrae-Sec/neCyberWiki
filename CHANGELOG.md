# Changelog

Todos los cambios notables de este proyecto se documentan en este archivo. El
formato sigue [Keep a Changelog](https://keepachangelog.com/es-ES/1.1.0/) y el
proyecto adhiere a [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [1.2.0] - 2026-12-28

### Added

- Curso adaptable de Arch Linux con configurador de dificultad, entorno y arranque, rutas Fácil y Avanzada y progreso por variante.
- Publica las lecciones 1.1 y 1.2 de «Cómo instalar Arch Linux»: introducción (con video en el hero) y descarga/verificación de la ISO (hash SHA-256, firma PGP con GnuPG/Kleopatra), con capturas y metadatos de video/capítulos.
- Integración de marca en la navbar (emblema SVG, favicon y tokens/animaciones de tema, drawer y navegación).
- Reestructura del hero de portada (panel de datos, CTAs y señal de scroll) y mejoras de navegación en curso/lección (migas, contexto CURSO/LECCIÓN, progreso real y tarjeta de módulo).
- Banners de canales de Discord y tiers de Ko-Fi en `public/comunidad/banners/`.
- Plugin rehype para abrir enlaces externos de Markdown en pestaña nueva con `rel="noopener noreferrer"`.
- Publicación de `dev` como staging en `/dev/` y dominio custom de producción en `https://wiki.netenebrae.me/`.
- Documentación de arquitectura, desarrollo, pruebas y CI/CD, además de plantillas de PR e issues.
- Gobernanza legal: `TRADEMARK.md`, `LICENSE-CONTENT.md`, `CREDITS.md` y cláusula inbound en contribuciones.

### Changed

- Licencia del código migrada de AGPL-3.0 a GPL-3.0-or-later; el contenido permanece en CC BY-NC-SA 4.0.
- Los writeups salen del repositorio y pasan a vivir en el vault de Obsidian.
- Centraliza URL/base en `site.config.mjs` y normaliza rutas/redirects para dominio custom y staging.
- Ajusta la lección 1.2 para centrar el flujo de verificación en Windows y aclarar hash/firma/PGP (con nota de alcance sobre certificación de confianza).
- Actualiza versión del proyecto a `1.2.0` en `package.json`, `package-lock.json` y `README.md`.

### Fixed

- Corrige espaciado de encabezados `h4/h5/h6` en `.leccion` y normaliza selectores de encabezados en `.prose`.
- Corrige enlaces externos en plantillas que no abrían en pestaña nueva.
- Migra rutas hardcodeadas `/neCyberWiki/` y corrige enlaces muertos/formato de Bandit.
- Endurece el chequeo de enlaces sobre el sitio construido y excluye hosts problemáticos para checkers.
- Corrige formato/contenido de la lección 1.1 de Arch Linux y el enlace de Ko-Fi.
- Ajusta test del catálogo al estado de publicación de lecciones.

### Security

- Añade `.github/CODEOWNERS` y protección de ramas (`main`/`dev`) con checks obligatorios, aprobación y sin force push.
- Restringe Actions permitidas y activa actualizaciones de seguridad de Dependabot.

## [1.0.0] - 2026-11-18

### Added

- MVP v1 en GitHub Pages: homepage, buscador Pagefind servido desde el header,
  bitácora, roadmap, perfil local y aviso legal (#57).
