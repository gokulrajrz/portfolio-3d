# Blender 5.1+ Asset Pipeline & Live MCP Protocol

## 1. Environment, Exposed MCP Tools & Mandatory Rules

- **Target Environment:** Linux / Ubuntu, Blender **5.1 or newer**, controlled live via **Blender MCP**.
- **Verified Exposed `blender` MCP Tools:**
  - Inspection & Verification: `get_addon_status`, `get_scene_info`, `look` (viewport/camera/angles/frames render capture)
  - Live Modeling & Scripting: `execute_blender_code` (runs `bpy`, `bmesh`, `mathutils` inside the live Blender instance)
  - Asset Libraries / Generation (use only when appropriate): `search_assets`, `import_asset` (Poly Haven / Sketchfab / Poly Pizza); `generate_3d`, `generate_gaussian_world`, `generate_image`, `generate_video` (credit/cost-bearing — `generate_image`/`generate_video` only when the user explicitly asks)
- **Twelve Mandatory Rules:**
  1. Inspect the MCP tools actually exposed to your current session before calling anything (`get_addon_status` first).
  2. Verify that the live Blender application is connected and responding.
  3. Inspect the currently open Blender scene (`get_scene_info`) before modifying anything.
  4. Use the **live Blender application** for modeling, materials, lighting, cameras, animation, and preview rendering.
  5. Never assume undocumented MCP tool names or capabilities.
  6. **Never** launch a second Blender instance.
  7. **Never** use headless/background Blender (`blender -b`) as the default workflow.
  8. **Never** overwrite existing user Blender projects or unrelated scenes.
  9. Create a separate, clearly named portfolio scene and organized collections inside Blender.
  10. Keep all 6 editable `.blend` source files under `assets/blender/` in the project repository for ongoing refinement (do **not** `.gitignore` `*.blend`; exclude only autosave backups like `*.blend1` and keep `.blend` files out of `public/` and `out/`).
  11. Export optimized `.glb` assets under `public/models/` and require all 6 Blender-created `.glb` assets in the finished site (never ship primitive Three.js boxes/spheres as final hero or chapter models).
  12. Inspect real screenshots or Blender renders (`look`) after creating assets and iterate on visual quality.

### Disconnection & Failure Protocol
If `get_addon_status` fails (e.g., `Addon handshake failed: Communication error with Blender: Connection closed before receiving any data`):
- Report the exact connection error/gap clearly.
- Perform only reasonable, non-destructive diagnostics (`get_addon_status`, `get_scene_info`).
- **Never** pretend Blender operations succeeded.
- **Never** replace required 3D `.glb` assets with CSS illustrations, SVGs, or primitive placeholder boxes shipped as final assets.

---

## 2. Required Blender Source Projects (`assets/blender/`)

Maintain six dedicated, editable `.blend` files (with matching exports in `public/models/`):

| # | Editable Source (`assets/blender/`) | Exported Asset (`public/models/`) | Chapter(s) | Required Geometry & Features |
| :--- | :--- | :--- | :--- | :--- |
| 1 | `engineering-core.blend` | `engineering-core.glb` | 00, 01, 07 | Multi-layered mechanical assembly: outer brushed-metal shell segments, precision internal gears/rings/cores, glowing energy conduits, floating orbital satellites. Separate named meshes with clean pivots for **exploded-view** & **reassembly** animation. |
| 2 | `product-universe.blend` | `product-universe.glb` | 02 | Floating product module housings, 6 relational domain node structures (Learners, Skills, Learning journeys, Assessments, Opportunities, Product experiences), custom beveled holographic display frames, spatial UI anchor mounts. |
| 3 | `architecture-universe.blend` | `architecture-universe.glb` | 03 | Modular distributed system node meshes (Frontend, API, Auth, Services, Database, Cloud, External Integration), connector sockets, spline-ready conduit collars, technical architectural monoliths. |
| 4 | `intelligence-lab.blend` | `intelligence-lab.glb` | 04 | Neural-inspired polyhedral lattice clusters, routing hub cores, layered holographic frame housings, directional signal node geometry. |
| 5 | `infrastructure-tunnel.blend` | `infrastructure-tunnel.glb` | 05 | Modular repeating tunnel ribs, server-rack monoliths, 5 stage gate arches (Dev, Build, Test, Staging, Prod), conduit rails, camera-path landmark beacons designed for instancing. |
| 6 | `morphing-geometry.blend` | `morphing-geometry.glb` | 06 | Matched-topology base mesh + **Blender Shape Keys** (exported as glTF morph targets) representing distinct evolutionary forms (e.g., Infrastructure Lattice → Precision Polyhedron → Architectural Ribbon/Sphere → Core Seed) with smooth, reversible transitions. |

