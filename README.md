# MOBAL

Sitio de MOBAL, estudio de soluciones digitales. Next.js, TypeScript y Tailwind CSS.

## Cómo correrlo

    pnpm install
    pnpm dev

Otros comandos: `pnpm test`, `pnpm typecheck`, `pnpm build`.

## Publicar en Cloudflare

El sitio se genera estático en `out/` y se sirve con Workers (`wrangler.jsonc`).

- Desde GitHub: Cloudflare compila con `pnpm build` y publica con `npx wrangler deploy`.
- Desde la compu: `pnpm run deploy`.

Los encabezados de seguridad están en `public/_headers`.

## Estructura

    src/
      app/          layout, página y estilos globales
      features/     una carpeta por sección
      shared/       lo que usan varias secciones

Dentro de cada sección:

- `components/`: solo pintan.
- `hooks/`: estado e interacción.
- `domain/`: cálculos y validaciones puras, con pruebas.
- `content/`: textos en español e inglés.

## Dónde cambiar cada cosa

| Qué | Dónde |
| --- | --- |
| Colores, sombras y estilo sticker | `src/app/globals.css` |
| Letras | `src/app/layout.tsx` |
| WhatsApp y correo | `src/shared/config/contact.ts` |
| Proyectos | `src/features/proyectos/content/projects.ts` |
| Piezas y plazos del cotizador | `src/features/cotizador/content/plan.ts` |
| Textos de una sección | `src/features/<sección>/content/` |

## Forma de trabajo

Una rama por feature y Pull Request a `main`.
