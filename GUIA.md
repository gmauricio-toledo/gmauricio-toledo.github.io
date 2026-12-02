# Guía rápida de tu sitio

No necesitas instalar nada para editar. Abre el archivo en GitHub, pulsa el lápiz ✏️, cambia el texto y pulsa **Commit changes**. En 1–2 minutos el sitio se actualiza solo. Puedes ver el progreso en la pestaña **Actions**.

## ¿Dónde está cada cosa?

| Quiero cambiar… | Archivo |
|---|---|
| Nombre, cargo, bio, links, menú, tema de color | `site.config.ts` |
| Noticias | `src/data/news.yaml` |
| Líneas de investigación | `src/data/research.yaml` |
| Estudiantes | `src/data/students.yaml` |
| Publicaciones | `src/data/publications.yaml` |
| Charlas | `src/data/talks.yaml` |
| Cursos | `src/data/courses.yaml` |
| Gallery (herramientas) | `src/data/gallery.yaml` |
| CV (versión corta) | `src/data/cv.yaml` |
| Off the clock | `src/data/offtheclock.yaml` |
| Notas / blog | `src/content/notes/*.md` (un archivo por nota) |
| Foto, PDF del CV, imágenes | carpeta `public/` |

## Agregar algo a una lista (YAML)

Copia una entrada existente completa, desde el guion `-` hasta antes del siguiente, pégala y cambia los datos. Por ejemplo, una noticia:

```yaml
- date: 2027-01-15
  text: Paper accepted in *Some Journal*. Math works too, $\mathbb{H}^3$.
```

Tres reglas para que no falle:
1. **Respeta la sangría**: los espacios al inicio de cada línea importan.
2. Si un texto contiene **`: `** (dos puntos y espacio), o empieza con un símbolo como `[` `*` `#` `@`, ponlo **entre comillas**: `venue: 'Bridges: Math and Art'`.
3. El orden no importa. Noticias, charlas, etc. se ordenan solas por fecha.

Si algo se rompe, GitHub te avisa en **Actions** con un mensaje como `Problem in src/data/news.yaml … line 12`. El sitio anterior sigue en línea hasta que lo corrijas.

## Cambiar el tema de color

En `site.config.ts`:

```ts
theme: 'nocturne',   // 'nocturne' · 'ember' · 'aurora' · 'graphite'
defaultMode: 'dark', // 'dark' · 'light' · 'system'
```

**Crear tu propio tema:** abre `src/styles/themes.css`, copia los **dos bloques** de un tema (el `dark` y el `light`), cambia el nombre (p. ej. `nocturne` → `mitema`) y ajusta los colores. Cada variable tiene una explicación al inicio del archivo. Después pon `theme: 'mitema'` en `site.config.ts`. Las imágenes de funciones complejas también se adaptan: `--banner-sat` controla qué tan saturadas se ven (0 = blanco y negro).

## Tu foto y tu CV

Sube `foto.jpg` a `public/` y en `site.config.ts` cambia `photo: '/foto.jpg'`. Sube tu CV como `public/cv.pdf`.

## Gallery: agregar una herramienta

En `src/data/gallery.yaml`:

```yaml
- slug: kleinian            # la dirección será /gallery/kleinian/
  title: Kleinian limit sets
  date: 2027-02-01
  status: live              # 'soon' la muestra atenuada, sin enlace
  fn: blaschke              # dibujo de la tarjeta
  embed: https://USUARIO.github.io/kleinian/
  description: Choose generators and watch the limit set appear.
```

Con `embed:` la herramienta aparece **dentro** de tu sitio, con tu menú arriba y un botón de pantalla completa. Si la herramienta vive en otro repo tuyo con GitHub Pages activado, su dirección es `https://USUARIO.github.io/NOMBRE-DEL-REPO/`. Si prefieres solo un enlace, usa `url:` en lugar de `embed:`.

## Escribir una nota (blog)

Crea un archivo en `src/content/notes/`, por ejemplo `mi-nota.md`:

```markdown
---
title: Title of the note
date: 2027-03-01
summary: One line for the list.
---

Text in Markdown, with $inline$ math and

$$ \int_\gamma f(z)\,dz = 2\pi i \sum \operatorname{Res}(f, a_k) $$
```

Para dejarla como borrador, agrega `draft: true`.

## Las imágenes de funciones complejas

Están en `src/scripts/functions.ts`. Cada entrada tiene un `id`, la fórmula en LaTeX (`tex`), la función en JavaScript (`f`) y la ventana visible (`view`). El banner de la portada elige una al azar en cada visita. Para las tarjetas, escribe el `id` en el campo `fn:`.

## Ver el sitio en tu computadora (opcional)

Instala [Node.js](https://nodejs.org) y, dentro de la carpeta del sitio, ejecuta:

```
npm install
npm run dev
```

Luego abre http://localhost:4321. Cada cambio que guardes se ve al instante.
