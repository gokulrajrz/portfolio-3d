---
name: engineering-universe-orchestrator
description: >-
  Orchestrates the end-to-end 8-phase build of Project: Engineering Universe.
  Use when starting implementation, planning phase transitions, coordinating
  Blender asset work with WebGL/Next.js development, or verifying the 16-point
  Definition of Done.
---

# Engineering Universe Build Orchestrator

Follow this runbook to deliver the complete production portfolio rather than stopping at a plan or prototype.

## Authoritative Specs
Read before starting any phase:
- [IMPLEMENTATION_ROADMAP.md](../../../docs/IMPLEMENTATION_ROADMAP.md)
- [ARCHITECTURE.md](../../../docs/ARCHITECTURE.md)
- [DESIGN.md](../../../docs/DESIGN.md)
- [STORYBOARD.md](../../../docs/STORYBOARD.md)

## Execution Sequence

1. **Phase 1 — Audit & Dependency Verification**
   - Inspect existing files, `package.json`, Node/npm versions, and deployment config.
   - Check currently exposed MCP tools for Blender MCP connectivity before planning 3D asset execution.
   - Verify version compatibility across Next.js App Router, React 19, TypeScript strict mode, `three`, `@react-three/fiber` v9, `@react-three/drei`, `gsap`, Tailwind CSS, and `next-themes`.

2. **Phase 2 — Web Foundation**
   - Scaffold the `src/` layout from `docs/ARCHITECTURE.md`.
   - Set up Light/Dark/System theme tokens (`next-themes`) and accessible navigation (`/`, `/about`, `/work`, `/lab`, `/contact`).
   - Activate `content-and-brand-guardrails` to populate `src/content/` cleanly.

3. **Phase 3 — Live Blender Asset Production**
   - Activate `blender-mcp-pipeline`.
   - Build and save all 6 `.blend` projects in `assets/blender/` and export Draco/Meshopt `.glb` files to `public/models/`.
   - **Blocker Gate:** If Blender MCP is disconnected, report exact diagnostics and do not fake 3D models.

4. **Phase 4 — Persistent 3D Engine**
   - Activate `r3f-cinematic-engine`.
   - Implement the 11 core subsystems and verify every exported `.glb` in the live browser renderer.

5. **Phase 5 & 6 — 8 Chapters + Verified Content**
   - Activate `chapter-storytelling-builder` and integrate Chapters `00`–`07` with all 4 mandatory 3D experiences and non-gated semantic HTML content.

6. **Phase 7 & 8 — Optimization & Production Validation**
   - Activate `portfolio-qa-and-perf`.
   - Measure Web Vitals, FPS, GPU memory, `axe-core` accessibility, Playwright E2E + visual screenshots, and run `next build` static export.
   - Update `README.md` at each major phase milestone so build status, assets, scripts, and documented limitations stay accurate.

## Definition of Done Gate
- **No Hero-Only Settlement:** Never treat Chapter 00 (hero) alone as sufficient. Every finished milestone must deliver all 8 chapters (`awakening`, `core`, `products`, `architecture`, `intelligence`, `infrastructure`, `evolution`, `connection`), all 6 `.blend` source files preserved in `assets/blender/`, and all 6 exported `.glb` files integrated in `public/models/`.
- Do not mark the project complete until all 16 items in `docs/IMPLEMENTATION_ROADMAP.md` are verified against real tool outputs and browser screenshots.
