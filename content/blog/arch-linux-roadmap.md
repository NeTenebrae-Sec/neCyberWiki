---
title: "Curso de Arch Linux: rutas, temario y estado"
description: "Qué es el curso de Arch Linux de neCyberWiki, cómo funcionan sus rutas y en qué estado está cada lección."
tags: ["arch-linux", "linux", "curso", "roadmap"]
date: 2026-12-20
draft: false
ficha:
  - label: "Lecciones"
    value: "22 en 3 módulos"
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

<div class="post-grid-2">
  <div class="post-card">
    <span class="post-card__eyebrow">Formato vídeo</span>
    <h3 class="post-card__title">YouTube</h3>
    <p class="post-card__text">Videos modulares centrados en el núcleo de cada parte. Así se puede actualizar una pieza suelta sin regrabar toda la serie.</p>
  </div>
  <div class="post-card">
    <span class="post-card__eyebrow">Formato interactivo</span>
    <h3 class="post-card__title">neCyberWiki</h3>
    <p class="post-card__text">Apuntes interactivos, configurador de rutas y progreso guardado en tu navegador.</p>
  </div>
</div>

El curso es **100 % gratis y siempre lo será**: sin registro, sin cuentas y sin paywalls. El progreso vive en tu navegador, no en un servidor.

## Cómo funcionan las rutas

El temario se adapta a tres decisiones previas. Según tu elección se muestran entre **13 y 18** de las 22 lecciones:

<div class="post-grid-3">
  <div class="post-card">
    <span class="post-card__eyebrow">01 · Dificultad</span>
    <p class="post-card__text"><strong>Fácil</strong> (<code>archinstall</code> + GNOME) o <strong>Avanzada</strong> (terminal + BSPWM sobre X11).</p>
  </div>
  <div class="post-card">
    <span class="post-card__eyebrow">02 · Entorno</span>
    <p class="post-card__text"><strong>VM</strong> (máquina virtual UEFI para practicar sin riesgo) o <strong>hardware real</strong>.</p>
  </div>
  <div class="post-card">
    <span class="post-card__eyebrow">03 · Arranque</span>
    <p class="post-card__text"><strong>Solo Linux</strong> en disco dedicado o <strong>dual boot</strong> conviviendo con Windows.</p>
  </div>
</div>

<div class="post-note">
  <p>Por ejemplo, <em>Fácil + VM + solo Linux</em> deja 13 lecciones; <em>Avanzada + hardware + dual boot</em> muestra 18. En la wiki, el configurador reorganiza el temario y guarda tu avance en el navegador.</p>
</div>

## Requisitos mínimos

<div class="post-specs-grid">
  <div class="post-card">
    <p class="post-card__title">4 GB de RAM y 20 GB libres</p>
    <p class="post-card__text">Espacio mínimo en disco para sistema base y entorno.</p>
  </div>
  <div class="post-card">
    <p class="post-card__title">Conexión a internet</p>
    <p class="post-card__text">Necesaria durante toda la instalación de paquetes.</p>
  </div>
  <div class="post-card">
    <p class="post-card__title">USB de 8 GB o más</p>
    <p class="post-card__text">Solo si vas a instalar en hardware real.</p>
  </div>
  <div class="post-card">
    <p class="post-card__title">Backup previo y BitLocker</p>
    <p class="post-card__text">Obligatorio en disco real o dual boot con UEFI/GPT.</p>
  </div>
</div>

<div class="post-note">
  <p><strong>No hace falta saber programar.</strong> La práctica se hace siempre en tu máquina, en una VM o en un laboratorio autorizado.</p>
</div>

## Estado del curso y fechas

El curso está en desarrollo. El temario, el orden y el contenido de cualquier lección pueden cambiar. Por eso **no publico fechas cerradas para todo el roadmap**: solo la fecha real de las lecciones ya publicadas y, como mucho, una estimación provisional para la siguiente. El resto queda sin fecha.

