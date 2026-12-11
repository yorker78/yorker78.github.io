# billyyork.com

My portfolio site: the projects I've built, where I've worked, and my resume.

Built with React, TypeScript, Vite, and [BeerCSS](https://www.beercss.com/), a Material Design 3 CSS framework. Skill icons come from [Devicon](https://devicon.dev/).

## Running it

Needs a current LTS release of Node (see `.nvmrc`).

```bash
npm install
npm run dev      # local dev server
npm run build    # type-check and build to dist/
npm run lint
npm run format   # prettier check
```

## Adding a project

Each project card is a markdown file in [`src/assets/data/projects/`](src/assets/data/projects). Copy [`_template.md`](src/assets/data/projects/_template.md), which documents every field. The number at the start of the filename sets its position on the page (the first 6 show by default, the rest behind "Show more projects"; `FEATURED` in `src/pages/Projects.tsx`), and files starting with `_` are skipped.

The frontmatter is parsed by a small parser in [`src/utils/frontmatter.ts`](src/utils/frontmatter.ts) rather than a full YAML library, so keep the `skills` list on one line. Every skill must also be in [`skills.json`](src/assets/data/skills.json). Cards marked `draft: true` show up in `npm run dev` but not in a build.

## Where files go

- **`public/`** holds files referenced by a path in a string, such as images in markdown, JSON, or `src=`, and the resume PDF. They're copied into the build unchanged and never checked, so a wrong path only shows up as a broken image in the browser.
- **`src/assets/`** holds files the code `import`s: the theme colors, `skills.json`, `work.json`, and the project markdown. They're bundled, and a wrong path fails the build.

## Skill icons

Most icons come from Devicon. Icons Devicon doesn't have are images in `public/assets/img/` with a matching `ndevicon-*` rule in [`App.css`](src/App.css). A skill whose icon is too dark to see in dark mode gets `"darkInvert": true` in `skills.json`.
