# Appearance controls

A reader needs no new controls. Keep the existing app design and localize freely.

| Control | Choices | Scope |
|---|---|---|
| Theme | Follow system, Light, Dark | This app |
| Dark appearance | Follow shared preference, Standard, True black | This app |
| Prefer true black in compatible apps | On or off | Compatible apps for this user |

Explain the shared switch before use. “Use black backgrounds in dark mode for this account. Apps with their own choice keep it.” Show the current state and allow reversal in the same place. Keep it configurable in daylight. Avoid setup prompts.

Use Follow shared preference by default for new users. Preserve prior explicit choices on upgrades. Label a local-only switch “Use true black in this app”. Never silently write a shared setting during refresh, install, upgrade, reset or uninstall.

[Try the offline simulation](demo.html)
