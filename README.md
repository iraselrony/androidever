# androidever

[![Build](https://github.com/iraselrony/androidever/actions/workflows/build.yml/badge.svg)](https://github.com/iraselrony/androidever/actions/workflows/build.yml)
[![License: MIT](https://img.shields.io/badge/license-MIT-3ddc84.svg)](LICENSE)
[![Live site](https://img.shields.io/badge/live-androidever.com-3ddc84.svg)](https://androidever.com)

**Free, open-source, browser-based tools for Android developers, designers and power users.**

👉 **Use it:** [androidever.com](https://androidever.com)

Every tool is a single static page. Nothing you paste is uploaded — all calculations and command
generation run in your browser, and the site keeps working offline once loaded.

## Tools

| Category | Tool | What it does |
|---|---|---|
| Design | [dp ⇄ px converter](https://androidever.com/tools/dp-px-converter/) | Exact Android density conversion for any DPI bucket |
| Design | [Screen density calculator](https://androidever.com/tools/screen-density-calculator/) | Resolution + diagonal → DPI, density bucket, width in dp |
| Design | [Aspect ratio calculator](https://androidever.com/tools/aspect-ratio-calculator/) | Simplify ratios and scale to a target width |
| Design | [Color to Android XML](https://androidever.com/tools/color-to-android-xml/) | Hex → `colors.xml`, Compose `Color`, contrast ratio |
| Design | [Battery charge time calculator](https://androidever.com/tools/battery-charge-calculator/) | Charge-time estimate with efficiency and CV taper |
| ADB & Fastboot | [ADB command builder](https://androidever.com/tools/adb-command-builder/) | install, logcat, screencap, reverse, grant and more |
| ADB & Fastboot | [Fastboot command builder](https://androidever.com/tools/fastboot-command-builder/) | flash, boot, unlock, getvar — with safety notes |
| Development | [API level lookup](https://androidever.com/tools/android-api-level-lookup/) | Android versions, API levels and codenames |
| Development | [JSON → Kotlin data class](https://androidever.com/tools/json-to-kotlin/) | Nested data classes with kotlinx.serialization |
| Development | [strings.xml escaper](https://androidever.com/tools/strings-xml-escaper/) | Safe escaping for Android string resources |
| Publishing | [Keystore & signing commands](https://androidever.com/tools/keystore-signing-commands/) | keytool / apksigner / zipalign, SHA-1 & SHA-256 for Firebase |
| Publishing | [Play Store listing checker](https://androidever.com/tools/play-store-listing-checker/) | Title and description character limits |

Missing something you look up every week? [Request a tool](https://github.com/iraselrony/androidever/issues/new?template=tool_request.yml).

## Run it locally

Requires Node.js 20+.

```bash
git clone https://github.com/iraselrony/androidever.git
cd androidever
npm install
npm run dev        # http://localhost:4321
```

```bash
npm run build      # static output in dist/
npm run preview    # serve the built site
npm run check      # build + verify every registered tool has a page
```

### Self-host with Docker

```bash
docker build -t androidever .
docker run -p 8080:80 androidever   # http://localhost:8080
```

The image is a two-stage build: Node builds the static site, nginx serves `dist/`.

## Project structure

```
src/data/tools.ts           tool registry (name, slug, category, description, keywords)
src/layouts/Base.astro      head/SEO/JSON-LD, header and footer
src/layouts/ToolPage.astro  tool page shell: intro, tool UI slot, how-to, FAQ, related links
src/pages/tools/*.astro     one page per tool; interactivity is a <script> block per page
src/styles/global.css       design system (dark, Android green accent)
scripts/check-tools.mjs     CI check: registry and pages stay in sync
nginx.conf                  static serving, www → apex redirect, 404 handling
```

Stack: [Astro 5](https://astro.build) static build, no runtime framework, no backend, no tracking of tool input.

## Contributing

Bug reports, data corrections and new tools are welcome. Most new tools are one registry entry
plus one `.astro` file — see [CONTRIBUTING.md](CONTRIBUTING.md).

- 🐞 [Report a wrong result](https://github.com/iraselrony/androidever/issues/new?template=bug_report.yml)
- 📚 [Fix outdated data](https://github.com/iraselrony/androidever/issues/new?template=data_correction.yml) (new Android version, Play limit change)
- 💡 [Suggest a tool](https://github.com/iraselrony/androidever/issues/new?template=tool_request.yml)

## License

[MIT](LICENSE) © Rasel and androidever contributors.
