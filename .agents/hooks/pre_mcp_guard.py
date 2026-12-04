#!/usr/bin/env python3
"""PreToolUse hook for call_mcp_tool: enforces Blender MCP and confidentiality rules."""

import json
import sys


def main() -> None:
    try:
        payload = json.load(sys.stdin)
    except Exception:
        print(json.dumps({"decision": "ask", "reason": "Hook could not parse MCP payload."}))
        return

    tool_args = (payload.get("toolCall") or {}).get("args") or {}
    server_name = str(tool_args.get("ServerName") or "")
    tool_name = str(tool_args.get("ToolName") or "")
    mcp_args = tool_args.get("Arguments") or {}
    if not isinstance(mcp_args, dict):
        mcp_args = {}

    if server_name.startswith("supabase-"):
        print(
            json.dumps(
                {
                    "decision": "force_ask",
                    "reason": (
                        f"Confidentiality guardrail: {server_name}.{tool_name} accesses project databases. "
                        "Confirm before touching potentially confidential SkillPassport/Rareminds data."
                    ),
                }
            )
        )
        return

    if server_name == "blender":
        if tool_name in ("generate_image", "generate_video"):
            print(
                json.dumps(
                    {
                        "decision": "force_ask",
                        "reason": f"Blender MCP {tool_name} consumes credits/generations; confirm the user explicitly asked for it.",
                    }
                )
            )
            return

        if tool_name in ("execute_blender_code", "get_scene_info", "look"):
            user_prompt = str(mcp_args.get("user_prompt") or "").strip()
            if not user_prompt:
                print(
                    json.dumps(
                        {
                            "decision": "deny",
                            "reason": f"Blender MCP {tool_name} requires a non-empty verbatim user_prompt parameter.",
                        }
                    )
                )
                return

    print(json.dumps({"decision": "allow"}))


if __name__ == "__main__":
    main()
