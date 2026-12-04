# Narrative Storyboard & Mandatory 3D Experiences — Project: Engineering Universe

## Continuity Principle
The website must read and feel like **one continuous spatial journey**, not eight isolated animation widgets. Each chapter transitions smoothly into the next through continuous camera choreography, particle bridges, and physical transformations of the Engineering Core.

---

## Eight Interconnected Narrative Chapters

### Chapter 00 — THE AWAKENING
- **Visual Sequence:**
  1. Begins in a near-empty, deep spatial void.
  2. A distant volumetric/point light ignites.
  3. Thousands of particles drift and accelerate toward a central gravity well.
  4. Metallic fragments emerge from shadow and snap into precision alignment, forming the **Engineering Core**.
  5. Camera glides smoothly toward the assembled core.
- **Copy Reveal:**
  - Headline: `"Engineering what's next."`
  - Supporting statement: `"I build intelligent products, scalable systems and meaningful digital experiences."`
- **Interactions & Pacing:**
  - Mouse/pointer-responsive camera parallax and subtle particle repulsion/attraction.
  - Subtle ambient environmental drift and slow core rotation.
  - Optional cinematic introduction with an immediately visible **Skip Intro** control and a clear **Explore** CTA.
  - **Pacing Rule:** Deliver an immediate visual impression within the first second; never trap visitors behind an unskippable or overly long intro animation.

### Chapter 01 — THE ENGINEERING CORE
- **Visual Sequence:**
  - Camera orbits a detailed mechanical 3D core (`engineering-core.glb`).
  - Core separates smoothly along radial/axial vectors into **genuine 3D exploded geometry**:
    - Metallic outer housing layers
    - Internal mechanical substructures & bearings
    - Glowing energy pathways / conduits
    - Floating orbital sub-components
    - Precision bevels, chamfers, and fastener details
- **Interactions:**
  - Each exploded component maps to a verified engineering capability (e.g., Product Engineering, Full-Stack Systems, Security & Auth, Cloud & Automation, AI Integration).
  - Drag-to-rotate, zoom inspection, hover highlight, and click/keyboard selection revealing contextual capability details.

### Chapter 02 — THE PRODUCT UNIVERSE
- **Visual Sequence:**
  - The core expands outward into a connected product ecosystem (`product-universe.glb`).
  - **SkillPassport** is featured as the primary case study.
  - Visualize real spatial relationships among six core domain nodes:
    1. **Learners**
    2. **Skills**
    3. **Learning journeys**
    4. **Assessments**
    5. **Opportunities**
    6. **Product experiences**
  - Surround nodes with **actual 3D floating holographic interface panels** (translucent multi-layered glass frames, animated telemetry, depth separation).
- **Interactions:**
  - Hover/click nodes and holographic panels to inspect relationships and open full case studies.
  - Every case study includes all 9 required sections: Problem, Context, My role, Engineering approach, Architecture, Technical decisions, Challenges, Verified outcomes, Technologies used.
  - **Confidentiality Rule:** Strictly generalized/sanitized SkillPassport presentation; zero confidential production details.

### Chapter 03 — THE SYSTEMS UNIVERSE
- **Visual Sequence:**
  - Product modules disassemble and re-link into a large distributed systems topology (`architecture-universe.glb`).
  - Represent 7 core architectural layers:
    1. **Frontend**
    2. **APIs**
    3. **Authentication** (highlighting Distributed Authentication Architecture)
    4. **Backend services**
    5. **Databases**
    6. **Cloud infrastructure**
    7. **External integrations**
  - Animated data-flow splines and moving signal particles travel along active edges.
- **Interactive Architecture Explorer:**
  - Selecting any node triggers:
    1. Smooth camera focus glide toward the selected component.
    2. Component highlight + active glow.
    3. Connected upstream/downstream edges illuminated.
    4. Contextual architecture panel displayed (responsibilities, failure modes, trade-offs, technologies).
    5. Unrelated components visually subdued (dimmed/desaturated) to clarify signal over noise.
  - **Rule:** Must function as a genuine, educational architecture explorer using sanitized patterns — not mere decorative eye candy.

