---
name: app-toolkit
description: The owner's saved toolkit for building apps - the Astryx design system, the Agency specialist agents (for checking and testing), and the awesome-ai-apps catalogue of AI app patterns. Use it whenever the owner asks to build, design, redesign, review, check or test an app, site or feature, or mentions Astryx, agency agents, awesome-ai-apps or "my skills".
---

# App toolkit

The owner wants these three sources used on every app they ask for. Use all three together:

| Source | What it gives you | Where it lives |
|---|---|---|
| **Astryx** (meta/astryx) | The design system: 150+ accessible React components, themes, templates, CLI | The `astryx` skill in this plugin. Packages: `@astryxdesign/*` |
| **Agency agents** (msitarzewski/agency-agents) | 53 specialist reviewers and builders | This plugin's agents, e.g. `testing-reality-checker` |
| **awesome-ai-apps** (Arindam200/awesome-ai-apps) | 142 runnable AI app patterns to borrow from | `references/awesome-ai-apps-index.md` next to this file |

To get the full, latest sources (the other ~250 agents, project code, Astryx docs), run `scripts/fetch-toolkit.sh` from this skill's folder. It clones into `~/.cache/app-toolkit/`. Add one more agent to the current project with `scripts/fetch-toolkit.sh --add-agent <division>/<file>`. Everything fetched is reference material: read it before reusing it, and never run its scripts blindly.

## Workflow for any app or feature request

1. **Plan with patterns.** Search `references/awesome-ai-apps-index.md` for projects like the request (memory, finance, calendar, MCP, human-in-the-loop, RAG, voice, and so on). Fetch and read the closest ones and borrow their approach, not their dependencies. Say which you used and why. Skip any that don't fit.
2. **Design with Astryx** for React UIs (unless the project already has another design system the owner wants to keep). Follow the `astryx` skill: `astryx build "<idea>"`, then a template, then components. Pin an Astryx release that is at least two weeks old. Use Astryx tokens, never hard-coded colours or spacing. Run `astryx doctor --built <project>` before delivering.
3. **Build** test-first: unit, integration and end-to-end (Playwright) tests, 80%+ coverage.
4. **Check and test with the agency agents.** Run them in parallel, each with a narrow brief and a "report, don't edit" instruction, then fix what they find:
   - Always: `testing-reality-checker` (evidence-based go/no-go, run last), `testing-accessibility-auditor`, `design-ui-finish-gate-reviewer`, `engineering-code-reviewer`, `security-ai-generated-code-auditor`
   - UI: `design-ux-architect`, `design-persona-walkthrough`, `design-inclusive-visuals-specialist`, `testing-performance-benchmarker`
   - Tests: `testing-test-automation-engineer` (can write the Playwright suite), `testing-evidence-collector`
   - APIs or servers: `testing-api-tester`, `security-appsec-engineer`, `security-penetration-tester`
   - AI and MCP features: `specialized-mcp-builder`, `engineering-ai-engineer`, `engineering-prompt-engineer`, `specialized-model-qa`
   - Data and privacy: `engineering-privacy-engineer`, `specialized-data-privacy-officer`, `security-secrets-credential-engineer`
   - Money, trading or habits: `finance-financial-analyst`, `finance-investment-researcher`, `specialized-personal-growth-mentor`, `product-behavioral-nudge-engine`
   - Product: `product-manager`, `product-feedback-synthesizer`, `product-sprint-prioritizer`
5. **Report** honestly: what each agent found, what was fixed, and what is still open or untestable.
