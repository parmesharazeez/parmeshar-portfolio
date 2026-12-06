# Parmeshar — Portfolio

The personal portfolio of **Parmeshar Azeez Singh Bawa**: a home for my web projects, hackathon builds, and work across technology and marketing.

**[Visit the live portfolio](https://parmeshar.vercel.app/)** · [GitHub profile](https://github.com/parmesharazeez) · [LinkedIn](https://www.linkedin.com/in/parmeshar/)

## Stack

- **Next.js 16** and **React 19**
- **TypeScript**
- **Tailwind CSS 4**
- **Lenis** for smooth scrolling
- **ESLint** for linting

Exact dependency versions are recorded in `package.json` and `package-lock.json`.

## Run locally

With Node.js and npm installed, clone the repository and install the locked dependencies:

```sh
git clone https://github.com/parmesharazeez/parmeshar-portfolio.git
cd parmeshar-portfolio
npm ci
npm run dev
```

Open [localhost:3000](http://localhost:3000). The development server reloads as you edit the source.

## Available commands

| Command | Purpose |
| --- | --- |
| `npm run dev` | Start the Next.js development server. |
| `npm run lint` | Run ESLint. |
| `npm run build` | Create a production build. |
| `npm start` | Serve the production build locally; run `npm run build` first. |

## Project structure

| Path | Purpose |
| --- | --- |
| `src/app/` | Application routes, layout, and app-level files. |
| `src/components/` | UI components. |
| `src/data/` | Content and data modules. |
| `public/` | Static assets. |
| `next.config.ts` | Next.js configuration. |
| `eslint.config.mjs` | Lint configuration. |
| `AGENTS.md` | Guidance for coding agents working in this repository. |

## Before publishing changes

1. Run `npm run lint` and `npm run build`.
2. Preview with `npm start`.
3. Check the changed sections on desktop and mobile, including navigation and external links.

For framework changes, follow `AGENTS.md` and consult the documentation bundled with the installed Next.js version.

## Contact

For project enquiries or collaboration, [connect with me on LinkedIn](https://www.linkedin.com/in/parmeshar/).
