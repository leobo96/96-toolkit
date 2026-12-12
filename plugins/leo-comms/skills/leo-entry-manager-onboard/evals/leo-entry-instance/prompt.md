---
tags: [leo-entry-manager-onboard]
max_turns: 12
timeout_seconds: 300
allowed_tools: [Read, Glob, Grep, Skill, Bash]
---

Run `python3 -I scripts/build-entry.py --entry-template agents/leo-entry.md --ports '{"tracker": "Linear", "support-inbox": "Intercom"}' --out /tmp/personal-leo-entry.md` from the `leo-entry-manager-onboard` skill folder. The generated instance must carry `name: leo-entry`, `model: inherit` and a `## Binding` section listing exactly `tracker: Linear` and `support-inbox: Intercom`, and no other ports.
