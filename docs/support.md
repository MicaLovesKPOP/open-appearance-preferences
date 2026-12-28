# Compatibility

No independently verified public release is listed yet. The following Windows desktop pilots require development builds. Audio Limits has a public proposal. The joint test results below come from the project maintainers.

| Project | Capability | Refresh |
|---|---|---|
| [Audio Limits](https://github.com/MicaLovesKPOP/AudioLimits/pull/1) | WinUI main background, local override, shared switch | Registry updates, activation and theme changes |
| WindBar (development build) | WPF automatic taskbar palette, manual exceptions | Registry updates, shell refresh or restart |

[Verification](../ADOPTION.md) covers compiled logic. On Windows the Audio Limits writer and WindBar reader passed an off/on/off round trip in separate processes using a disposable key. The WPF brush check distinguished black from standard dark. An offscreen run of instrumented WinUI and WPF builds also verified live updates, rapid changes, external writes, invalid data, deletion and recreation. Audio Limits rendered opaque black in dark mode and restored its normal backdrop in light mode. WindBar kept both taskbar layers black in Auto and honored manual dark and transparency. The run used an isolated key, skipped audio initialization and did not reserve the desktop taskbar. Full interactive startup, OS high contrast and packaged behavior remain unverified. The demo and local-only controls do not count as cross-app adoption.

[Report adoption](https://github.com/MicaLovesKPOP/open-appearance-preferences/issues/new?template=adoption-report.md) with a version, distribution type, platform, capabilities and evidence.
