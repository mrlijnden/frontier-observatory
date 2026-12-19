#!/usr/bin/env python3
"""
Zero-dependency local telemetry miner for Frontier 2027 Personal AI Observatory.
Mines ONLY sanctioned local sources:
  - GitHub (via authenticated `gh` CLI)
  - Local Git repositories (via `git log`)
  - Plain-text Markdown meeting notes (e.g. Obsidian / Granola markdown sync)
  - Optional Wolkie CLI deployments (`wolkie ls`)

Never reads encrypted app stores, cookies, `.env` files, or secrets.
"""

import argparse
import datetime as dt
import glob
import json
import os
import shutil
import subprocess
import sys
from collections import Counter, defaultdict

DEFAULT_THEMES = [
    "agent", "swarm", "claude", "codex", "gemini", "mcp", "eval",
    "security", "governance", "iso", "pilot", "pricing", "equity",
    "fundraising", "hackathon", "roadmap", "architecture", "deployment",
]


def run_cmd(cmd, timeout=15):
    try:
        res = subprocess.run(
            cmd,
            stdout=subprocess.PIPE,
            stderr=subprocess.PIPE,
            text=True,
            timeout=timeout,
            check=False,
        )
        return res.returncode, res.stdout.strip(), res.stderr.strip()
    except Exception as exc:
        return 1, "", str(exc)


def mine_github(current_year):
    if not shutil.which("gh"):
        return {"available": False, "reason": "gh CLI not found"}

    y0, y1, y2 = current_year - 2, current_year - 1, current_year
    query = f"""
    {{
      viewer {{
        login
        name
        organizations(first: 20) {{ nodes {{ login }} }}
        y0: contributionsCollection(from: "{y0}-01-01T00:00:00Z", to: "{y0}-12-31T23:59:59Z") {{
          contributionCalendar {{ totalContributions weeks {{ contributionDays {{ date contributionCount }} }} }}
        }}
        y1: contributionsCollection(from: "{y1}-01-01T00:00:00Z", to: "{y1}-12-31T23:59:59Z") {{
          contributionCalendar {{ totalContributions weeks {{ contributionDays {{ date contributionCount }} }} }}
        }}
        y2: contributionsCollection(from: "{y2}-01-01T00:00:00Z", to: "{y2}-12-31T23:59:59Z") {{
          totalCommitContributions
          totalPullRequestContributions
          totalRepositoryContributions
          restrictedContributionsCount
          contributionCalendar {{ totalContributions weeks {{ contributionDays {{ date contributionCount }} }} }}
          commitContributionsByRepository(maxRepositories: 30) {{
            repository {{ nameWithOwner isPrivate primaryLanguage {{ name }} }}
            contributions {{ totalCount }}
          }}
        }}
      }}
    }}
    """
    rc, out, err = run_cmd(["gh", "api", "graphql", "-f", f"query={query}"], timeout=25)
    if rc != 0 or not out:
        return {"available": False, "reason": err or "gh api graphql failed"}

    viewer = json.loads(out)["data"]["viewer"]
    monthly = defaultdict(int)
    all_days = []
    totals = {}

    for key, yr in [("y0", y0), ("y1", y1), ("y2", y2)]:
        cal = viewer[key]["contributionCalendar"]
        totals[f"y{yr}"] = cal["totalContributions"]
        for w in cal["weeks"]:
            for d in w["contributionDays"]:
                c = d["contributionCount"]
                monthly[d["date"][:7]] += c
                all_days.append((d["date"], c))

    # Inflection around November 2025 (Elad Gil's Claude Opus 4.5 anchor)
    pre = [c for date_s, c in all_days if date_s < "2025-11-01"]
    post = [c for date_s, c in all_days if date_s >= "2025-11-01"]
    pre_avg = round(sum(pre) / max(1, len(pre)), 2)
    post_avg = round(sum(post) / max(1, len(post)), 2)
    mult = round(post_avg / pre_avg, 2) if pre_avg > 0 else 0

    # Current year details
    y2_data = viewer["y2"]
    y2_total = y2_data["contributionCalendar"]["totalContributions"]
    priv = y2_data["restrictedContributionsCount"]
    pub_commits = y2_data["totalCommitContributions"]
    stealth_ratio = round((priv / max(1, y2_total)) * 100, 1)

    dow_names = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"]
    dow = Counter()
    active_days = 0
    streak = 0
    max_streak = 0
    peak_day = ("", 0)
    for w in y2_data["contributionCalendar"]["weeks"]:
        for idx, d in enumerate(w["contributionDays"]):
            c = d["contributionCount"]
            dow[idx] += c
            if c > 0:
                active_days += 1
                streak += 1
                max_streak = max(max_streak, streak)
            else:
                streak = 0
            if c > peak_day[1]:
                peak_day = (d["date"], c)

    # Reorder Mon..Sun
    dow_ordered = [
        {"d": dow_names[i], "v": dow[i]} for i in [1, 2, 3, 4, 5, 6, 0]
    ]

    top_public_repos = [
        {
            "name": r["repository"]["nameWithOwner"],
            "private": r["repository"]["isPrivate"],
            "language": (r["repository"].get("primaryLanguage") or {}).get("name", "-"),
            "commits": r["contributions"]["totalCount"],
        }
        for r in sorted(
            y2_data["commitContributionsByRepository"],
            key=lambda x: -x["contributions"]["totalCount"],
        )
    ]

    return {
        "available": True,
        "login": viewer["login"],
        "name": viewer.get("name") or viewer["login"],
        "orgs": [o["login"] for o in viewer["organizations"]["nodes"]],
        "totals": totals,
        "privateCurrentYear": priv,
        "publicCommitsCurrentYear": pub_commits,
        "stealthRatio": stealth_ratio,
        "preNov2025Daily": pre_avg,
        "postNov2025Daily": post_avg,
        "inflectionMultiplier": mult,
        "activeDaysCurrentYear": active_days,
        "maxStreakCurrentYear": max_streak,
        "peakDay": {"date": peak_day[0], "count": peak_day[1]},
        "monthly": [{"m": m, "v": monthly[m]} for m in sorted(monthly)],
        "byDow": dow_ordered,
        "topPublicRepos": top_public_repos,
    }


