# Open Appearance Preferences

**Choose true black once. Enjoy it across compatible apps.**

When an app is dark, it can use black backgrounds automatically. Light mode, accessibility settings and your own theme choices take priority.

**Draft v1 · [Try the offline demo](docs/demo.html) · [User guide](docs/for-users.md) · [Support list](docs/support.md) · [Implementation guide](ADOPTION.md) · [Specification](SPEC.md)**

Download the demo using GitHub’s download button and open it locally. Try switching both apps to true black, choosing Standard in just one, then changing the system to Light. Nothing leaves the page.

## For users

In a supporting app look under **Settings → Appearance → Prefer true black in compatible apps**. Turning it off writes a disabled value. Use the demo for testing until you have a [version-aware writer](ADOPTION.md#windows-writers). Pick a specific look inside an app to make an exception. Only apps with shared support participate. The Windows pilots are development builds.

## For developers

Already offer a black palette? Select it when the active dark palette is automatic and the shared request is enabled. Keep your existing theme names and controls.

```text
if accessibility controls the palette or the app is light: keep that palette
else if the user chose a specific palette: keep that choice
else if shared preference is true: use the black variant where practical
else: keep the app default
```

Copy a reader for [Windows C#](examples/csharp/OpenAppearancePreferences.cs), [Python](examples/python/open_appearance.py) or [Electron with TypeScript declarations](examples/javascript/electron-example.js). No registration, account, daemon or mandatory dependency. Read-only integration counts.

[Design rationale](RATIONALE.md) · [Platform notes](docs/platform-notes.md) · [UI examples](docs/user-facing-ui.md) · [Review and evidence](docs/rulebook.md) · [Contributing](CONTRIBUTING.md) · [CC0](LICENSE)
