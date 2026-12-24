# NEXORA — Explore. Engineer. Evolve.

An independent AI innovation and technology platform combining an **AI Lab**, modular **AI Tools** prototype workbenches, a **Tech Explorer** editorial publication, and a structured **Research Archive**.

## Structure

- `src/types/content.ts` — CMS-ready TypeScript data schemas
- `src/data/` — Decoupled content registries (`media.ts`, `projects.ts`, `tools.ts`, `articles.ts`, `research.ts`, `site.ts`)
- `src/components/` — Reusable UI primitives, layout chrome, interactive silicon bus schematic, and overlays
- `src/pages/` — `Home`, `AI Lab`, `AI Tools`, `Tech Explorer`, `Research`, and `About`

## Local Development

```bash
npm install
npm run dev
```

## Production Build

```bash
npm run lint
npm run build
```
