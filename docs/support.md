# Compatibility

No independently verified public release is listed yet. The following Windows desktop pilots require development builds.

| Project | Capability | Refresh |
|---|---|---|
| [Audio Limits](https://github.com/MicaLovesKPOP/AudioLimits/pull/1) | WinUI main background, local override, shared switch | Own changes, activation and theme changes |
| [WindBar](https://github.com/MicaLovesKPOP/WindBar/pull/2) | WPF automatic taskbar palette, manual exceptions | Shared message, shell refresh or restart |

[Verification](../ADOPTION.md) covers compiled logic. On Windows the Audio Limits writer and WindBar reader passed an off/on/off round trip in separate processes using a disposable key. The WPF brush check distinguished black from standard dark. Neither app was launched in the interactive desktop. Live UI and packaged behavior still need verification. The demo and local-only controls do not count as cross-app adoption.

[Report adoption](https://github.com/MicaLovesKPOP/open-appearance-preferences/issues/new?template=adoption-report.md) with a version, distribution type, platform, capabilities and evidence.
