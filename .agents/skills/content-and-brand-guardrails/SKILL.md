---
name: content-and-brand-guardrails
description: >-
  Authors and validates all portfolio copy, profile data, case studies, career
  timeline entries, and metadata in src/content/ for Gokul Raj. Use whenever
  writing or editing biographical text, project descriptions, SkillPassport case
  studies, architecture explanations, or résumé/contact content.
---

# Content & Brand Guardrails

Reference: [DESIGN.md](../../../docs/DESIGN.md)

## Verified Owner Profile
- **Name:** Gokul Raj
- **Positioning:** `Product Engineering Lead | Full-Stack Engineer | Systems Architecture | AI Engineering`
- **Verified Experience Areas (12):** Product engineering, Full-stack development, React and JavaScript, REST API development, Database architecture, Cloud infrastructure, Authentication and security, Distributed systems, AI integrations, Technical planning, Debugging and testing, Deployment and engineering coordination.
- **Featured Project Pillars (4):**
  1. **SkillPassport** — AI-powered learning and employability platform
  2. **Distributed Authentication Architecture** — Secure auth, session management, multi-role access control
  3. **AI Infrastructure** — AI integrations, model routing, intelligent workflows
  4. **Cloud & Platform Engineering** — Deployment, infrastructure planning, environment management, engineering automation

## Mandatory 9-Section Case Study Schema
Every case study in `src/content/projects/` must enforce these 9 typed fields:
1. `problem`
2. `context`
3. `role`
4. `engineeringApproach`
5. `architecture`
6. `technicalDecisions`
7. `challenges`
8. `verifiedOutcomes`
9. `technologiesUsed`

## Non-Negotiable Content Rules
1. **Inspect Supplied Info First:** Check existing repo files or user-supplied data before drafting copy.
2. **Zero Fabrication:** Never invent metrics, user counts, percentages, dates, employment durations, company claims, or business outcomes.
3. **Structured Editable Placeholders:** When verified metrics, dates, or specific outcomes are not supplied, insert clear typed placeholders (e.g., `[PLACEHOLDER: Verified outcome metric or milestone]`) and flag them in `docs/IMPLEMENTATION_ROADMAP.md` / final notes.
4. **Confidentiality Wall:** **Never** expose confidential Rareminds or SkillPassport production data, internal table/API secrets, customer info, or proprietary internals—even if related MCP servers exist in the environment. Use generalized, sanitized architectural descriptions only.
5. **Non-Gating & Semantic Visibility:** Keep résumé download, project case studies, and contact information accessible in plain semantic HTML at all times—never hidden exclusively in WebGL or locked behind puzzle/scroll completion.
