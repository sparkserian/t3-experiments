# T3 Experiments Handoff

This repo is the experimental forked working copy of the stable `t3sparks` repo.

## Working Copy

- Stable repo: `/Users/williamawuku/Downloads/my-dev-projects/t3sparks`
- Experimental repo: `/Users/williamawuku/Downloads/my-dev-projects/t3 experiments`
- Do not work from the old OneDrive path. The live repos are in `Downloads/my-dev-projects`.

## Identity Changes In This Copy

This copy has been rebranded from `T3 Sparks` to `T3 Experiments` across:

- product names and desktop artifact names
- package/workspace names (`@t3experiments/*`)
- app IDs and updater identifiers
- state directories and local storage keys (`.t3experiments`, `t3experiments:*`)
- release/update env var names (`T3EXPERIMENTS_*`)

The copied repo's `origin` remote was renamed to `t3sparks-origin` so it does not accidentally push to the stable repository. Add a new `origin` when the experimental GitHub repo exists.

## Release Versioning

When cutting a new desktop build, keep the version aligned in:

- `package.json`
- `apps/desktop/package.json`
- `apps/server/package.json`
- `apps/web/package.json`
- `packages/contracts/package.json`

The current copied repo version started from `0.0.38`.

## Standard Local Setup

```bash
bun install
```

Useful dev commands:

```bash
bun run dev
bun run dev:desktop
bun run dev:web
bun run dev:server
```

## Desktop Build Commands

Common local build commands:

```bash
bun run build:desktop
bun run dist:desktop:dmg:arm64
bun run dist:desktop:dmg:x64
bun run dist:desktop:win
bun run dist:desktop:linux
```

Build artifacts are written to:

```bash
release/
```

Typical outputs include:

- macOS: `.dmg`, `.zip`, `latest-mac.yml`
- Windows: `.exe`, `.blockmap`, `latest.yml`
- Linux: `.AppImage`, `latest-linux.yml`

## Publish Flow

Publishing is driven by:

- `scripts/build-desktop-artifact.ts`
- `scripts/publish-release.mjs`
- `.github/workflows/release.yml`

Expected env vars come from `.env.local`. In this repo, the experiment-specific names are:

- `T3EXPERIMENTS_DESKTOP_UPDATE_REPOSITORY`
- `T3EXPERIMENTS_DESKTOP_UPDATE_GITHUB_TOKEN`
- `GH_RELEASE_OWNER`
- `GH_RELEASE_REPO`
- `GH_TOKEN`

Before publishing experimental builds, make sure those values point at the experimental GitHub repo, not the stable `t3sparks` repo.

Local publish helpers:

```bash
bun run publish:mac-arm64
bun run publish:win
bun run publish:linux
```

Notes:

- Local mac publish is the normal path for Apple Silicon mac builds.
- Windows and Linux publishing can also run through the GitHub Actions release workflow.
- The publish helpers ultimately rely on the repo and token values in `.env.local`.

## Build Habits From Prior Work

- Work from the live repo in `Downloads/my-dev-projects`, not OneDrive.
- After build completion, report the exact artifact paths and SHA-256 checksums.
- When packaging a new desktop build, verify the output files in `release/`.
- If the app name changes, confirm the desktop artifact naming and updater metadata changed with it.

## Suggested First Steps In A New Chat

Ask the next agent to:

1. read this file first
2. inspect `README.md`, `docs/release.md`, and `scripts/build-desktop-artifact.ts`
3. verify `.env.local` points at the intended experimental GitHub repo
4. confirm whether the goal is local-only builds or full GitHub release publishing
