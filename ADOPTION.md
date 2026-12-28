# Integrate a reader

1. Keep normal light/dark resolution, including schedules. Respect high contrast, forced colors and explicit palette choices.
2. Read the [shared value](SPEC.md) once at startup and on relevant changes. Cache outside rendering loops. A read failure should leave the normal palette intact.
3. Pick your existing black variant for eligible dark surfaces. Do not toggle a setting that forces night mode. Preserve document, photo and chart colors.

## Copy a reader

- C# Windows desktop — copy [the helper](examples/csharp/OpenAppearancePreferences.cs) and use `OpenAppearancePreferences.UseBlack(dark, highContrast, shared, local)` with `shared` from `Read()`. Pass null to inherit, false for Standard or true for True black.
- Electron main process — await [shouldUseTrueBlackDarkMode](examples/javascript/electron-example.js) before showing your window. Pass a protectedPalette callback if the app has its own accessibility settings. Use a generation check if refreshes overlap. Expose only the resolved palette to trusted UI. [Types](examples/javascript/electron-example.d.ts)
- Python — call [should_use_true_black_dark_mode](examples/python/open_appearance.py) with the effective dark flag and protected palette flag.
- Flutter — feed the resolved boolean into a dark theme such as [FlexThemeData.dark](https://pub.dev/documentation/flex_color_scheme/latest/flex_color_scheme/FlexThemeData/dark.html) with darkIsTrueBlack. Leave themeMode unchanged.

Local choices and a [shared control](docs/user-facing-ui.md) are optional. Read-only apps count. A local-only toggle is useful but cannot share a choice.

## Optional Windows live refresh

Copy [PreferenceWatcher.cs](examples/csharp/PreferenceWatcher.cs) alongside the C# reader. Keep one instance for the window lifetime. The callback runs on a worker thread after subscribing and again when data may have changed. Queue the normal refresh on the UI thread, then dispose the watcher when the window closes. Keep startup and activation reads for recovery.

```csharp
var queue = DispatcherQueue; // WinUI window
var watcher = new OpenAppearance.PreferenceWatcher(() => queue.TryEnqueue(RefreshAppearance));
Closed += (_, _) => watcher.Dispose();
```

For WPF use Dispatcher.InvokeAsync instead. RefreshAppearance must read the current preference and apply the resolved palette without writing it back. The watcher handles a missing key without creating it. Verification uses a disposable registry path.

## Verify

From the repository root run `python tests/test_reader.py`, `node tests/reader.cjs` and on Windows `dotnet run --project tests/windows`. [Cases](tests/cases.json) are ordered as dark, protected palette, shared, local (null inherits), expected use of black. No personal preferences are changed.

The reader checks above run without either application. The following cross-app check is optional and requires access to both development builds.

For the two Windows pilots build Release x64 Audio Limits and Release WindBar. Pass trusted absolute paths to AudioLimits.App.dll and WindBar.App.dll with their build outputs intact.

```powershell
.\tests\windows\pilots.ps1 -Audio $audioDll -Wind $windDll
```

The test uses separate processes and a disposable HKCU subkey. It verifies compiled readers, writer and palette decisions. Test real startup, activation, contrast, focus, delayed notifications, packaged storage visibility and restoration separately before claiming release support.

## Windows writers

Keep [the example setter](examples/windows/set-preference.ps1) and [its helper](examples/windows/write-preference.ps1) together. The setter changes the current account. Use only a deliberate user action. The four former registry imports are now reference text because importing them could reset a newer schema.

For a missing version, initialize DWORD 1 when saving. Preserve DWORD 1 when present. Reject every other type and value before changing the preference. Keep unrelated values and surface errors. This check assumes a single writer during the operation.

Run `powershell -NoProfile -File tests/windows/write-preference.test.ps1` for the [in-memory writer cases](tests/windows/write-preference.test.ps1). They cover both directions with absent, supported and unsupported versions. Verify Windows permissions, actual persistence and independent reader behavior separately in an isolated test account.
