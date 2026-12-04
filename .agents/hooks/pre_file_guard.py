#!/usr/bin/env python3
"""PreToolUse hook for write_file|edit_file: enforces file layout, confidentiality, and 3D invariants."""

import json
import os
import re
import sys

SECRET_PATTERNS = [
    (re.compile(r"postgres(?:ql)?://[^\s\"']+", re.IGNORECASE), "Database connection string detected"),
    (re.compile(r"SUPABASE_SERVICE_ROLE_KEY\s*[:=]\s*[\"'][^\"']{12,}", re.IGNORECASE), "Supabase service role key detected"),
    (re.compile(r"sb_secret_[A-Za-z0-9_-]{12,}"), "Supabase secret token detected"),
    (re.compile(r"-----BEGIN [A-Z ]*PRIVATE KEY-----"), "Private key block detected"),
]

WHEEL_HIJACK_RE = re.compile(
    r"(?:addEventListener\(\s*[\"']wheel[\"']|onWheel\s*=)[\s\S]{0,240}\.preventDefault\(\)",
    re.MULTILINE,
)

CANVAS_TAG_RE = re.compile(r"<Canvas\b")


def is_within(path: str, roots: list[str]) -> bool:
    if not path:
        return False
    norm_path = os.path.realpath(path)
    for root in roots:
        if not root:
            continue
        norm_root = os.path.realpath(root)
        if norm_path == norm_root or norm_path.startswith(norm_root + os.sep):
            return True
    return False


def collect_written_text(args: dict) -> str:
    parts: list[str] = []
    for key in ("Content", "Replacement"):
        val = args.get(key)
        if isinstance(val, str):
            parts.append(val)
    edits = args.get("Edits")
    if isinstance(edits, list):
        for item in edits:
            if isinstance(item, dict) and isinstance(item.get("Replacement"), str):
                parts.append(item["Replacement"])
    return "\n".join(parts)


def main() -> None:
    try:
        payload = json.load(sys.stdin)
    except Exception:
        print(json.dumps({"decision": "ask", "reason": "Hook could not parse tool payload."}))
        return

    tool_args = (payload.get("toolCall") or {}).get("args") or {}
    target_path = str(tool_args.get("Path") or tool_args.get("TargetFile") or "")
    workspace_paths = [str(p) for p in (payload.get("workspacePaths") or []) if p]
    artifact_dir = str(payload.get("artifactDirectoryPath") or "")

    allowed_roots = workspace_paths + ([artifact_dir] if artifact_dir else [])
    if target_path and allowed_roots and not is_within(target_path, allowed_roots):
        print(
            json.dumps(
                {
                    "decision": "ask",
                    "reason": f"Target path {target_path} is outside workspace and artifact directories.",
                }
            )
        )
        return

    # Normalize relative to primary workspace root when applicable
    rel_path = target_path
    if workspace_paths:
        norm_target = os.path.realpath(target_path)
        for ws in workspace_paths:
            norm_ws = os.path.realpath(ws)
            if norm_target.startswith(norm_ws + os.sep):
                rel_path = os.path.relpath(norm_target, norm_ws).replace(os.sep, "/")
                break

    if rel_path.endswith(".blend") and (
        rel_path.startswith("public/") or rel_path.startswith("out/") or rel_path.startswith("src/")
    ):
        print(
            json.dumps(
                {
                    "decision": "deny",
                    "reason": "Blender source files (.blend) must be saved in assets/blender/, never in public/, out/, or src/.",
                }
            )
        )
        return

    if (rel_path.endswith(".glb") or rel_path.endswith(".gltf")) and rel_path.startswith("src/"):
        print(
            json.dumps(
                {
                    "decision": "deny",
                    "reason": "Exported 3D models (.glb/.gltf) must be placed in public/models/, never in src/.",
                }
            )
        )
        return

    written_text = collect_written_text(tool_args)

    for pattern, label in SECRET_PATTERNS:
        if pattern.search(written_text):
            print(
                json.dumps(
                    {
                        "decision": "deny",
                        "reason": f"Blocked by confidentiality/security guardrail: {label}.",
                    }
                )
            )
            return

    if rel_path.startswith("src/") and WHEEL_HIJACK_RE.search(written_text):
        print(
            json.dumps(
                {
                    "decision": "deny",
                    "reason": "Blocked by architecture guardrail: do not hijack native scroll wheel events (wheel.preventDefault()).",
                }
            )
        )
        return

    if rel_path.startswith("src/features/chapters/") and CANVAS_TAG_RE.search(written_text):
        print(
            json.dumps(
                {
                    "decision": "deny",
                    "reason": "Blocked by architecture guardrail: use the single persistent <Canvas> in src/features/experience-3d/canvas/, not per-chapter Canvases.",
                }
            )
        )
        return

    if rel_path == ".gitignore" and re.search(
        r"^\s*(?:\*\.blend|assets/blender/?)\s*$", written_text, re.MULTILINE
    ):
        print(
            json.dumps(
                {
                    "decision": "deny",
                    "reason": "Keep .blend source files in assets/blender/ inside the project (do not .gitignore *.blend or assets/blender/; only ignore *.blend1 autosaves if needed).",
                }
            )
        )
        return

    if rel_path == "AGENTS.md":
        if isinstance(tool_args.get("Content"), str):
            byte_len = len(tool_args["Content"].encode("utf-8"))
            if byte_len > 24000:
                print(
                    json.dumps(
                        {
                            "decision": "deny",
                            "reason": f"AGENTS.md exceeds the 24,000-byte per-file rule cap ({byte_len} bytes). Keep it concise and move details to docs/.",
                        }
                    )
                )
                return
        elif os.path.isfile(target_path):
            with open(target_path, "r", encoding="utf-8") as fh:
                current_text = fh.read()
            simulated = current_text
            if isinstance(tool_args.get("Target"), str) and isinstance(tool_args.get("Replacement"), str):
                simulated = simulated.replace(tool_args["Target"], tool_args["Replacement"])
            if isinstance(tool_args.get("Edits"), list):
                for item in tool_args["Edits"]:
                    if isinstance(item, dict) and isinstance(item.get("Target"), str) and isinstance(item.get("Replacement"), str):
                        simulated = simulated.replace(item["Target"], item["Replacement"])
            byte_len = len(simulated.encode("utf-8"))
            if byte_len > 24000:
                print(
                    json.dumps(
                        {
                            "decision": "deny",
                            "reason": f"Edit would push AGENTS.md over the 24,000-byte rule cap ({byte_len} bytes).",
                        }
                    )
                )
                return

    print(json.dumps({"decision": "allow"}))


if __name__ == "__main__":
    main()