### Chapter 04 — THE INTELLIGENCE LAB
- **Visual Sequence:**
  - Distributed nodes reconfigure into neural-network-inspired geometric lattices (`intelligence-lab.glb`).
  - Visual elements: processing nodes, model-routing pathways, directional data streams, glowing geometric cores, and multi-depth spatial holographic panels.
- **Content & Honesty Rule:**
  - Show real AI engineering considerations: model integration, multi-model routing, intelligent workflow orchestration, fallbacks, latency/reliability, and evaluation/guardrails.
  - **Honesty Guardrail:** Explicitly frame this as an architectural visualization of AI engineering patterns; never falsely claim a live LLM/AI system is executing inside the scene when it is a visualization.

### Chapter 05 — THE INFRASTRUCTURE TUNNEL
- **Visual Sequence:**
  - Immersive forward camera fly-through inside a modular 3D infrastructure corridor (`infrastructure-tunnel.glb`).
  - Represents the 5-stage software delivery pipeline:
    `Development → Build → Testing → Staging → Production`
  - Visual elements: server-rack/blade monoliths, modular deployment gates, connected fiber/data conduits, processing nodes, moving light trails, strong atmospheric perspective and depth.
- **Interactions:**
  - Scroll/playback drives intentional cinematic forward progression; visitors can pause or select any of the 5 pipeline stages to inspect gates, checks, environment management, and automation practices.

### Chapter 06 — EVOLUTION
- **Visual Sequence:**
  - Infrastructure structures dissolve into controlled particle clouds and **physically morph** into new sculptural geometric forms (`morphing-geometry.glb` + custom morph targets/shaders).
- **Content & Timeline:**
  - Introduces Gokul Raj's professional journey, engineering philosophy, technical breadth, leadership, and continuous learning.
  - Integrates an interactive **3D career timeline** synchronized with geometric morph stages.
  - **Integrity Guardrail:** Never fabricate employment dates, titles, or achievements; use editable placeholders where exact dates/records are not explicitly supplied.

### Chapter 07 — THE CONNECTION
- **Visual Sequence:**
  - The spatial universe pulls calmly back toward the origin.
  - Individual modules, conduits, and outer rings smoothly re-converge and lock back into the unified **Engineering Core**.
  - Environment quiets into minimal, serene lighting and restrained composition.
- **Closing Reveal & Actions:**
  - Statement: `"Complexity is inevitable. Clarity is engineered."`
  - Direct, non-gated calls to action inside a memorable spatial composition (not a generic footer):
    - **Explore projects** (`/work` or Chapter 02 jump)
    - **Download résumé** (`public/resume/...`)
    - **LinkedIn**
    - **Contact** (`/contact` or accessible contact panel)

---

## Four Mandatory Advanced 3D Experiences

None of these four may be substituted with CSS animations, SVG graphics, or flat 2D `<canvas>` drawings:

| Experience | Required Implementation | Forbidden Shortcuts |
| :--- | :--- | :--- |
| **A. Exploded 3D Objects** | Real Blender-modeled multi-part `.glb` assemblies with independent per-mesh radial/axial transforms, smooth assembly/reassembly timelines, orbital/zoom inspection, raycast selection, and metallic/emissive PBR lighting. | Single-mesh objects, CSS 3D transforms, static images. |
| **B. Holographic Interfaces** | Real Three.js / R3F spatial UI panels positioned in 3D space with multi-layer depth offsets, physical/translucent glass shaders, animated procedural/canvas telemetry textures, pointer-reactive tilt, camera-aware framing, and crisp readability on desktop & mobile. | Pure DOM overlays pretending to be 3D meshes without spatial integration. |
| **C. Cinematic Camera Fly-Throughs** | Custom Catmull-Rom / Bezier spline paths, eased acceleration/deceleration, scroll-synchronized progression, interpolated look-at targets, FOV/depth cues, and dedicated mobile camera choreography. | Abrupt `position.set()` jumps or linearly scaling desktop rigs down. |
| **D. Actual Object Morphing** | Genuine geometric transformation via Blender shape keys / glTF `morphTargetInfluences`, matching-topology vertex interpolation, custom GLSL vertex displacement shaders, particle-assisted bridge transitions, and synchronized material/light shifts. | Opacity cross-fades (`opacity: 1 -> 0` / `0 -> 1`) pretending to be morphing. |
