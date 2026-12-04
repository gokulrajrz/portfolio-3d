#!/usr/bin/env python3
"""SessionStart hook: injects Project: Engineering Universe workspace context."""

import json
import sys


def main() -> None:
    try:
        sys.stdin.read()
    except Exception:
        pass

    message = (
        "Project: Engineering Universe workspace rules are active.\n"
        "- Read docs/ (DESIGN, STORYBOARD, ARCHITECTURE, ASSET_PIPELINE, PERFORMANCE, TESTING, IMPLEMENTATION_ROADMAP) "
        "and activate matching skills in .agents/skills/ before specialized work; keep README.md synced with milestones.\n"
        "- Enforce: single persistent R3F Canvas, native vertical scroll (no wheel hijacking), "
        "live Blender 5.1+ MCP workflow (never fake 3D with CSS/SVG), strict SkillPassport/Rareminds "
        "confidentiality & zero fabrication in src/content/, and the 16-point Definition of Done."
    )

    print(
        json.dumps(
            {
                "injectSteps": [
                    {
                        "systemMessage": {
                            "systemMessage": message,
                        }
                    }
                ]
            }
        )
    )


if __name__ == "__main__":
    main()
