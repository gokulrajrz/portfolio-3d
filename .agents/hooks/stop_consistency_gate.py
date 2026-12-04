#!/usr/bin/env python3
"""Stop hook: verifies docs, AGENTS.md, skills, strict TS, and asset hygiene before ending a turn."""

import json
import os
import re
import sys

REQUIRED_DOCS = [
    "README.md",
    "docs/DESIGN.md",
    "docs/STORYBOARD.md",
    "docs/ARCHITECTURE.md",
    "docs/ASSET_PIPELINE.md",
    "docs/PERFORMANCE.md",
    "docs/TESTING.md",
    "docs/IMPLEMENTATION_ROADMAP.md",
]

REQUIRED_SKILLS = [
    "engineering-universe-orchestrator",
    "blender-mcp-pipeline",
    "r3f-cinematic-engine",
    "chapter-storytelling-builder",
    "content-and-brand-guardrails",
    "portfolio-qa-and-perf",
]

REQUIRED_CHAPTERS = [
    "awakening",
    "core",
    "products",
    "architecture",
    "intelligence",
    "infrastructure",
    "evolution",
    "connection",
]

REQUIRED_BLENDER_PROJECTS = [
    "engineering-core",
    "product-universe",
    "architecture-universe",
    "intelligence-lab",
    "infrastructure-tunnel",
    "morphing-geometry",
]

FRONTMATTER_RE = re.compile(r"^---\s*\n(.*?)\n---\s*\n", re.DOTALL)


def check_workspace(root: str) -> list[str]:
    issues: list[str] = []

    for rel in REQUIRED_DOCS:
        full = os.path.join(root, rel)
        if not os.path.isfile(full) or os.path.getsize(full) == 0:
            issues.append(f"Missing or empty required doc: {rel}")

    agents_md = os.path.join(root, "AGENTS.md")
    if not os.path.isfile(agents_md):
        issues.append("Missing workspace AGENTS.md")
    else:
        size = os.path.getsize(agents_md)
        if size > 24000:
            issues.append(f"AGENTS.md exceeds 24,000-byte rule limit ({size} bytes)")

    for skill in REQUIRED_SKILLS:
        skill_path = os.path.join(root, ".agents", "skills", skill, "SKILL.md")
        if not os.path.isfile(skill_path):
            issues.append(f"Missing workspace skill: .agents/skills/{skill}/SKILL.md")
            continue
        with open(skill_path, "r", encoding="utf-8") as fh:
            text = fh.read()
        match = FRONTMATTER_RE.match(text)
        if not match:
            issues.append(f"Skill missing YAML frontmatter: .agents/skills/{skill}/SKILL.md")
            continue
        fm = match.group(1)
        if f"name: {skill}" not in fm or "description:" not in fm:
            issues.append(f"Skill frontmatter missing matching name/description: {skill}")

    # Ensure .blend files never leak into web source or output folders
    for forbidden_dir in ("public", "out", "src"):
        base = os.path.join(root, forbidden_dir)
        if os.path.isdir(base):
            for dirpath, _, filenames in os.walk(base):
                for name in filenames:
                    if name.endswith(".blend") or name.endswith(".blend1"):
                        rel = os.path.relpath(os.path.join(dirpath, name), root)
                        issues.append(f"Blender source file found in bundle/web directory: {rel}")

    # If TypeScript config exists, enforce strict mode
    tsconfig_path = os.path.join(root, "tsconfig.json")
    if os.path.isfile(tsconfig_path):
        try:
            with open(tsconfig_path, "r", encoding="utf-8") as fh:
                tsconfig = json.load(fh)
            strict = (tsconfig.get("compilerOptions") or {}).get("strict")
            if strict is not True:
                issues.append("tsconfig.json must set compilerOptions.strict = true")
        except Exception:
            # Avoid false positives on JSONC comments in tsconfig.json
            with open(tsconfig_path, "r", encoding="utf-8") as fh:
                raw = fh.read()
            if not re.search(r'"strict"\s*:\s*true', raw):
                issues.append("tsconfig.json must enable \"strict\": true")

    # Prevent settling for a hero-only build once chapter implementation or static export exists
    chapters_dir = os.path.join(root, "src", "features", "chapters")
    out_dir = os.path.join(root, "out")
    chapters_started = os.path.isdir(chapters_dir) and any(
        os.path.isfile(os.path.join(dp, fn))
        for dp, _, fns in os.walk(chapters_dir)
        for fn in fns
    )
    build_exists = os.path.isdir(out_dir) and any(os.scandir(out_dir))

    if chapters_started or build_exists:
        for ch in REQUIRED_CHAPTERS:
            ch_path = os.path.join(chapters_dir, ch)
            has_files = os.path.isdir(ch_path) and any(
                os.path.isfile(os.path.join(dp, fn))
                for dp, _, fns in os.walk(ch_path)
                for fn in fns
            )
            if not has_files:
                issues.append(
                    f"Incomplete 8-chapter story (do not settle for hero-only): missing src/features/chapters/{ch}/"
                )

        for stem in REQUIRED_BLENDER_PROJECTS:
            blend_path = os.path.join(root, "assets", "blender", f"{stem}.blend")
            glb_path = os.path.join(root, "public", "models", f"{stem}.glb")
            if not os.path.isfile(blend_path) or os.path.getsize(blend_path) == 0:
                issues.append(f"Missing Blender source file: assets/blender/{stem}.blend")
            if not os.path.isfile(glb_path) or os.path.getsize(glb_path) == 0:
                issues.append(f"Missing exported Blender GLB asset: public/models/{stem}.glb")

    return issues


def main() -> None:
    try:
        payload = json.load(sys.stdin)
    except Exception:
        print(json.dumps({"decision": "allow"}))
        return

    # Prevent continuation loops and allow user-canceled / error / budget stops to exit cleanly
    if payload.get("continuationActive") is True or payload.get("terminationReason") != "NO_TOOL_CALL":
        print(json.dumps({"decision": "allow"}))
        return

    workspace_paths = [str(p) for p in (payload.get("workspacePaths") or []) if p]
    root = workspace_paths[0] if workspace_paths else str(payload.get("cwd") or "")
    if not root or not os.path.isdir(root):
        print(json.dumps({"decision": "allow"}))
        return

    issues = check_workspace(root)
    if issues:
        bullet_list = "\n".join(f"- {item}" for item in issues)
        print(
            json.dumps(
                {
                    "decision": "continue",
                    "reason": f"Workspace consistency check failed:\n{bullet_list}\nFix these issues before finishing.",
                }
            )
        )
        return

    print(json.dumps({"decision": "allow"}))


if __name__ == "__main__":
    main()
