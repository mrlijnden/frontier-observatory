---
name: frontier-observatory
description: Mine a user's own GitHub, local Git repos, plain-text meeting notes (Granola/Obsidian/Markdown), issue tracker, and coding-agent activity to generate a personalized, futuristic "Frontier 2027 AI Observatory" web app mapped onto Elad Gil's AI 10X Acceleration in 2027 thesis, and optionally deploy it privately to Wolkie.
---

# Frontier 2027 Personal AI Observatory

Build a personalized, data-backed strategic observatory for the user by mining their real local and CLI telemetry, synthesizing honest 2027 strategic diagnostics against Elad Gil's [*AI 10X Acceleration in 2027*](https://x.com/eladgil/status/2133665154470683001) essay, and rendering a zero-dependency futuristic multi-lens web app.

## Privacy & Security Rules (Non-Negotiable)

1. **Sanctioned sources only:** Only read sources the user owns and has accessible via standard CLIs (`gh`, `git`, `linear`, `wolkie`) or plain-text markdown directories (Obsidian vaults, synced Granola markdown exports, local project `README.md` / `PRODUCT.md` files).
2. **Never bypass access controls or decrypt app stores:** Never inspect `.enc` files, Keychain entries, browser cookies, `.env` secrets, or private credentials.
3. **Private deployment by default:** Generated observatories contain personal work patterns, private repo names, and meeting insights. Always deploy with `--visibility private` (or serve on `127.0.0.1`) unless the user explicitly asks for a sanitized public version.
4. **Zero fabricated telemetry:** Every chart number, commit count, meeting quote, and ticket reference in `data.js` must come directly from mined output. If a data source (e.g., Granola notes or Linear) is unavailable, omit or gracefully simplify that section instead of inventing numbers.

## Workflow

### Step 1: Mine the User's Telemetry Locally

Run the bundled collector script from this skill directory:

```bash
python3 scripts/mine_telemetry.py \
  --code-dir "$HOME/code" \
  --notes-dir "<path-to-markdown-meetings-if-available>" \
  --out ./telemetry-raw.json
```

Pass multiple `--code-dir` flags if the user keeps repos in `~/Documents`, `~/projects`, `~/work`, etc. The script automatically detects and mines:
- **GitHub (2024–2026)** via `gh api graphql`: 36-month contribution curve, pre- vs post-November 2025 daily velocity ratio, public vs private stealth ratio, peak day, day-of-week distribution, and organizations.
- **Local Git repos**: 2026 commit counts per repo, explicit AI co-authored commits, 24-hour circadian histogram, and daily context-switching entropy (1 repo/day vs 2–8 repos/day).
- **Meeting notes** (`--notes-dir`): markdown count, recurring theme frequencies, last sync date (to spot "brain freeze" gaps), and filenames of the largest/most recent strategic notes to read.
- **Linear & Wolkie** (optional, skipped cleanly if CLI is absent or unauthenticated): stalled Todo tickets and live Wolkie apps.

### Step 2: Read High-Signal Context

Before writing `data.js`, read:
- The user's top 3–5 active project `README.md` / `PRODUCT.md` / `AGENTS.md` files (to understand which repos are **exponential bets**, **frontier probes**, **linear consulting/ops**, or **side-quest debris**).
- The 3–5 highest-signal meeting notes from `--notes-dir` (if present) to extract verbatim quotes and real strategic blind spots that connect to Elad Gil's essay chapters (*Ramp into the Singularity*, *Exponential vs Linear*, *Give Up Faster*, *Virtual Agentic Departments*, *AI Taste*, *Governance of Agents*, *Cyber Debt*, *Deployment Gap*, *Lady of Mazes*).

### Step 3: Copy the Observatory Template

Copy `assets/template/` into the user's target output folder (for example `./frontier-2027-app`):

```bash
cp -R assets/template ./frontier-2027-app
```

### Step 4: Generate Personalized `data.js`

Replace `./frontier-2027-app/data.js` following the exact exported `TELEMETRY` schema in `assets/template/data.js`. Populate:
- `profile`: owner name, handle, city code (e.g. `AMS`, `SFO`, `LON`), IANA timezone, hero eyebrow, hero lede, and 6 top-level KPI diagnostics.
- `heroOrbits`: 4–5 real orbital bodies (primary exponential bet, secondary bet, consulting/day-job well, frontier probe, side-quest belt).
- `github`: exact 36-month contribution series, pre/post Nov 2025 inflection multiplier, stealth ratio, peak day, day-of-week bars.
- `localGit`: 24-hour commit array, context-switching histogram, peak split days, and reflection/sync callout.
- `agentFleet`: coding-agent models/tools used (or top languages/workflows if agent telemetry isn't available) + heaviest manual bottlenecks.
- `granola`: theme frequency spectrum + 4 forensic dossiers with real dates, quotes, facts, and personal levers (if the user has no meeting notes, replace with 4 forensic dossiers from their PRs, issues, or project docs).
- `galaxy`: 10–18 real project clusters tagged `exp`, `probe`, `linear`, or `debris` with real mass, public/private visibility, metric, and verdict note.
- `simulator`: user's real baseline sliders (`focusPct`, `scheduledSwarms`, `publicPct`, `econMode`).
- `pillars`: 6 personal strategic pillars × 3 concrete, falsifiable actions (18 total) with real `baseScore` (0–100) and `evidence`.

### Step 5: Verify Locally

1. Run syntax checks:
   ```bash
   node --check ./frontier-2027-app/data.js && node --check ./frontier-2027-app/app.js
   ```
2. Serve locally and verify desktop (`1440×900`) and mobile (`390×844`) viewports have zero console errors, zero horizontal overflow, and clean label spacing across all 6 visualizations.

### Step 6: Deploy Privately (Wolkie Recommended)

If the user has the `wolkie` CLI authenticated, deploy privately so only they can view it:

```bash
wolkie deploy ./frontier-2027-app --app frontier-2027 --visibility private
```

Verify that signed-out `curl` requests return `401`. If `wolkie` is not installed, give the user a local `python3 -m http.server -d ./frontier-2027-app 4173` command plus the 3-line Wolkie install path (`brew install wolkieapp/tap/wolkie && wolkie login && wolkie deploy ./frontier-2027-app --app frontier-2027 --visibility private`).
