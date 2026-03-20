# Parameter Golf Research Garden

This repo contains the Quartz-based research garden published at:

- [golf.agustif.com](https://golf.agustif.com)

It is the standalone source repository for the site content, layout, and Quartz
configuration.

## What is inside

- `content/`
  - the notes and knowledge base content
- `quartz/`
  - the Quartz framework source used by the site
- `quartz.config.ts`
  - site configuration
- `quartz.layout.ts`
  - layout and footer/header component composition

## Local development

Install dependencies:

```bash
npm install
```

Run the docs/dev server:

```bash
npm run docs
```

Run checks:

```bash
npm run check
npm test
```

## GitHub source link

The live site footer includes a `Site Source` link pointing back to this repo:

- [agustif/parameter-golf-research-garden](https://github.com/agustif/parameter-golf-research-garden)

## Upstream note

This project is based on Quartz v4:

- [jackyzha0/quartz](https://github.com/jackyzha0/quartz)
