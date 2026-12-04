# Performance & Accessibility Engineering — Project: Engineering Universe

## 1. Measurable Performance Targets

These targets are **measured in real browser runs**, never assumed:
- **LCP (Largest Contentful Paint):** `<= 2.5s`
- **INP (Interaction to Next Paint):** `<= 200ms`
- **CLS (Cumulative Layout Shift):** `<= 0.1`
- **Lighthouse Mobile Performance:** `>= 90`
- **Desktop Frame Rate:** `60 FPS` sustained
- **Mobile Frame Rate:** `30–60 FPS` sustained

---

## 2. 3D Runtime & Memory Optimization Architecture

### Progressive & Lazy Asset Loading
- Load **Chapter 00 (`engineering-core.glb`)** and critical environment lighting first so initial interaction is near-instant.
- Prefetch upcoming chapter assets (`product-universe.glb`, `architecture-universe.glb`, etc.) opportunistically in idle callbacks or 1 chapter ahead of current scroll position.
- Never block initial semantic HTML paint (`LCP`) on heavy downstream chapter `.glb` downloads.

### Adaptive Quality Tiers (`AdaptiveQuality.tsx`)
Automatically classify into `high` (desktop GPU), `medium` (tablet / integrated GPU), and `low` (mobile / battery saver):
- **Dynamic Pixel Ratio (DPR):** Clamp `[1, 2]` on desktop, `[1, 1.5]` on tablet, `[1, 1.25]` on mobile; step down dynamically if rolling average frame time exceeds `20ms`.
- **Particle Budgets:** Scale particle counts per tier (e.g., Desktop `4000–6000`, Tablet `2000`, Mobile `800–1200`).
- **Post-Processing:** Subtle bloom/tone-mapping on desktop only when frame budget allows; disable expensive multi-pass bloom on mobile.
- **Instancing & LOD:** Use `THREE.InstancedMesh` for repeating tunnel ribs, network packets, and structural fasteners; swap simplified LOD meshes on mobile.

### Visibility & On-Demand Rendering
- **Tab Visibility Suspension:** Listen to `document.visibilitychange` and pause `useFrame` / GSAP tickers when hidden.
- **On-Demand Rendering When Idle:** Switch R3F `frameloop` or render throttling when scene motion is paused, Reduced-Motion is active, or camera/particles settle after interaction.

### GPU Memory Lifecycle & Leak Prevention
- Explicitly `.dispose()` geometries, materials, textures, and render targets when any temporary effect or fallback unmounts.
- Monitor `gl.info.memory.geometries` and `gl.info.memory.textures` across full 00 → 07 → 00 scroll sweeps to verify zero monotonic leaks.

### WebGL Context-Loss & Fallback System
- Attach `webglcontextlost` (`e.preventDefault()`) and `webglcontextrestored` handlers on the persistent Canvas element.
- Detect WebGL unavailability, context-loss failure, or user **"Disable 3D Mode"** toggle and transition smoothly to `WebGLFallback` using curated static renders (`public/fallbacks/`) while preserving 100% of portfolio content, navigation, and case studies.

---

## 3. Accessibility (WCAG & Semantic Parity)

1. **Semantic HTML First:** Every heading, narrative statement, capability description, 9-part case study, architecture node breakdown, career timeline milestone, résumé download, and contact link exists in standard accessible DOM elements (`main`, `section`, `nav`, `article`, `button`, `a`).
2. **Keyboard Navigation for 3D Interactions:**
   - Provide focusable DOM proxy buttons/controls synchronized with 3D selectable objects (Core components, SkillPassport nodes, Systems architecture nodes, Tunnel stages).
   - Pressing `Enter`/`Space` triggers the exact same camera focus & inspector panel as clicking in 3D.
   - Support `Escape` to close active inspector drawers and return camera focus.
   - Maintain crisp `:focus-visible` outlines in both Light and Dark themes.
3. **Reduced-Motion Support:**
   - Honor `@media (prefers-reduced-motion: reduce)` on initial load AND expose a manual **Reduced-Motion** toggle in the persistent HUD.
   - When active: eliminate continuous camera drift/parallax, replace long spline fly-throughs with smooth damped transitions or instant chapter jumps, and freeze particle turbulence.
4. **Non-Gating Guarantee:** Résumé (`/resume/...` or direct download), projects (`/work`), and contact (`/contact`) remain reachable in 1 click at all times.
