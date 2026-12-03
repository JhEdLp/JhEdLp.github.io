# JhEdLp.github.io

Sitio web académico/personal de Jhon Edinson Lopez Duran (PhD student, UIS / grupo HDSP), publicado con GitHub Pages. Sitio estático puro: sin framework, sin build step para el sitio en sí.

## Estructura

- `index.html` — homepage con casi todo el contenido: hero, highlights, selected research, news, experiencia/educación, awards y service. Diseñado para reclutadores de industria (research roles) y lectores académicos.
- `projects.html` (label "Research" en el nav) — tarjetas de proyecto con figura del paper; un proyecto con página propia vive en `projects/<slug>/` (ver `projects/sga/`).
- `publications.html` — única fuente de verdad de papers (journal, conference, workshop, preprint, under review), agrupados por año; barra azul = primer autor.
- `about.html`, `education.html`, `talks.html`, `contact.html` — solo redirects a secciones de `index.html` (se mantienen para no romper enlaces viejos).
- Nav en todas las páginas: Home · Research · Publications · CV (PDF). Tema claro/oscuro vía `data-theme` en `<html>` (script inline en `<head>` + `js/main.js`, clave `theme` en localStorage).
- `css/style.css` — hoja de estilos única.
- `js/main.js` — toggle de tema, menú móvil, link activo del nav.
- `images/` — assets del sitio; `images/research/` tiene las figuras de los papers usadas en las tarjetas.
- `files/Jhon_Lopez_CV.pdf` — CV descargable, enlazado desde el nav (CV) y el hero de `index.html`.
- `projects/sga/` — página dedicada del proyecto SGA (ver su propio nav/footer con estilo alineado al sitio principal).

## Generación de páginas

`index.html`, `projects.html`, `publications.html` y los redirects (`about/education/talks/contact.html`) se generan con `python3 scripts/build_pages.py`. **Editar el contenido en ese script y re-ejecutarlo**; editar esos HTML a mano se pierde en la siguiente generación. Las páginas `projects/<slug>/index.html` se editan a mano. El script también genera `sitemap.xml` (incluye cada `projects/<slug>/`) y pone la fecha "Last updated" del footer automáticamente. `images/og.png` (1200×630) es la imagen para compartir en redes de la home, Research y Publications; si cambian los venues destacados, regenerarla.

## Reglas de contenido

- El sitio está en inglés: el nombre va sin tildes ("Jhon Edinson Lopez Duran"), también en el CV.
- DepthShield se publicó en IEEE TPAMI (early access, nov 2026, doi:10.1109/TPAMI.2026.3750903, https://ieeexplore.ieee.org/document/11777669). Cuando salga con volumen/número, actualizar la referencia en `scripts/build_pages.py` y `scripts/generate-cv.js`.
- Solo datos verificados (arXiv, CVF, Scholar, el CV real). Si un dato no se puede verificar, preguntar a Jhon.
- La página de CVPR 2024 (`projects/privacy-optics/`) usa solo resultados de CelebA-HQ; no publicar capturas de laboratorio/videos con personas reales sin permiso.

## Deploy

- Push solo cuando Jhon lo indique. No hacer cambios de configuración/deploy no pedidos (p. ej. `.nojekyll`).
- El repo es privado y el sitio público; GitHub Pages despliega con el workflow automático "pages build and deployment" en cada push a `main`. Si no se actualiza, revisar primero githubstatus.com (el 2026-10-05 hubo una caída de Actions).

## Generación del CV

El PDF en `files/Jhon_Lopez_CV.pdf` se genera con el script Node.js en `scripts/generate-cv.js` (usa la librería `docx` + LibreOffice para convertir a PDF):

```bash
cd scripts
npm install
npm run build   # genera el .docx, lo convierte a PDF y lo copia a files/Jhon_Lopez_CV.pdf
```

**Nota:** `Jhon_Lopez_CV.yaml` en la raíz es la plantilla de ejemplo sin llenar de [RenderCV](https://docs.rendercv.com) (datos falsos tipo "John Doe", NVIDIA/Google DeepMind, etc. — solo el header con nombre/email/teléfono es real). No es una fuente de datos válida — ignorarla al verificar contenido del CV o del sitio. La fuente real es `scripts/generate-cv.js`.

## Convenciones

- No commitear `node_modules/`, `*.docx` intermedios, ni `package-lock.json` de `scripts/` (ver `.gitignore`).
- No crear archivos de documentación/README adicionales salvo que se pida explícitamente.
