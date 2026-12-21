---
title: "Curso de Arch Linux: rutas, temario y estado"
description: "Qué es el curso de Arch Linux de neCyberWiki, cómo funcionan sus rutas y en qué estado está cada lección."
tags: ["arch-linux", "linux", "curso", "roadmap"]
date: 2026-12-20
draft: false
---

<!--
Mantenimiento de este post:
1. Al publicar una lección, cambia su estado en el temario a `Publicada: YYYY-MM-DD` (span `status status--active`) y actualiza su frontmatter en `content/cursos/arch-linux/`.
2. Mueve `Próxima` (o `Próxima: ~YYYY-MM-DD`) con `status--pending` a la lección siguiente de la ruta.
3. Actualiza la fecha del bloque "Última actualización" de arriba.
No hace falta tocar el resto del temario.
-->

> **Última actualización:** 2026-12-20
>
> El curso está en desarrollo: el temario, el orden y el contenido pueden cambiar. Las fechas solo aparecen en lecciones publicadas; la siguiente puede llevar una estimación provisional.

Arch no es difícil: **es exigente**. Ese es el punto de partida de este curso, una serie para instalar Arch Linux desde cero y entender lo que haces en cada paso, sin copiar comandos a ciegas. Aquí tienes la idea general, las rutas disponibles, los requisitos y el estado de cada lección. El curso completo está en [la wiki](https://wiki.netenebrae.me/cursos/linux-y-sistemas/arch-linux/).

## Qué es el curso

El curso tiene **22 lecciones únicas repartidas en 3 módulos**: preparación, instalación y configuración. La idea es acompañarte desde la ISO hasta un Arch funcional, actualizado y con lo básico de seguridad y mantenimiento, sin saltarte el porqué de cada decisión.

El formato es doble:

- **YouTube:** videos modulares centrados en el núcleo de cada parte. Así se puede actualizar una pieza suelta sin regrabar toda la serie.
- **neCyberWiki:** apuntes interactivos, configurador de rutas y progreso guardado en tu navegador.

El curso es **100 % gratis y siempre lo será**: sin registro, sin cuentas y sin paywalls. El progreso vive en tu navegador, no en un servidor.

## Cómo funcionan las rutas

El temario se adapta a tres decisiones:

- **Dificultad:** Fácil (`archinstall` + GNOME) o Avanzada (terminal + BSPWM sobre X11).
- **Entorno:** VM o hardware real.
- **Arranque:** solo Linux o dual boot con Windows.

Según la ruta elegida se muestran entre **13 y 18** de las 22 lecciones. Por ejemplo, Fácil + VM + solo Linux deja 13 lecciones; Avanzada + hardware + dual boot muestra 18. En la wiki, el configurador reorganiza el temario y guarda tu avance en el navegador.

## Requisitos mínimos

- **4 GB de RAM** y **20 GB de espacio libre** en disco.
- Conexión a internet durante la instalación.
- **USB de 8 GB o más** si vas a instalar en hardware real.
- Si usas disco real o dual boot: **backup previo**, clave de **BitLocker** a mano y Windows en **UEFI/GPT**.
- No hace falta saber programar.

La práctica se hace siempre en tu máquina, en una VM o en un laboratorio autorizado.

## Estado del curso y fechas

El curso está en desarrollo. El temario, el orden y el contenido de cualquier lección pueden cambiar. Por eso **no publico fechas cerradas para todo el roadmap**: solo la fecha real de las lecciones ya publicadas y, como mucho, una estimación provisional para la siguiente. El resto queda sin fecha.

Estados que verás en el temario:

- <span class="status status--active"><span class="status-dot" aria-hidden="true"></span>Publicada: YYYY-MM-DD</span> — lección con video y guía publicados.
- <span class="status status--pending"><span class="status-dot status-dot--amber" aria-hidden="true"></span>Próxima</span> (o <span class="status status--pending"><span class="status-dot status-dot--amber" aria-hidden="true"></span>Próxima: ~YYYY-MM-DD</span>) — la siguiente lección en salir; la fecha, si aparece, es una estimación y no un compromiso.
- <span class="status"><span class="status-dot status-dot--stamp" aria-hidden="true"></span>En construcción</span> — lección en preparación, sin fecha asignada.

**Meta orientativa:** terminar todas las lecciones en **abril de 2027**. No es una fecha cerrada: el ritmo real depende del tiempo y de la vida, y el calendario se ajusta sobre la marcha.

## Temario

### Módulo 1 — Preparación

Entender qué es Arch y preparar ISO, medio de arranque, firmware y disco.

- **1.1 · Qué es Arch Linux** — Historia, KISS, modularidad, rolling release y para quién es. · <span class="status status--active"><span class="status-dot" aria-hidden="true"></span>Publicada: 2026-11-19</span>
- **1.2 · Descargar y verificar la ISO** — Imagen oficial en archlinux.org y SHA256. · <span class="status status--pending"><span class="status-dot status-dot--amber" aria-hidden="true"></span>Próxima</span>
- **1.3 · Crear el USB de instalación** <span class="chip chip--stamp">Hardware</span> — USB GPT/UEFI sin borrar el disco equivocado. · <span class="status"><span class="status-dot status-dot--stamp" aria-hidden="true"></span>En construcción</span>
- **1.4 · Crear la máquina virtual** <span class="chip">VM</span> — UEFI, 4 GB de RAM y 20 GB para practicar sin riesgo. · <span class="status"><span class="status-dot status-dot--stamp" aria-hidden="true"></span>En construcción</span>
- **1.5 · BIOS/UEFI, GPT y Secure Boot** <span class="chip chip--stamp">Hardware</span> — Modo UEFI + GPT, Secure Boot fuera y arranque USB. · <span class="status"><span class="status-dot status-dot--stamp" aria-hidden="true"></span>En construcción</span>
- **1.6 · Dual boot: preparar Windows** <span class="chip chip--warn">Dual boot</span> — Fast Startup, BitLocker, backup y espacio libre. · <span class="status"><span class="status-dot status-dot--stamp" aria-hidden="true"></span>En construcción</span>
- **1.7 · Archiso: terminal, teclado y red** — Teclado español, `iwctl` y SSH opcional. · <span class="status"><span class="status-dot status-dot--stamp" aria-hidden="true"></span>En construcción</span>

### Módulo 2 — Instalación

Instalar el sistema base y el escritorio por la ruta elegida, incluido dual boot.

- **2.1 · El disco: GPT, ESP y decisiones** — Identificar disco, GPT, ESP, raíz y ruta. · <span class="status"><span class="status-dot status-dot--stamp" aria-hidden="true"></span>En construcción</span>

#### Ruta Fácil (`archinstall`)

- **2.2 · archinstall: disco y sistema base** — Disco, bootloader, hostname y usuarios (sin escribir aún). · <span class="status"><span class="status-dot status-dot--stamp" aria-hidden="true"></span>En construcción</span>
- **2.3 · archinstall: escritorio y perfil** — GNOME, PipeWire, NetworkManager, zona horaria, kernel e instalación. · <span class="status"><span class="status-dot status-dot--stamp" aria-hidden="true"></span>En construcción</span>
- **2.4 · Dual boot con archinstall** <span class="chip chip--warn">Dual boot</span> — Compartir ESP con Windows sin formatearla. · <span class="status"><span class="status-dot status-dot--stamp" aria-hidden="true"></span>En construcción</span>

#### Ruta Avanzada (a mano)

- **2.5 · Particionado manual** — Esquema GPT, ESP, raíz, formato y montajes. · <span class="status"><span class="status-dot status-dot--stamp" aria-hidden="true"></span>En construcción</span>
- **2.6 · Sistema base manual** — `pacstrap`, `fstab`, `chroot`, locale, timezone, usuarios, `sudo` y red. · <span class="status"><span class="status-dot status-dot--stamp" aria-hidden="true"></span>En construcción</span>
- **2.7 · Bootloader manual** — GRUB en la ESP y configuración de arranque. · <span class="status"><span class="status-dot status-dot--stamp" aria-hidden="true"></span>En construcción</span>
- **2.8 · Dual boot manual** <span class="chip chip--warn">Dual boot</span> — Detección de Windows en GRUB sin romper su arranque. · <span class="status"><span class="status-dot status-dot--stamp" aria-hidden="true"></span>En construcción</span>
- **2.9 · Escritorio manual: BSPWM** — BSPWM sobre X11, drivers, audio, red, LightDM y atajos base. · <span class="status"><span class="status-dot status-dot--stamp" aria-hidden="true"></span>En construcción</span>

### Módulo 3 — Configuración

Dejar el sistema actualizado, seguro y mantenible.

- **3.1 · Primer arranque y update** — Primer update con `pacman` y chequeo de red, audio y drivers. · <span class="status"><span class="status-dot status-dot--stamp" aria-hidden="true"></span>En construcción</span>
- **3.2 · Pacman: instalar, buscar y mantener** — Gestión sin actualizaciones parciales. · <span class="status"><span class="status-dot status-dot--stamp" aria-hidden="true"></span>En construcción</span>
- **3.3 · AUR y paru** — Qué es el AUR, flujo con `paru` y lectura de `PKGBUILD`. · <span class="status"><span class="status-dot status-dot--stamp" aria-hidden="true"></span>En construcción</span>
- **3.4 · ZRAM y mantenimiento** — Swap en RAM, `swappiness=150` y rutina ligera. · <span class="status"><span class="status-dot status-dot--stamp" aria-hidden="true"></span>En construcción</span>
- **3.5 · UFW y DNS** — Firewall sensato con UFW y DNS pública en NetworkManager. · <span class="status"><span class="status-dot status-dot--stamp" aria-hidden="true"></span>En construcción</span>
- **3.6 · HOME, dotfiles y backups + checklist** — Configuración en `HOME`, dotfiles, respaldos útiles y cierre. · <span class="status"><span class="status-dot status-dot--stamp" aria-hidden="true"></span>En construcción</span>

## Dónde verlo y dejar feedback

- **Curso completo:** [wiki.netenebrae.me/cursos/linux-y-sistemas/arch-linux/](https://wiki.netenebrae.me/cursos/linux-y-sistemas/arch-linux/)
- **Playlist en YouTube:** [Curso de Arch Linux](https://www.youtube.com/playlist?list=PLAQSbPi2gTV4)
- **Repositorio e issues:** [github.com/NeTenebrae-Sec/neCyberWiki/issues](https://github.com/NeTenebrae-Sec/neCyberWiki/issues)
- **Apoyo voluntario:** [ko-fi.com/netenebrae](https://ko-fi.com/netenebrae)

Si encuentras un error o algo que se puede explicar mejor, abre un issue en el repositorio. Las correcciones y sugerencias son bienvenidas.

## Compromiso

- **100 % gratis y siempre lo será.** Sin registro, sin cuentas y sin paywalls.
- **Ko-fi es apoyo voluntario.** No desbloquea lecciones ni crea una versión de pago del curso.
- **Práctica legal.** Todo se practica en tu máquina, en una VM o en un laboratorio autorizado.
- **Entiende antes de copiar.** El objetivo no es memorizar comandos: es entender el porqué y aprender a diagnosticar cuando algo falla.

Arch no es difícil: es exigente. Y esa exigencia es justo lo que te enseña.
