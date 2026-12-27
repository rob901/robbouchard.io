---
title: DesktopKit and widgets
summary: A Swift framework for macOS widgets that live on the desktop itself, plus the two apps I've built with it.
order: 2
featured: true
stack: [Swift, SwiftPM, macOS]
links:
  - { label: Framework on GitHub, url: https://github.com/rob901/desktop-widgets }
  - { label: Apps on GitHub, url: https://github.com/rob901/desktop-apps }
---

DesktopKit puts windows just above the desktop icons and behind every app. They appear on every Space and stay usable during Show Desktop. The framework handles dragging, snapping, collapsing, saving and preferences, so each widget only supplies its content.

## Desktop Notes

Sticky notes with rich text and colors that stay on the desktop. Notes snap together and collapse to a single bar.

## Claude Usage

Shows how much of a Claude plan's session and weekly limits have been used, with a chart of the last day or week. It reads a file the Claude desktop app already keeps, so it needs no sign-in.
