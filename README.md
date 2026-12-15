# Portafolio de José Basualto

Sitio personal publicado en **https://josebasualto06.github.io**

## Dónde se edita cada cosa

| Qué quieres cambiar | Archivo |
| --- | --- |
| Nombre, subtítulo, texto de portada, botones, habilidades, menú y redes | `src/data/site-config.ts` |
| Tu foto | `src/assets/images/avatar.jpg` (reemplázala por una tuya, mismo nombre) |
| Proyectos (uno por archivo) | `src/content/projects/*.md` |
| Página de contacto | `src/content/pages/contact.md` |
| Colores | `src/styles/global.css` |
| Fondo animado de constelación | `src/components/Constellation.astro` |

Para agregar un proyecto, copia uno de los archivos de `src/content/projects/`, cámbiale el nombre y edita su contenido. Con `isFeatured: true` aparece también en la portada.

## Verlo en tu computador

Requiere Node.js 22 o superior.

```bash
npm install
npm run dev
```

Abre http://localhost:4321

## Publicación

Cada `git push` a la rama `main` publica el sitio automáticamente con GitHub Actions (`.github/workflows/deploy.yml`).

## Créditos

Basado en el tema [Dante](https://github.com/JustGoodUI/dante-astro-theme) de justgoodui.com, hecho con Astro y Tailwind CSS. Licencia GPL-3.0 (ver `LICENSE`).
