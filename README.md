# androidever.com

Free, browser-based tools for Android developers, designers and power users.

Eleven utilities — dp/px conversion, screen density, aspect ratio, ADB and fastboot command
builders, API level lookup, JSON → Kotlin, strings.xml escaping, colour conversion, Play Store
listing limits and battery charge time — plus About, Contact and Privacy pages.

## Stack

- **Astro 5** static build (no runtime framework, no backend)
- **nginx** container serving `dist/`
- **Coolify** app `androidever` on the Kriov VPS, domain `https://androidever.com`
- DNS on Cloudflare (A records → `191.215.35.143`, DNS-only so Traefik can issue Let's Encrypt certs)

## Local development

```bash
npm install
npm run dev      # http://localhost:4321
npm run build    # static output in dist/
npm run preview  # serve the built site
```

## Structure

```
src/data/tools.ts        tool registry (name, slug, category, description, keywords)
src/layouts/Base.astro   head/SEO/JSON-LD, header and footer
src/layouts/ToolPage.astro  tool page shell: intro, tool UI slot, how-to, FAQ, related links
src/pages/tools/*.astro  one page per tool; the interactivity is a <script> block per page
src/styles/global.css    design system (dark, Android green accent)
nginx.conf               static serving, www → apex redirect, 404 handling
```

Every tool runs entirely client-side. Nothing a visitor pastes is transmitted anywhere.

## Adding a tool

1. Add an entry to `src/data/tools.ts`.
2. Create `src/pages/tools/<slug>.astro` using `ToolPage` (pass `slug`, `intro`, `steps`, `faqs`).
3. Put the markup in the default slot and the logic in a `<script>` block.
4. `npm run build`, verify, commit, push — Coolify redeploys from `main`.

## Deployment

Push to `main` → GitHub webhook → Coolify builds the Dockerfile and swaps the container.
Canonical host is the apex; `www` 301s to it.

Operational detail lives in `execution-plan/2026-12-06-androidever-launch.md` and
`execution-plan/PROJECT-REGISTRY.json`.
