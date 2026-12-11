# 🌐 zer0sh // SRE & Systems Portfolio

Portfolio personal de **Steven ML (`zer0sh`)** construido con React y Tailwind CSS, enfocado en ingeniería de sistemas, confiabilidad (SRE), automatización Linux y documentación técnica.

---

## ✨ Características principales

- **Diseño Dark Telemetry:** paleta `#07080b` / `#0c0e14` con acentos `#10b981` y tipografía `Space Grotesk` + monoespaciada. Incluye guía de estilos en `/style-guide.html`.
- **Bilingüe (`EN` / `ES`):** soporte completo de idioma con rutas `/#/en` y `/#/es`.
- **Topología SRE interactiva:** diagrama SVG animado con filtro por ruta (Preventiva / Incidente) e inspector de nodos y herramientas (`SreFlowDiagram`).
- **Featured Projects:** proyectos organizados en lotes con vista de *Preview*, *Topology*, *Specs* y visor de `README` en modal (`criolle-pill`, `k3s-lab`, `universal-appimage-installer`, `sunim-tui`, `zer0sh-site-health-monitor`, `gh-runner-selfhosted-docker`, `cms-local-envs`, `dotfiles`).
- **Terminal interactivo y atajos:** modal tipo terminal (`whoami`, `uptime`, etc.), minimapa de secciones y navegación con teclado.
- **Secciones adicionales:** Blog técnico en Markdown (`/#/blog`), Galería de Landings (`/#/landings`) y constructor de CV (`/cv`).

---

## 🚀 Tecnologías

- **Frontend:** React 18, React Router DOM 7 (`HashRouter`), Tailwind CSS 3 (`@tailwindcss/typography`)
- **Blog / Markdown:** `react-markdown`, `remark-gfm`, `yaml`
- **Build & Tooling:** `react-scripts`, Node.js (>= 18), Makefile, Python (Pillow para OG image)
- **CI/CD & Hosting:** GitHub Actions + GitHub Pages

---

## ⚙️ Instalación

Clona el repositorio e instala las dependencias:

```bash
git clone https://github.com/zer0sh/zer0-sh.github.io.git
cd zer0-sh.github.io
npm install
```

---

## ▶️ Ejecutar en desarrollo

```bash
npm start
# o usando Makefile (inyecta tag y commit de build):
make dev
```

La aplicación estará disponible en `http://localhost:3000`.

---

## 🏗️ Build para producción

```bash
npm run build
# o usando Makefile:
make build
```

Antes de compilar, `prebuild` ejecuta automáticamente `npm run generate-index` para actualizar `public/blog-posts/index.json`. La salida se genera en `/build`.

---

## 🌍 Deploy (GitHub Pages)

El proyecto se despliega automáticamente mediante GitHub Actions al hacer push a `main`, publicando el resultado en la rama `gh-pages`.

Se usa `HashRouter` para compatibilidad con rutas en GitHub Pages (por ejemplo, `https://zer0sh.github.io/#/es`).

---

## 📝 Blog

Los artículos viven en `public/blog-posts/` como archivos Markdown con frontmatter YAML y se renderizan con `react-markdown` + `remark-gfm`.

### Crear un post nuevo

```bash
npm run new-post
```

### Estructura de un post

```markdown
---
title: "Título del post"
date: "2026-05-08"
category: "DevOps"
excerpt: "Breve descripción para la lista"
coverImage: "/blog-posts/images/portada.jpg"   # opcional
coverAlt: "Descripción de la portada"            # opcional
---

Contenido del post en Markdown.
```

### Generar el índice manualmente

```bash
npm run generate-index
```

---

## 🛠️ Scripts disponibles (`scripts/`)

- `generate-index.js`: genera `public/blog-posts/index.json` a partir de los posts en Markdown.
- `generate-post.js`: asistente CLI interactivo para crear nuevos artículos.
- `generate-version.js`: obtiene versión/tag de build usado por el `Makefile`.
- `generate-og-image.py`: regenera `public/images/og-preview.png`.
- `generate-terminal-svg.js`: utilidad para generar ilustraciones SVG estilo terminal para artículos.

---

## 📦 Estructura

```text
├── public/
│   ├── blog-posts/       # Artículos Markdown e index.json
│   ├── cv/               # Constructor de CV (/cv)
│   ├── images/           # Avatar, OG preview y capturas de proyectos
│   ├── index.html
│   └── style-guide.html  # Guía de estilos HTML
├── scripts/              # Generadores de índice, posts, versión y assets
└── src/
    ├── components/       # Hero, About, SreFlowDiagram, Projects, Blog, Contact, Footer, Modals
    ├── context/          # LanguageContext (EN/ES) y ThemeContext
    ├── data/             # Datos estáticos (landings, etc.)
    ├── icons/            # Iconos SVG
    ├── pages/            # Home, Blog, Landings (+ demos) y NotFound
    ├── App.jsx
    ├── index.css
    └── index.jsx
```

---

## ✨ Autor

**Steven ML** (`zer0sh`)
