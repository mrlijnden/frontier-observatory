# Frontier Observatory

Build your own futuristic **Personal 2027 AI Observatory** from your real **GitHub**, **local Git repos**, **meeting notes** (Granola / Obsidian / Markdown), **issue tracker** (Linear), and **deployments**—mapped directly onto Elad Gil's [*AI 10X Acceleration in 2027*](https://x.com/eladgil/status/2133665154470683001) framework.

Designed as a self-contained **Agent Skill** (`SKILL.md`) + zero-dependency static web template that any coding agent can generate in minutes and deploy privately to [Wolkie](https://wolkie.app) (or run locally).

## What It Generates

1. **Orbital Command Hero** — Dotted Earth globe, animated orbital trajectories for your real flagship bets and side-quest debris belt, live local clock, ambient WebAudio synth, and 6 diagnostic KPI cards.
2. **Singularity Inflection Curve** — 36-month GitHub contribution timeline (2024–2026) pinned to the **November 2025 Claude Opus 4.5** inflection, toggleable **Stealth Floor** (public vs private signal), **Exponent Overlay**, and a **24-hour Polar Circadian Radar** from your local git commits.
3. **Ecosystem Gravity Galaxy** — Interactive 18-node orbital constellation classifying your repos into *Exponential Core*, *Frontier Probes*, *Linear Drag*, and *Side-Quest Debris*—with a **Dark Matter Mode** that dims private work so you see how much of your output is invisible externally, plus a **Context-Switching Entropy** breakdown.
4. **Meeting & Tracker Forensic Wall** — Theme spectrum from your meeting notes (Granola / Obsidian) + 4 clickable forensic dossiers linking real conversations and stalled tickets to Elad Gil's 2027 thesis.
5. **Time Displacement Simulator** — Interactive *Lady of Mazes* trajectory model calibrated to your real focus ratio, scheduled agent count, public signal ratio, and monetization mode.
6. **90-Day Protocol + Live Radar Hexagon** — 6 pillars × 3 concrete data-backed actions (`localStorage` persisted) with a live 6-axis hexagon that expands as you check items off.

## Install as an Agent Skill

```bash
npx skills add mrlijnden/frontier-observatory
```

Then ask your coding agent (Claude Code, Codex, Antigravity, Cursor):

> *"Use the `frontier-observatory` skill to mine my GitHub, local repos, meeting notes, and Linear issues, build my personal Frontier 2027 Observatory, and deploy it privately to Wolkie."*

## Run Manually

```bash
# 1. Mine your local telemetry (runs 100% locally; nothing leaves your machine)
python3 skills/frontier-observatory/scripts/mine_telemetry.py \
  --code-dir ~/code \
  --notes-dir ~/notes/meetings \
  --out ./my-telemetry.json

# 2. Copy the template and populate app/data.js (or let your coding agent synthesize it)
cp -R skills/frontier-observatory/assets/template ./my-observatory

# 3. Preview locally
python3 -m http.server -d ./my-observatory 4173

# 4. Deploy privately on Wolkie (recommended — private access gate by default)
brew install wolkieapp/tap/wolkie
wolkie login
wolkie deploy ./my-observatory --app frontier-2027 --visibility private
```

## Privacy by Design

- All mining runs **locally** using your existing CLI sessions (`gh`, `git`, `linear`, `wolkie`) and plain-text markdown directories you pass explicitly.
- The script never reads encrypted app databases, browser cookies, `.env` files, or secrets.
- Always deploy your generated personal Observatory with `--visibility private` so your meeting insights and private repo metrics stay behind edge authentication.

## License

MIT — see [LICENSE](LICENSE).
