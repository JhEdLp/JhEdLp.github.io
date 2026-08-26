# JhEdLp.github.io

Sitio web académico/personal de Jhon Edinson López Durán (PhD student, UIS / grupo HDSP), publicado con GitHub Pages. Sitio estático puro: sin framework, sin build step para el sitio en sí.

## Estructura

- `index.html`, `about.html`, `publications.html`, `research.html`, `conferences.html`, `education.html`, `contact.html` — páginas del sitio.
- `css/style.css` — hoja de estilos única.
- `js/main.js` — menú móvil, scroll effects, animaciones.
- `images/` — assets del sitio.
- `files/Jhon_Lopez_CV.pdf` — CV descargable, enlazado desde `index.html` y `contact.html`.

## Generación del CV

El PDF en `files/Jhon_Lopez_CV.pdf` se genera con el script Node.js en `scripts/generate-cv.js` (usa la librería `docx` + LibreOffice para convertir a PDF):

```bash
cd scripts
npm install
npm run build   # genera el .docx, lo convierte a PDF y lo copia a files/Jhon_Lopez_CV.pdf
```

**Nota:** `Jhon_Lopez_CV.yaml` en la raíz es una fuente de CV en formato [RenderCV](https://docs.rendercv.com), pero actualmente **no** es la fuente del PDF publicado — el PDF real se genera desde `scripts/generate-cv.js`. Si se edita el CV, hay que decidir cuál de las dos fuentes es la autoritativa (o mantener ambas sincronizadas manualmente).

## Convenciones

- No commitear `node_modules/`, `*.docx` intermedios, ni `package-lock.json` de `scripts/` (ver `.gitignore`).
- No crear archivos de documentación/README adicionales salvo que se pida explícitamente.
