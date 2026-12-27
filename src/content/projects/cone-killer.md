---
title: Cone Killer
summary: An autocross driving game for Android. Race a random cone course against the clock with one finger.
order: 4
stack: [Godot 4, GDScript, Android]
links:
  - { label: Source on GitHub, url: https://github.com/rob901/cone-killer }
images:
  - { src: ../../assets/cone-killer-driving.png, alt: "A red car heading for a gate of orange cones at 70 mph, 3.50 seconds into a run" }
  - { src: ../../assets/cone-killer-results.png, alt: "The results panel after a run, showing a DNF for missing a cone" }
---

Hold a finger down and the car accelerates. Drag to steer, and lift to coast. Turning costs speed, so the quick way around is the smooth one.

The rules come from real autocross. Every cone you hit adds two seconds. Pass a cone on the wrong side, miss a gate or leave the lot, and the run is a DNF.

## How it's built

Courses are generated from a number, so the same number always gives the same course. The tests include an autopilot that drives the generated courses without a window, which is how the project checks that a course can be driven.

## Try it

There is no store release. The README covers running it on a computer with Godot, or installing it on an Android phone.
