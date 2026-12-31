# Changelog

All notable changes to this project will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.1.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

(Node.js support requirements have sometimes increased in minor or patch releases.)

Entries are drafted with LLM assistance via [Chagent](https://github.com/kitschpatrol/chagent).

## [2.1.5] - 2026-12-31

### Changed

- Cache SvelteKit’s hashed assets under `/_app/immutable/` for one year with immutable cache headers.

### Fixed

- Serve the error page for unknown URLs on Cloudflare and preserve the prerendered home page by writing the fallback to `404.html`.

### Documentation

- Document the static build output, Cloudflare deployment configuration, and `pnpm exec cf deploy ./build --dry-run` verification command.

### Maintenance

- Regenerate package metadata alongside the changelog during `pnpm release` and push commits and tags after deployment succeeds.
- Replace the custom `version.json` generation script and its dependencies with the `unplugin-metascope` Vite plugin.
- Check build output against Cloudflare Workers paid-tier limits with `mtow` during `pnpm build`.
- Migrate Cloudflare deployment from Wrangler to `cf deploy ./build` and `cloudflare.config.ts`.
- Remove the Wrangler-based `preview-server` script and run `poptab` before Vite starts `pnpm preview`.
- Refresh build and content-generation dependencies, including `string-strip-html` 14, `node-html-parser`, `html-minifier`, and PostCSS.
- Upgrade contributor tooling to pnpm 12.31.0, shared-config 8.16, and `chagent` 0.11, and update pnpm audit settings and dependency overrides for glob 15 and ESLint 10.
- Remove unused dependencies and lint exceptions, simplify TypeScript annotations across components and content scripts, and clarify the emoji test fixtures.
- Use `git merge-base --is-ancestor` to verify release tags against the default branch and refresh GitHub Actions for CI, releases, repository metadata, and dependency updates.

## [2.1.4] - 2026-12-02

### Changed

- Refresh the playback, navigation, and download icons with Font Awesome 7.

### Fixed

- Preserve content when unwrapping nested HTML tags and insert replacement text literally during content generation.
- Report MP3 metadata-writing failures correctly and preserve the underlying error.
- Preserve the original errors from FFmpeg and other external commands when content generation fails.

### Documentation

- Clarify architecture notes and link content-generation prerequisites to the FFmpeg, WhisperX, and Coqui installation instructions.
- Remove the obsolete Node.js 22 setting from `.env.example`.

### Maintenance

- Refresh application and content-generation dependencies, including SvelteKit, Zod 4, and node-html-parser 9.
- Upgrade contributor tooling to Node.js `^24.16.0 || >=26.3.0`, pnpm 12, TypeScript 6, and shared-config 8, and update installation and cleanup scripts.
- Replace unused Playwright setup with Vitest tests covering HTML transformations, emoji handling, text matching, and hashed media filenames.
- Add weekly repository and website link checks and monthly automated dependency-update pull requests.
- Update release automation to validate tags against the repository’s default branch and publish using the triggering tag.
- Pin Vite 5’s Rollup dependency to 4.64.5 to avoid `$state is not defined` errors during Svelte 4 prerendering.
- Restrict HTTPS certificate setup to local development and preview servers, and set browser build targets aligned with Tailwind CSS 4.
- Validate generated book data in the loader and tighten TypeScript checking across application and content scripts.
- Remove unused open-source credit enumeration and generated license-data code.
- Generate changelog entries with `chagent` during `pnpm release` and seed the changelog from past releases.
- Restrict GitHub release triggers to version tags with major, minor, and patch components.
- Refresh and pin GitHub Actions used for CI, repository metadata, dependency updates, and releases.
- Skip loopback URLs and allow empty results in automated link checks.
- Use pnpm to link contributor agent skills from shared-config and `modern-web-guidance`.
- Tighten dependency build-script approvals and configure pnpm peer exceptions for ESLint and Wrangler tooling.
- Update Tailwind CSS handling for Svelte linting and keep temporary Vite bundles out of parallel lint checks.
- Let Vite use the configured browser when opening the local site.
- Migrate chapter-track dragging to ScrollBooster 4 while preserving native keyboard and wheel scrolling.
- Migrate prerendered page minification to the asynchronous `html-minifier` 5 API.
- Raise the declared SvelteKit and static adapter minimums to 2.70.4 and 3.0.11.
- Refresh Tailwind CSS, Wrangler, and content-generation tools including glob 15 and Execa 10, and remove redundant type packages and unused native build dependencies.

## [2.1.3] - 2026-05-18

### Documentation

- Remove obsolete bundle-size reporting instructions and correct the README license link.

### Maintenance

- Refresh SvelteKit, Tailwind CSS, Workbox, and content-processing dependency requirements.
- Adopt pnpm 11 and Node.js 22.22.2+ for development, migrate dependency-build approvals, and refresh contributor tools and CI actions.
- Use cross-platform file commands and remove the unused `build-report` script.
- Allow release automation to handle version tags with or without a leading `v`.

## [2.1.2] - 2026-04-07

### Documentation

- Add license and CI status badges to the README.

### Maintenance

- Refresh SvelteKit, Tailwind CSS, Lodash, and content-processing dependency requirements.
- Update shared-config 7, pnpm, Wrangler, and contributor tooling, and declare Node.js 22.18+ for development.
- Add Linux, macOS, and Windows CI builds, linting, and test-command checks, with Windows-compatible metadata quoting and certificate setup disabled in CI.
- Pin checkout actions, declare workflow permissions explicitly, and disable retained checkout credentials.

## [2.1.1] - 2026-03-12

### Documentation

- Explain SvelteKit build warnings about optional Svelte 5 exports when using Svelte 4.

### Maintenance

- Refresh SvelteKit, Tailwind CSS, and content-processing dependency requirements.
- Update shared-config 6, pnpm, Wrangler, GitHub Actions, and editor tooling, and resolve file-hashing type compatibility.

## [2.1.0] - 2026-02-02

### Added

- Introduce a responsive ten-chapter reader with narration, ambient music, synchronized scrolling text, word highlighting, and animated intro/outro starfields.
- Allow chapters to play independently or together, with mouse, touch, and trackpad scrubbing and per-chapter play/pause and reset controls.
- Provide Play Through, Lucky Blend, Pause all, and Reset all controls, including randomized chapter positions and smaller blends on mobile.
- Add a text-only reading page with a linked table of contents and chapter anchors.
- Offer a free complete audiobook MP3 with album art and metadata, alongside links to paperback and deluxe editions.
- Cache chapter audio on demand for offline listening, including support for cached HTTP range responses.
- Provide version and cache diagnostics, cache-clearing and service-worker removal controls, and `/version.json` build metadata.
- Provide a content pipeline for PDF text extraction, optional synthesized narration, WhisperX word alignment, and MP3/M4A generation.
- Include a full-screen web app manifest and mobile home-screen icons.

### Documentation

- Add listening guidance, project background, credits, and browser-support notes.
- Document the architecture, content-generation workflow, FFmpeg/WhisperX/Coqui prerequisites, and Cloudflare Workers deployment.
- Document MIT licensing for website code and separate all-rights-reserved terms for the book.

### Maintenance

- Set up Node.js 22+/pnpm development, SvelteKit 2 and Tailwind CSS 4 builds, shared linting, and Cloudflare Workers deployment and release tooling.

[2.1.0]: https://github.com/kitschpatrol/ambient-novel/releases/tag/v2.1.0
[2.1.1]: https://github.com/kitschpatrol/ambient-novel/compare/v2.1.0...v2.1.1
[2.1.2]: https://github.com/kitschpatrol/ambient-novel/compare/v2.1.1...v2.1.2
[2.1.3]: https://github.com/kitschpatrol/ambient-novel/compare/v2.1.2...v2.1.3
[2.1.4]: https://github.com/kitschpatrol/ambient-novel/compare/v2.1.3...v2.1.4
[2.1.5]: https://github.com/kitschpatrol/ambient-novel/compare/v2.1.4...v2.1.5