<div class="post-status-list">
  <div class="post-status-list__item">
    <span class="status status--active"><span class="status-dot" aria-hidden="true"></span>Publicada: YYYY-MM-DD</span>
    <p class="post-status-list__desc">Lección con video y guía publicados.</p>
  </div>
  <div class="post-status-list__item">
    <span class="status status--pending"><span class="status-dot status-dot--amber" aria-hidden="true"></span>Próxima · ~YYYY-MM-DD</span>
    <p class="post-status-list__desc">La siguiente lección en salir; la fecha, si aparece, es una estimación y no un compromiso.</p>
  </div>
  <div class="post-status-list__item">
    <span class="status"><span class="status-dot status-dot--stamp" aria-hidden="true"></span>En construcción</span>
    <p class="post-status-list__desc">Lección en preparación, sin fecha asignada.</p>
  </div>
</div>

**Meta orientativa:** terminar todas las lecciones en **abril de 2027**. No es una fecha cerrada: el ritmo real depende del tiempo y de la vida, y el calendario se ajusta sobre la marcha.

## Temario

## Dónde verlo y dejar feedback

<div class="post-resource-grid">
  <a class="post-resource-link" href="https://wiki.netenebrae.me/cursos/linux-y-sistemas/arch-linux/" target="_blank" rel="noopener">
    <span><span class="post-resource-link__eyebrow">Curso completo</span><span class="post-resource-link__name">wiki.netenebrae.me/cursos/arch-linux</span></span>
    <span class="post-resource-link__arrow" aria-hidden="true">↗</span>
  </a>
  <a class="post-resource-link" href="https://www.youtube.com/playlist?list=PLAQSbPi2gTV4" target="_blank" rel="noopener">
    <span><span class="post-resource-link__eyebrow">Playlist en YouTube</span><span class="post-resource-link__name">Curso de Arch Linux</span></span>
    <span class="post-resource-link__arrow" aria-hidden="true">↗</span>
  </a>
  <a class="post-resource-link" href="https://github.com/NeTenebrae-Sec/neCyberWiki/issues" target="_blank" rel="noopener">
    <span><span class="post-resource-link__eyebrow">Repositorio e issues</span><span class="post-resource-link__name">github.com/NeTenebrae-Sec/neCyberWiki</span></span>
    <span class="post-resource-link__arrow" aria-hidden="true">↗</span>
  </a>
  <a class="post-resource-link" href="https://ko-fi.com/netenebrae" target="_blank" rel="noopener">
    <span><span class="post-resource-link__eyebrow">Apoyo voluntario</span><span class="post-resource-link__name">ko-fi.com/netenebrae</span></span>
    <span class="post-resource-link__arrow" aria-hidden="true">↗</span>
  </a>
</div>

Si encuentras un error o algo que se puede explicar mejor, abre un issue en el repositorio. Las correcciones y sugerencias son bienvenidas.

## Compromiso

<div class="post-commitment chamfer-card-sm">
  <ul class="post-commitment__list">
    <li class="post-commitment__item"><span class="post-commitment__num">01</span><span><strong>100 % gratis y siempre lo será.</strong> Sin registro, sin cuentas y sin paywalls.</span></li>
    <li class="post-commitment__item"><span class="post-commitment__num">02</span><span><strong>Ko-fi es apoyo voluntario.</strong> No desbloquea lecciones ni crea una versión de pago del curso.</span></li>
    <li class="post-commitment__item"><span class="post-commitment__num">03</span><span><strong>Práctica legal.</strong> Todo se practica en tu máquina, en una VM o en un laboratorio autorizado.</span></li>
    <li class="post-commitment__item"><span class="post-commitment__num">04</span><span><strong>Entiende antes de copiar.</strong> El objetivo no es memorizar comandos: es entender el porqué y aprender a diagnosticar cuando algo falla.</span></li>
  </ul>
  <p class="post-commitment__quote">“Arch no es difícil: es exigente. Y esa exigencia es justo lo que te enseña.”</p>
</div>
