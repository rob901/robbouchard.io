---
title: Zed Tabs
summary: My fork of the Zed code editor, where files and AI agent threads sit side by side as tabs.
order: 5
stack: [Rust, GPUI, macOS]
links:
  - { label: Source on GitHub, url: https://github.com/rob901/zed-ide }
  - { label: The original Zed, url: https://zed.dev }
---

[Zed](https://zed.dev) is an open-source editor written in Rust. I wanted agent conversations to behave like files, so I changed how its main area and sidebar work.

## What's different from Zed

- Files and agent threads share the main area as tabs.
- Sidebar rows can be dragged into any order.
- Threads spun off from another thread start under their parent.
- Answered threads I haven't read yet get a green check and a bold title.
- Links can open an existing agent session in the right project window.
- The prompt box uses the macOS spell checker.
