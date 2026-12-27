---
title: Claude Code skills
summary: The skills, rules and safety checks I use with Claude Code every day.
order: 7
stack: [Shell, Python, Claude Code]
links:
  - { label: Source on GitHub, url: https://github.com/rob901/skills }
---

- **spinoff** moves a side idea into its own chat, with the full history, while the main conversation carries on.
- **conversation** changes how Claude talks for the rest of a session, such as shorter replies or more teaching.
- **security-check** looks for secrets, personal details and risky code before a commit, then gives a go or no-go.

A hook also runs the security scanner before every commit and push, so a leaked key gets stopped even if I forget to check.
