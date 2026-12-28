# Reviewing a preference change

[Project home](../README.md) | [Draft specification](../SPEC.md) | [Integration guide](../ADOPTION.md)

## What is shared?

MicaLovesKPOP maintains this draft. The [resolution rules](../SPEC.md#resolution) define how readers interpret the preference. The demo, examples and UI suggestions illustrate those rules. Keep the shared request to one boolean. A reader can support the draft without writing a preference or adding a new control.

For example, set the shared request to true while an app is dark. A reader following the shared choice can use its black palette. A second app with an explicit Standard choice keeps that choice. Switch both to light mode and confirm that neither app applies the dark-mode request. Check protected palettes separately.

## Evidence and changes

- Follow [the contribution guide](../CONTRIBUTING.md). State the problem, affected binding, expected behavior, older reader behavior and migration implications. Preserve previous draft references when meaning changes.
- Update the specification, relevant readers and [shared cases](../tests/cases.json) together when behavior changes. Keep the [manifest](../MANIFEST.md) current. Record which checks ran on which platform and what remains untested.
- Distinguish a development pilot from a released integration in the [support list](support.md). A passing reader test does not demonstrate a packaged app. Identify the version, platform, capabilities and refresh behavior. For a shared setter, verify the result in an independent reader.
- Link only evidence the audience can open. Describe the test setup and limitations for private pilots. Do not include private logs, account names or device-specific settings.

The [license](../LICENSE) covers this project. Integrating applications retain their own terms. Mekalori assisted with documentation. This review used the Mica Labs Standard and Software profiles, edition 2.0, revision cc0187264760, on 28 December 2026.

## Review a proposed preference

Compare the same application with the proposed preference, its current platform default and a local override alone. Identify the user choice each option preserves or loses. Record reader versions, observed fallback and unresolved platform behavior with the proposal. Leave the next compatibility check to the relevant reader maintainer.

Use the General Project Rulebook v1.9 and Mica Labs Repository Design Standard 2.0 at `cc0187264760` for material changes. Explain the recommendation and its limits in the existing record. Keep operating details private.