---

## 3. Modeling, Material & Hierarchy Standards

- **Blender 5.1+ `bpy` Safety Rules (from MCP instructions):**
  - Look up shader nodes by `node.type`, **never** by localized display name:
    `next(n for n in mat.node_tree.nodes if n.type == "BSDF_PRINCIPLED")`
  - Never hardcode enum identifiers; inspect `bl_rna` enum items dynamically (and read `scene.render.engine` / assign inside `try/except TypeError` to discover valid engines).
  - Set PBR colors/metallic/roughness on shader node inputs — `material.diffuse_color` only affects viewport shading, not glTF PBR exports.
  - When calling `get_scene_info`, `execute_blender_code`, or `look`, pass `user_prompt` per schema rules.
- **Scale & Transforms:**
  - Work in metric units (`1 Blender Unit = 1 meter`).
  - Apply scale (`Ctrl+A` / `bpy.ops.object.transform_apply(scale=True)`) on static/exploded components so scale = `(1, 1, 1)`.
  - Place each object's origin deliberately at its mechanical pivot or bounding center so Three.js radial explosion & rotation behave predictably.
- **Naming & Collections:**
  - Scene name: `EngineeringUniverse_<Project>`
  - Collections: `01_OuterShell`, `02_InnerCore`, `03_EnergyConduits`, `04_HologramFrames`, etc.
  - Object names: PascalCase/snake_case semantic IDs matching Three.js interaction maps (e.g., `Core_OuterPlate_North`, `Node_Auth_Gateway`, `Tunnel_Gate_03_Testing`).
- **Topology & Poly Budget:**
  - Clean quads/tris, no non-manifold geometry, consistent outward normals, bevels/weighted normals instead of excessive subdivision.
  - Target sensible per-scene triangle budgets (`<= 80k–150k` triangles desktop; provide LOD variants or decimated meshes for mobile where needed).
- **Materials & Web Compatibility:**
  - Use **Principled BSDF** (`Base Color`, `Metallic`, `Roughness`, `IOR`, `Emission Color`/`Strength`, `Normal` map).
  - **Avoid Blender-only procedural shaders** (e.g., complex procedural noise/voronoi/musgrave shader graphs without baking) that glTF exporters drop.
  - Either keep materials clean PBR + texture maps or **bake** procedural normal/roughness/AO detail into efficient power-of-two textures (`512px`–`2048px`).
  - Reuse shared material slots across parts to minimize WebGL draw calls.

---

## 4. GLB Export, Compression & Browser Verification

- **Export Format:** Binary glTF (`.glb`) with `+Y Up` enabled, modifiers applied (except shape-key modifiers preserved appropriately), and custom properties/extras preserved if used for metadata.
- **Optimization:**
  - Enable **Draco** compression in Blender's glTF exporter, or apply **Meshopt** / **KTX2** (BasisU) texture compression in a verified post-export pass (e.g., `gltf-transform`) when Blender's built-in exporter does not emit Meshopt/KTX2 directly, and configure matching decoders in `AssetManager.ts`.
  - Keep texture resolutions disciplined (`512x512` for small UI/accents, `1024x1024`–`2048x2048` max for hero bake maps).
  - Use instancing (`InstancedMesh` in R3F) for repeating tunnel ribs, particles, and identical connectors rather than duplicating heavy mesh data.
- **Mandatory Browser Verification Gate:**
  - **Never** mark an asset complete solely because Blender exported a `.glb` file.
  - Every exported `.glb` must be loaded in the actual Next.js + React Three Fiber web renderer, inspected under both **Dark** and **Light** themes, verified for pivot/exploded offsets/morph targets (`morphTargetInfluences`), and checked via live browser screenshots.
