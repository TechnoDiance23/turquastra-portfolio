# Mehmet Timur AKGÜL · Developer Portfolio

Games in development, open-source software and data, and the AI-assisted engineering workflow behind them.

**Website:** https://technodiance23.github.io/turquastra-portfolio/ · **GitHub:** [TechnoDiance23](https://github.com/TechnoDiance23)

Project figures and statuses on this page were checked on **14 December 2026**. Upstream contribution statuses were updated on **29 December 2026**.

## Profile

Mehmet Timur AKGÜL is an independent founder and product developer from Türkiye. He works as:

- **Founder:** owns the idea, the direction and the decisions of each project.
- **Product developer:** writes the specifications, designs the systems and reviews every result.
- **AI development lead:** runs a team of AI coding agents, their rules, their review loop and their test gates.

Most of the code in these projects is written by AI coding agents working under his direction. Nothing here is presented as hand-written by him when an agent wrote it. Commit histories record which agent took part in each change.

## Projects in development (private repositories)

Source code, assets and unannounced design stay private. Status reflects the repositories and project records.

| Project | Status | What it is | Technology |
|---|---|---|---|
| **Morningfall** | Active, vertical slice | 3D action roguelite with automatic attacks and large enemy waves, for Windows and Android | Unity 6 (URP), C# |
| **Hegomonica** | Preparing for closed beta. No date announced yet. | Persistent multiplayer browser strategy game on a real-world map, where players run every state | TypeScript, Node.js, SQLite, Rust/WebAssembly, Capacitor |
| **Closing Bell: Exchange Tycoon** | Prototype, paused | Single-player stock-market game from an Istanbul bedroom to New York | Unity 6, C# |
| **Dominion of Hegemons** | Prototype | Single-player grand strategy (1774 to 1991 and beyond) with a debating parliament | C++20, SDL3, Vulkan, Lua |
| **Kül Fermanı** | Early prototype, on hold | 2.5D pixel-art story action game | Unity 6, C# |

<p>
<img src="site/assets/img/morningfall-normal.webp" width="49%" alt="Morningfall work-in-progress capture">
<img src="site/assets/img/closingbell-kadikoy.webp" width="49%" alt="Closing Bell prototype: Istanbul street at night">
<img src="site/assets/img/dominion-parliament.webp" width="49%" alt="Dominion of Hegemons parliament panel">
<img src="site/assets/img/hegomonica-banner.webp" width="49%" alt="Hegomonica key art">
</p>

Details on each project, including what is built and what is not, are on the [website](https://technodiance23.github.io/turquastra-portfolio/#projects).

## Open source

| Project | Licence | Summary |
|---|---|---|
| [Turquastra Atlas](https://github.com/TechnoDiance23/turquastra-atlas) ([demo](https://technodiance23.github.io/turquastra-atlas/)) | AGPL-3.0-only, commercial licence available | Geospatial engine: region meshes, WebGL2 map and globe, region queries, terrain shading, server tiles; Rust and WebAssembly with TypeScript fallbacks |
| [Turquastra World Data](https://github.com/TechnoDiance23/turquastra-world-data) | Code AGPL-3.0-only; data keeps each source's licence | Provenance-checked boundaries, adjacency, terrain, relief, satellite and water layers with a reproducible pipeline |
| [InDesign MCP](https://github.com/TechnoDiance23/indesign-mcp) | MIT | Local MCP server that lets AI clients build editable Adobe InDesign documents on Windows (unofficial) |
| [League of Nations Bot](https://github.com/TechnoDiance23/league-of-nations-bot) | MIT | Discord bot for diplomatic role-play communities |

### Selected upstream contributions

**Accepted upstream: Hermes Agent.** Contributed a reliability fix that preserves RPC responses containing unpaired Unicode surrogates and prevents the local execution RPC server from failing during encoding. The change landed in upstream main on 25 December 2026 via [PR #176115](https://github.com/NousResearch/hermes-agent/pull/176115), with [authorship retained](https://github.com/NousResearch/hermes-agent/commit/ac9030d28c02c686316e722371718ca9928eaf21). The [original PR #168910](https://github.com/NousResearch/hermes-agent/pull/168910) was [closed by the maintainer because the work had landed](https://github.com/NousResearch/hermes-agent/pull/168910#issuecomment-8166077137).

Of the six selected pull requests, three remain open, one contribution landed through a separate upstream PR, and two were closed without merging.

| Project | Pull request | Status |
|---|---|---|
| Hermes Agent | [#168910](https://github.com/NousResearch/hermes-agent/pull/168910) | Landed via #176115 |
| Hermes Agent | [#168884](https://github.com/NousResearch/hermes-agent/pull/168884) | Open |
| Hermes Agent | [#168916](https://github.com/NousResearch/hermes-agent/pull/168916) | Open |
| Hermes Agent | [#168741](https://github.com/NousResearch/hermes-agent/pull/168741) | Open |
| openEO Python Client | [#1001](https://github.com/Open-EO/openeo-python-client/pull/1001) | Closed without merging |
| openEO Python Client | [#1002](https://github.com/Open-EO/openeo-python-client/pull/1002) | Closed without merging |

The original pull requests disclose AI assistance.

## AI-assisted engineering

| Tool or practice | Status |
|---|---|
| Claude and Claude Code (Anthropic) | In use: main implementation and review agent |
| OpenAI Codex | In use: implementation agent |
| Gemini (Google), through Antigravity | In use, occasionally |
| Grok (xAI) | In use (Hegomonica) |
| Grok Build | In use |
| Hermes Agent (open source) | In use |
| MCP integrations: Playwright, Unity, Blender, InDesign MCP | In use |
| Containerised agent workspace on a rented server | In use |
| GitHub branches, pull requests and CI | In use (CI on the public repositories) |
| Central knowledge base with dated work records | In use |
| Automated tests and quality audits | In use |
| Shared agent work-log protocol | Being rolled out |

## Development statistics

| Project | Visibility | Commits | Tests defined in source |
|---|---|---|---|
| Hegomonica | Private | 3,274 (356 pull requests) | ~2,530 + 292 Rust |
| Dominion of Hegemons | Private | 153 | 8 CTest suites, ~590 assertions |
| Closing Bell | Private | 94 | ~150 |
| Morningfall | Private | 35 | 7 |
| Kül Fermanı | Private | 5 | automated play-test bot |
| Turquastra Atlas | Public | 13 | 53 Rust + 49 TypeScript |
| Turquastra World Data | Public | 12 | 47 |
| InDesign MCP | Public | 21 | ~90 |
| League of Nations Bot | Public | 15 | 68 |

Test figures count test cases defined in source code, not the results of one run. Private figures cannot be checked from outside and are reported as counted.

## About this repository

- `site/` is the static website, deployed with GitHub Actions to GitHub Pages. It loads no external fonts, scripts or trackers.
- The site code is MIT-licensed (see `LICENSE`). Project descriptions, game screenshots and artwork are all rights reserved.
- Product names such as Claude, Codex, Gemini, Grok, Adobe InDesign and Discord belong to their owners. Mentioning them describes tools that were used and does not mean any affiliation, partnership or endorsement.

Developed by Mehmet Timur AKGÜL with AI-assisted tooling, including Claude (Anthropic) and OpenAI Codex.
