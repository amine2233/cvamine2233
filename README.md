# cvamine2233

[![Views](https://hits.sh/github.com/amine2233/cvamine2233.svg?label=views&color=8b5cf6)](https://hits.sh/github.com/amine2233/cvamine2233/)
[![Deploy](https://github.com/amine2233/cvamine2233/actions/workflows/deploy.yml/badge.svg)](https://github.com/amine2233/cvamine2233/actions/workflows/deploy.yml)

Online CV of **Amine Bensalah**, Senior iOS/macOS/Backend Swift developer. A single static [Astro](https://astro.build) site, in French and English, deployed to GitHub Pages.

| Language | URL |
| --- | --- |
| 🇫🇷 Français | https://amine2233.github.io/cvamine2233/ |
| 🇬🇧 English | https://amine2233.github.io/cvamine2233/en/ |

## Features

- **Bilingual (FR/EN)** from one build: French at `/`, English at `/en/`, with `hreflang` alternates and a flag switch in the header.
- **Data-driven**: all content lives in [JSON Resume](https://jsonresume.org)-style files, with no copy in the components.
- **Open-source projects**: grouped project cards linking to every related public repository.
- **Command palette**: <kbd>Cmd</kbd> + <kbd>K</kbd> to open links or print the CV.
- **Print-friendly** layout (print to PDF from the browser) and light/dark/system themes.

## Project structure

```
src/
  data/
    cv.fr.json        French CV content
    cv.en.json        English CV content
  i18n/index.ts       Languages, getCV(lang), UI strings, assetUrl()
  components/
    CVPage.astro      Full page, rendered for a given language
    sections/         Hero, About, Experience, Projects, Skills, Education
  layouts/Layout.astro
  pages/
    index.astro       French page  (/cvamine2233/)
    en/index.astro    English page (/cvamine2233/en/)
public/               Avatar, favicon, themes
```

## Editing the CV

- **Content** (experience, projects, skills, education): edit `src/data/cv.fr.json` and `src/data/cv.en.json`. Keep both files in sync.
- **Interface labels** (section titles, "Show more", theme names…): edit the `ui` dictionary in `src/i18n/index.ts`.
- **A project** is an entry in `projects`. The optional `repos` list renders one link per repository:

```json
{
  "name": "Networking Middle",
  "isActive": true,
  "description": "A chain-of-responsibility networking layer…",
  "highlights": ["Swift: URLSession adapter", "Kotlin: Ktor module"],
  "url": "https://github.com/amine2233/swift-networking-middle",
  "github": "https://github.com/amine2233/swift-networking-middle",
  "repos": [
    { "name": "swift-networking-middle", "url": "https://github.com/amine2233/swift-networking-middle" },
    { "name": "kotlin-networking-middle", "url": "https://github.com/amine2233/kotlin-networking-middle" }
  ]
}
```

### Adding a language

1. Add the code to `languages` in `src/i18n/index.ts`, plus a `ui` entry and a `cvs` entry.
2. Create `src/data/cv.<lang>.json`.
3. Add `src/pages/<lang>/index.astro` rendering `<CVPage lang="<lang>" />`.

## Development

The toolchain and tasks are defined in [`mise.toml`](mise.toml), so you don't need to install Node.js yourself.

```bash
mise install        # install the pinned Node.js version
mise run dev        # dev server on http://localhost:4321/cvamine2233/
mise run build      # type-check + static build into dist/
mise run preview    # build, then serve dist/
mise run check      # type-check only
mise run format     # format with Prettier
mise tasks          # list all tasks
```

Every task installs dependencies first (`npm ci`), and skips it when `package-lock.json` hasn't changed.

Without mise, use Node.js 22 and run `npm ci` then `npm run dev` / `npm run build`.

## Deployment

The [deploy workflow](.github/workflows/deploy.yml) installs the toolchain with mise and runs `mise run build`, so CI and local builds use the same Node.js version and commands. Pull requests are built only; every push to `main` is built and published to GitHub Pages.

## Credits

Based on an Astro portfolio template by [Ariel](https://twitter.com/SmileSharks). See [LICENSE.txt](LICENSE.txt).
