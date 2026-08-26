# JhEdLp.github.io

Sitio web académico/personal de Jhon Edinson López Durán (PhD student, UIS / grupo HDSP), publicado con GitHub Pages. Sitio estático puro: sin framework, sin build step para el sitio en sí.

## Estructura

- `index.html`, `about.html`, `publications.html`, `projects.html`, `talks.html`, `education.html`, `contact.html` — páginas del sitio.
  - `publications.html` es la única fuente de verdad de papers (journals + conference papers + preprints, cada uno con badge de tipo). Papers de conferencia NO van en `talks.html`.
  - `talks.html` (antes `conferences.html`) es solo charlas invitadas, seminarios y conference service — no papers.
  - `projects.html` (antes `research.html`) son las tarjetas de proyecto; un proyecto con página propia vive en `projects/<slug>/` (ver `projects/sga/`) y se enlaza desde su tarjeta.
- `css/style.css` — hoja de estilos única.
- `js/main.js` — menú móvil, scroll effects, animaciones.
- `images/` — assets del sitio.
- `files/Jhon_Lopez_CV.pdf` — CV descargable, enlazado desde `index.html` y `contact.html`.
- `projects/sga/` — página dedicada del proyecto SGA (ver su propio nav/footer con estilo alineado al sitio principal).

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
