# iammartins.com

Portfolio of Martins Ngene, senior full stack engineer.

The design is a cyanotype blueprint of a running system. The hero is a live network topology on a canvas: packets route between hosts, sometimes drop and retransmit, and the visitor's pointer joins the network as a host. The rest of the page uses the same vocabulary: a `git log --graph` work history, project schematics, an encapsulation-style stack and a small working terminal.

## Stack

- Next.js 16 (App Router), fully static output
- React 19, TypeScript, Tailwind CSS v4
- Self-hosted IBM Plex (one variable file covers body and condensed display)
- No animation libraries: canvas, CSS scroll-driven animations and native `<details>`

## Editing content

Everything the site says lives in `lib/content.ts`. Components only lay it out.

## Commands

```bash
npm install
npm run dev        # http://localhost:3000
npm run build      # static production build
npm run typecheck
```

## Performance and SEO notes

- All routes prerender as static HTML. The only client components are the header, hero canvas, principle tabs, terminal and copy button.
- The canvas starts after first paint, caps device pixel ratio at 2, pauses off-screen and in background tabs, and draws a still frame for `prefers-reduced-motion`.
- Metadata, Open Graph image, sitemap, robots, web manifest and JSON-LD (`WebSite`, `ProfilePage`, `Person`) are generated from `app/`.
- Design tokens (colour, Material 3 motion easing, shape scale, state layers) are in `app/globals.css`.
