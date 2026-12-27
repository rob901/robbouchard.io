---
title: Desktops
summary: A Mac menu bar tool that saves a desktop's windows and reopens them later at the same sizes and positions.
order: 3
featured: true
stack: [Lua, Hammerspoon, macOS]
links:
  - { label: Source on GitHub, url: https://github.com/rob901/desktop-spaces }
---

Save the windows on a desktop under a name, then open that set again whenever you need it. Chrome windows come back in the right profile, and each saved desktop can have its own keyboard shortcut.

Closing a desktop also quits any app that has nothing left open, which frees up memory. Where macOS allows it, those apps keep their state for next time.

It's built on [Hammerspoon](https://www.hammerspoon.org), and saved desktops are plain JSON files you can edit by hand.
