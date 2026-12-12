# Claude toolkit

A Claude Code plugin marketplace with one plugin, **app-toolkit**: use it in any project.

- **`astryx` skill:** the Astryx design system (meta/astryx).
- **`business-website-builder` skill:** interviews a business owner, then builds a premium small-business site (Next.js 16, Tailwind 4, scroll-scrubbed AI hero, enquiry form, admin panel, privacy page) with checks and launch steps. Includes 84 DESIGN.md references, VengeanceUI and Uiverse Galaxy indexes, ready-made components, and lessons from real builds.
- **`app-toolkit` skill:** the workflow for any app request. It plans with awesome-ai-apps patterns (index of 142 projects included), designs with Astryx, builds test-first, then checks and tests with the agents below.
- **53 agents** from The Agency (msitarzewski/agency-agents) covering testing, design, engineering, security, product and finance, e.g. `testing-reality-checker`, `testing-accessibility-auditor`, `design-ui-finish-gate-reviewer`, `security-ai-generated-code-auditor`.

## Install (once, works in every project)

In Claude Code:

```
/plugin marketplace add faygo3010/claude-toolkit
/plugin install app-toolkit@faygo-toolkit
```

Then restart Claude Code. Check it with `/plugin` (app-toolkit should be listed as enabled). Update later with `/plugin marketplace update faygo-toolkit`.

## Cloud sessions (claude.ai/code)

Cloud sessions start fresh, so add this to a repo's `.claude/settings.json` to have the plugin load automatically there:

```json
{
  "extraKnownMarketplaces": {
    "faygo-toolkit": { "source": { "source": "github", "repo": "faygo3010/claude-toolkit" } }
  },
  "enabledPlugins": { "app-toolkit@faygo-toolkit": true }
}
```

## Credits

- Astryx skill: github.com/meta/astryx (MIT)
- Agents: github.com/msitarzewski/agency-agents (MIT). Each agent file names its upstream file and commit.
- Pattern index: github.com/Arindam200/awesome-ai-apps (MIT)
- business-website-builder bundles: github.com/VoltAgent/awesome-design-md, github.com/Ashutoshx7/VengeanceUI, github.com/uiverse-io/galaxy (all MIT; licences inside the skill)
