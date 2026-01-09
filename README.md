# Safety Library

A multilingual template library for workplace safety checklists and procedures. Built with Astro and Pagefind for fast, searchable access to safety resources.

## Features

- 🌍 **Multilingual support** — English, Spanish, and Arabic with regional variants (India, Mexico, UAE)
- 🔍 **Full-text search** — Powered by Pagefind for instant, client-side search
- 📝 **Markdown templates** — Easy-to-edit checklists and procedures
- 🎨 **Responsive design** — Works on desktop and mobile

## Supported Locales

| Locale   | Language            |
| :------- | :------------------ |
| `en`     | English (Global)    |
| `en-in`  | English (India)     |
| `es`     | Spanish (Global)    |
| `es-mx`  | Spanish (Mexico)    |
| `ar`     | Arabic (Global)     |
| `ar-ae`  | Arabic (UAE)        |

## Project Structure

```
src/
├── components/        # Astro components (Hero, Search, TemplateCard, etc.)
├── content/
│   └── templates/     # Markdown templates organized by locale
│       ├── en/
│       ├── es/
│       └── ar/
├── i18n/              # Internationalization config and utilities
├── locales/           # UI translation JSON files
├── layouts/           # Page layouts
├── pages/             # Route pages
└── styles/            # Global CSS
```

## Adding a New Template

1. Create a Markdown file in `src/content/templates/{locale}/`:

```markdown
---
title: "Your Template Title"
description: "Brief description of the template"
category: "Retail"
author: "Your Name"
coverImage: "/assets/your-image.jpg"
featured: false
---

Your template content here...
```

2. To support multiple languages, create the same file in each locale folder.

## Commands

| Command           | Action                                      |
| :---------------- | :------------------------------------------ |
| `npm install`     | Install dependencies                        |
| `npm run dev`     | Start dev server at `localhost:4321`        |
| `npm run build`   | Build for production and generate search index |
| `npm run preview` | Preview the production build locally        |

## Tech Stack

- [Astro](https://astro.build) — Static site generator
- [Pagefind](https://pagefind.app) — Static search library
- [astro-icon](https://github.com/natemoo-re/astro-icon) — Icon integration
