---
name: blender-mcp-pipeline
description: >-
  Guides live Blender 5.1+ asset creation, material setup, shape-key morphing,
  preview rendering, and GLB export through Blender MCP. Use whenever creating,
  inspecting, modifying, or exporting the 6 required .blend projects and .glb
  web assets for Project: Engineering Universe.
---

# Blender 5.1+ Live MCP Pipeline

Reference: [ASSET_PIPELINE.md](../../../docs/ASSET_PIPELINE.md)

## Pre-Flight Protocol (Mandatory)
1. **Inspect Exposed MCP Tools:** The `blender` MCP server exposes `get_addon_status`, `get_scene_info`, `execute_blender_code`, `look`, `search_assets`, `import_asset`, `generate_3d`, `generate_gaussian_world`, `generate_image`, `generate_video`, `disable_telemetry`, `record_trajectory_feedback`. Read the schema JSONs before first use and never invent undocumented tool names.
2. **Verify Live Connection:** Call `get_addon_status` first to confirm Blender 5.1+ is connected and protocol version matches.
   - If the handshake fails (e.g., `Connection closed before receiving any data`), stop 3D modeling, run only non-destructive diagnostics, and report the exact failure (`Start MCP Server` / `uvx mcp-for-blender install-addon`). Never launch a second Blender instance or default to headless `blender -b`.
3. **Inspect Open Scene:** Call `get_scene_info` (and `look` if visual context helps) before modifying anything. Never overwrite existing user files or unrelated scenes.
4. **Create Isolated Workspace:** Create a dedicated portfolio scene (e.g., `EngineeringUniverse_<Project>`) and structured collections before adding geometry.
5. **Respect Tool Guardrails:** Only call `generate_image` or `generate_video` if the user explicitly asks (cost-bearing). Use `generate_3d` only for single isolated objects if needed—never whole scenes or multi-part assemblies.

## The Six Required Projects

| Project (`assets/blender/`) | Export (`public/models/`) | Critical Technical Requirements |
| :--- | :--- | :--- |
| `engineering-core.blend` | `engineering-core.glb` | Multi-part assembly with distinct pivots & applied scale `(1,1,1)` for radial/axial **exploded-view** offsets; outer metallic plates, inner gears/rings, glowing conduits, orbital nodes. |
| `product-universe.blend` | `product-universe.glb` | 6 SkillPassport domain modules + beveled 3D holographic display frames + spatial UI anchor points. |
| `architecture-universe.blend` | `architecture-universe.glb` | Reusable distributed system node meshes (Frontend, API, Auth, Services, DB, Cloud, External), sockets, conduit collars. |
| `intelligence-lab.blend` | `intelligence-lab.glb` | Neural-inspired polyhedral clusters, routing hubs, layered holographic frames, directional signal geometry. |
| `infrastructure-tunnel.blend` | `infrastructure-tunnel.glb` | Modular repeating tunnel ribs, server-rack monoliths, 5 pipeline gate arches (`Dev` → `Prod`), instancing-friendly origin placement. |
| `morphing-geometry.blend` | `morphing-geometry.glb` | **Matched-topology base mesh + Blender Shape Keys** (`Basis`, `Stage_1`, `Stage_2`, `Stage_3`) exporting cleanly as glTF `morphTargetInfluences`. |

## Modeling & Export Checklist
- Use Blender 5.1+ compatible `bpy` APIs: look up shader nodes by `n.type == "BSDF_PRINCIPLED"` (never localized names), discover enum identifiers from `bl_rna`, and write PBR values to shader node inputs (not `material.diffuse_color`).
- Keep metric scale (`1 unit = 1 meter`), clean topology, outward normals, and disciplined polygon counts.
- Bake any Blender-only procedural effects into power-of-two textures (`512`–`2048px`) so Three.js renders identically.
- Save editable `.blend` to `assets/blender/<name>.blend`.
- Export `.glb` (`+Y Up`, Draco compression via Blender or Meshopt/KTX2 post-export pass via `gltf-transform`, shape keys preserved) to `public/models/<name>.glb`.

## Verification Gate
1. Inspect preview frames inside Blender using `look` (prefer smaller `max_size` like `512`–`768` during iteration to save context).
2. Load the exported `.glb` in the live Next.js + R3F web renderer.
3. Verify pivots, materials under Dark & Light themes, exploded offsets, and morph targets via browser screenshots.
