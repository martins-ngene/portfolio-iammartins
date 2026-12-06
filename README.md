# iammartins.com

Portfolio of Martins Ngene, senior full stack engineer.

White or black (follows the visitor's system theme, with a toggle), orange and black accents, and motion built from Linux, networking and engineering ideas: a boot-log preloader, a dithered globe routing packets out of Lagos with live measurement call-outs, a pinned invoice-pipeline diagram where manual hours fall to zero as you scroll, a pinned network stack a packet drops through, a `git log` that draws itself, stacked project cards and a working terminal.

## Stack

- Next.js 16 (App Router), fully static output
- React 19, TypeScript, Tailwind CSS v4
- Self-hosted JetBrains Mono variable (display headlines + labels) and Archivo variable (body text)
- GSAP (ScrollTrigger, SplitText, DrawSVG, MotionPath, ScrambleText) + Lenis smooth scroll, loaded after first paint from `lib/motion.ts`
- Canvas globe with a real coastline mask (`lib/land-mask.ts`, Natural Earth 110m)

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

- All routes prerender as static HTML. Motion code is code-split and loaded on idle.
- The globe caps device pixel ratio at 2, pauses off-screen and in background tabs. With `prefers-reduced-motion`, there is no preloader, smooth scroll or loops; every section shows its end state.
- Metadata, Open Graph image, sitemap, robots, web manifest and JSON-LD (`WebSite`, `ProfilePage`, `Person`) are generated from `app/`.
- Design tokens (colour, Material 3 motion easing, shape scale, state layers) are in `app/globals.css`.