def detect_git_identities():
    identities = set()
    for key in ["user.name", "user.email"]:
        rc, out, _ = run_cmd(["git", "config", "--global", key])
        if rc == 0 and out:
            identities.add(out.lower())
    return identities


def mine_local_git(code_dirs, current_year, author_filters):
    git_dirs = set()
    skip_dirs = {"node_modules", ".next", "target", "dist", ".cache", "venv", ".venv", "__pycache__"}

    for root_dir in code_dirs:
        root_dir = os.path.expanduser(root_dir)
        if not os.path.exists(root_dir):
            continue
        if os.path.isdir(os.path.join(root_dir, ".git")):
            git_dirs.add(root_dir)
        for root, dirs, _ in os.walk(root_dir):
            depth = root[len(root_dir):].count(os.sep)
            if depth > 2:
                dirs[:] = []
                continue
            if ".git" in dirs:
                git_dirs.add(root)
                dirs.remove(".git")
            dirs[:] = [d for d in dirs if d not in skip_dirs]

    hour_hist = [0] * 24
    days_repos = defaultdict(set)
    repo_stats = []
    total_commits = 0
    ai_tagged = 0
    since_str = f"{current_year}-01-01"

    for gd in sorted(git_dirs):
        rc, out, _ = run_cmd(
            [
                "git", "-C", gd, "log", f"--since={since_str}",
                "--format=%ad|%an|%ae|%s|%b===END===",
                "--date=format:%Y-%m-%d %H",
            ],
            timeout=8,
        )
        if rc != 0 or not out:
            continue
        rname = os.path.basename(gd)
        cnt = 0
        ai_cnt = 0
        for entry in out.split("===END==="):
            entry = entry.strip()
            if not entry:
                continue
            parts = entry.split("|", 4)
            if len(parts) < 4:
                continue
            dt_str, author, email, subj = parts[0], parts[1].lower(), parts[2].lower(), parts[3]
            body = parts[4] if len(parts) > 4 else ""
            if author_filters and not any(f in author or f in email for f in author_filters):
                continue
            cnt += 1
            total_commits += 1
            day, hr = dt_str.split(" ")
            hour_hist[int(hr)] += 1
            days_repos[day].add(rname)
            combined = (subj + " " + body).lower()
            if any(
                tag in combined
                for tag in [
                    "co-authored-by: claude",
                    "co-authored-by: codex",
                    "co-authored-by: gemini",
                    "co-authored-by: anthropic",
                    "generated with claude",
                ]
            ):
                ai_cnt += 1
                ai_tagged += 1
        if cnt:
            repo_stats.append({"name": rname, "path": gd, "commits": cnt, "aiTagged": ai_cnt})

    repo_stats.sort(key=lambda x: -x["commits"])
    bucket_counts = Counter()
    for rs in days_repos.values():
        k = len(rs)
        if k >= 5:
            bucket_counts["5+ repos"] += 1
        else:
            bucket_counts[f"{k} repo" if k == 1 else f"{k} repos"] += 1

    total_days = max(1, len(days_repos))
    order = ["1 repo", "2 repos", "3 repos", "4 repos", "5+ repos"]
    context_switch = [
        {
            "repos": lbl,
            "days": bucket_counts[lbl],
            "pct": round((bucket_counts[lbl] / total_days) * 100, 1),
        }
        for lbl in order
    ]
    split_days = sum(len(rs) > 1 for rs in days_repos.values())
    peak_days = [
        {"date": d, "count": len(rs), "repos": sorted(rs)}
        for d, rs in sorted(days_repos.items(), key=lambda x: -len(x[1]))[:5]
    ]

    return {
        "reposScanned": len(git_dirs),
        "commitsCurrentYear": total_commits,
        "aiCoauthored": ai_tagged,
        "byHour": hour_hist,
        "activeDays": len(days_repos),
        "splitDays": split_days,
        "splitDaysPct": round((split_days / total_days) * 100, 1),
        "contextSwitch": context_switch,
        "peakSwitchDays": peak_days,
        "topRepos": repo_stats[:30],
    }


