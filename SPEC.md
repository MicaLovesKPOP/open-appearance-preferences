# Open Appearance Preferences v1

## Status

Draft proposal.

## Purpose

Open Appearance Preferences defines small, optional user appearance preferences that applications may respect in addition to operating-system theme settings and accessibility settings.

The first preference is:

`PreferTrueBlackInDarkMode`

It lets a user express:

> When an application is already using dark mode, I prefer true-black or OLED-friendly dark surfaces where practical.

## Goals

- Give users a simple way to request true-black dark mode.
- Let applications support the preference without changing how they already detect light mode or dark mode.
- Provide consistent wording and behavior when applications expose a user-facing setting for the preference.
- Avoid interfering with operating-system dark mode, app-specific theme settings, or accessibility settings.
- Keep implementation simple enough that individual developers, frameworks, and theme libraries can adopt it quickly.

## Non-goals

- This specification does not force applications into dark mode.
- This specification does not replace Windows, macOS, Linux, Android, iOS, browser, or application-level theme settings.
- This specification does not require exact colors.
- This specification does not attempt to detect whether the user's display is OLED.
- This specification is not a full theme system.
- This specification does not require every supporting application to provide a settings UI.

## Preference name

`PreferTrueBlackInDarkMode`

## Meaning

When this preference is enabled, applications should prefer true-black or OLED-friendly surfaces when the application is already using dark mode.

Applications should not apply this preference while using light mode.

## Values

Boolean.

| Value | Meaning |
|---|---|
| Missing | No special preference |
| `false` / `0` | No special preference |
| `true` / `1` | Prefer true-black surfaces in dark mode |

Invalid values must be treated as missing.

## Resolution

1. Preserve accessibility-controlled palettes, forced colors and high contrast. Respect other accessibility preferences throughout.
2. Resolve light or dark normally, including explicit mode and scheduling. A light result ignores this request.
3. Preserve a specific palette, including an explicit Standard, custom theme or True black. Choosing dark mode alone still permits inheritance. Never overwrite saved choices to follow a shared default.
4. If following, use the shared boolean. False or unavailable means normal app styling. A local Standard overrides shared true. Local True black can apply even without a shared request.

Readers support the convention by consuming the shared value and applying it when applicable. Local overrides and shared setters are independent optional capabilities. Local-only apps must describe their scope. No exact UI wording or separate control is required.

## Expected application behavior

If the application is using light mode:

- Ignore `PreferTrueBlackInDarkMode`.

If the application is using dark mode and `PreferTrueBlackInDarkMode` is enabled:

- Prefer black or near-black colors for large base surfaces.
- Prefer pure black, such as `#000000`, for main window backgrounds where practical.
- Use near-black colors where needed for hierarchy, controls, cards, hover states, focus states, dividers, and readability.
- Preserve sufficient contrast for text, icons, focus indicators, and interactive states.
- Avoid decorative glow, bright full-screen surfaces, or high-luminance dark-mode styling where practical.
- Do not change content where color accuracy matters, such as images, videos, charts, maps, documents, previews, or design canvases.

Applications may partially apply or ignore this preference where true black would harm readability, accessibility, brand requirements, content accuracy, or usability.

## Shared desktop bindings

Use one location for the current user. Avoid mirroring or combining sources. Treat unreadable or malformed data as absent. Writers must preserve unrelated values, avoid clobbering unknown schemas and report failures. No elevation, silent enablement, install-time writes or removal on uninstall. Only write on a deliberate shared action. Test visibility from an independent app before claiming shared support.

### Windows desktop

`HKCU\Software\OpenAppearance\Preferences` contains `PreferTrueBlackInDarkMode` as REG_DWORD 1 or 0. Only 1 enables it. New keys should include REG_DWORD SchemaVersion 1. Readers accept the preference without version metadata. No Windows JSON or environment fallback. Earlier draft users should deliberately reselect their preference if they used a fallback.

Read at startup and preferably on activation or theme refresh. Optional live monitoring can use RegNotifyChangeKeyValue. Subscribe before reading, handle creation and deletion, and re-read after notifications. A setter only needs to write the value. No message broadcast or resident helper is required.

### Linux and macOS desktop

Use UTF-8 JSON. Only literal true enables it. Ignore unknown fields. Write via safe replacement, preserving existing fields, and avoid competing writes. Do not repair malformed files without consent.

- Linux uses `$XDG_CONFIG_HOME/openappearance/preferences.json`. Use `~/.config/openappearance/preferences.json` if the base is missing, empty or relative.
- macOS uses `~/Library/Application Support/OpenAppearance/preferences.json`.

```json
{"schemaVersion":1,"preferTrueBlackInDarkMode":true}
```

### Other environments

A CLI can explicitly opt into a separate process binding `OPEN_APPEARANCE_PREFER_TRUE_BLACK_IN_DARK_MODE` (1 or true, 0 or false, case insensitive). Do not combine with desktop storage. A private sandbox copy, app group, website setting or environment variable does not establish desktop-wide support. See [platform guidance](docs/platform-notes.md).

## User interface

Recommended wording is “Prefer true black in compatible apps”. Name the scope and make reversal easy. Keep local-only controls clearly local. Existing product terminology, translations and equivalent controls are welcome. See [UI guidance](docs/user-facing-ui.md).

## Suggested color interpretation

This specification intentionally does not require exact colors.

Recommended interpretation:

| Surface type | Suggested behavior |
|---|---|
| Main app background | Prefer true black |
| Secondary panels | True black or near-black |
| Cards/popovers | Near-black allowed for hierarchy |
| Inputs/buttons | Near-black allowed for affordance |
| Borders/dividers | Low-luminance contrast |
| Text/icons | Must remain readable |
| Focus indicators | Must remain visible |
| Charts/maps/media/documents | Preserve content accuracy |

## Privacy

Applications should not use this preference for fingerprinting, analytics, advertising, or user profiling.

Applications should treat this as a local appearance preference only.

## Accessibility

`PreferTrueBlackInDarkMode` is not an accessibility mode.

It must not override high-contrast mode, forced-color mode, reduced-motion preferences, reduced-transparency preferences, or other accessibility settings.

## Versioning

Draft schema 1. Resolution, privacy, accessibility and data types above define interoperability. Platform-specific guidance outside this document is informative. Keep one shared boolean until adoption demonstrates a need for more.
