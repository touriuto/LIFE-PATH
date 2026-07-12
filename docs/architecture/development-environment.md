# Development Environment

## Required Tools

- Godot Engine 4.7 Standard
- Node.js 24 or later
- Git

## Recommended Tools

- Visual Studio Code or another editor with GDScript support
- Android Studio for Android export
- Xcode on macOS for iOS export

## Local Setup

```powershell
npm install
npm run ci
godot --path .
```

If `godot` is not on PATH, open the project folder from the Godot Project Manager.

## Current Local Verification

This Windows workspace has Node.js and Git available. Godot is not installed on PATH, so Phase 0 downloaded the official Godot 4.7 Windows binary to a temporary folder and verified the project with headless startup.

## Build Targets Planned

- Android: debug export first, signed release later
- iOS: Xcode project export from macOS
- Steam PC: Windows first, macOS/Linux after export presets stabilize

## Version Policy

Godot patch upgrades are allowed after CI and boot-scene verification. Minor version upgrades require an ADR update if export or plugin compatibility changes.