def mine_notes(notes_dir):
    if not notes_dir:
        return {"available": False, "reason": "no --notes-dir passed"}
    notes_dir = os.path.expanduser(notes_dir)
    if not os.path.isdir(notes_dir):
        return {"available": False, "reason": f"directory not found: {notes_dir}"}

    files = sorted(glob.glob(os.path.join(notes_dir, "**", "*.md"), recursive=True))
    themes = Counter()
    newest_mtime = 0
    recent = []

    for fp in files:
        try:
            st = os.stat(fp)
            newest_mtime = max(newest_mtime, st.st_mtime)
            text = open(fp, errors="ignore").read()
        except OSError:
            continue
        low = text.lower()
        for kw in DEFAULT_THEMES:
            if kw in low:
                themes[kw] += 1
        recent.append({
            "file": os.path.basename(fp),
            "path": fp,
            "bytes": len(text),
            "modified": dt.datetime.fromtimestamp(st.st_mtime).strftime("%Y-%m-%d"),
        })

    recent.sort(key=lambda x: (x["modified"], x["bytes"]), reverse=True)
    last_date = (
        dt.datetime.fromtimestamp(newest_mtime).strftime("%Y-%m-%d")
        if newest_mtime
        else None
    )
    total = max(1, len(files))

    return {
        "available": True,
        "totalFiles": len(files),
        "lastModified": last_date,
        "themes": [
            {"label": k, "count": v, "pct": round((v / total) * 100)}
            for k, v in themes.most_common(12)
        ],
        "topFilesToRead": recent[:20],
    }


def mine_wolkie():
    if not shutil.which("wolkie"):
        return {"available": False}
    rc, out, _ = run_cmd(["wolkie", "ls"], timeout=10)
    if rc != 0 or not out:
        return {"available": False}
    lines = [ln for ln in out.splitlines() if ln.strip() and not ln.startswith("NAME")]
    return {"available": True, "appCount": len(lines), "apps": [ln.split()[0] for ln in lines]}


def main():
    parser = argparse.ArgumentParser(description="Mine local telemetry for Frontier 2027 Observatory")
    parser.add_argument("--code-dir", action="append", default=[], help="Directory containing local git repos (repeatable)")
    parser.add_argument("--notes-dir", default="", help="Directory of plain-text Markdown meeting notes (e.g. Granola/Obsidian sync)")
    parser.add_argument("--author", action="append", default=[], help="Author name/email substring filter for local git commits")
    parser.add_argument("--year", type=int, default=dt.date.today().year, help="Target year (default: current year)")
    parser.add_argument("--out", default="telemetry-raw.json", help="Output JSON file path")
    args = parser.parse_args()

    code_dirs = args.code_dir or [os.path.expanduser("~/code")]
    gh = mine_github(args.year)

    author_filters = {a.lower() for a in args.author if a.strip()}
    if not author_filters:
        author_filters = detect_git_identities()
        if gh.get("available"):
            author_filters.add(gh["login"].lower())
            if gh.get("name"):
                author_filters.add(gh["name"].lower())

    payload = {
        "generatedAt": dt.datetime.now(dt.timezone.utc).isoformat(),
        "year": args.year,
        "github": gh,
        "localGit": mine_local_git(code_dirs, args.year, author_filters),
        "notes": mine_notes(args.notes_dir),
        "wolkie": mine_wolkie(),
    }

    with open(args.out, "w", encoding="utf-8") as fh:
        json.dump(payload, fh, indent=2)

    print(f"Wrote {args.out}")
    if gh.get("available"):
        print(f"  GitHub ({gh['login']}): {gh['totals']} | stealth={gh['stealthRatio']}% | post-Nov25={gh['inflectionMultiplier']}x")
    print(f"  Local Git: {payload['localGit']['reposScanned']} repos | {payload['localGit']['commitsCurrentYear']} commits | {payload['localGit']['splitDaysPct']}% split days")
    if payload["notes"].get("available"):
        print(f"  Notes: {payload['notes']['totalFiles']} markdown files | last modified {payload['notes']['lastModified']}")
    if payload["wolkie"].get("available"):
        print(f"  Wolkie: {payload['wolkie']['appCount']} apps")


if __name__ == "__main__":
    main()
