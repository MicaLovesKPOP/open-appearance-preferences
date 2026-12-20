# Platform guidance

[Authoritative paths and types](../SPEC.md) · [Test instructions](../ADOPTION.md)

- Windows desktop apps use HKCU. Check whether [packaging virtualizes writes](https://learn.microsoft.com/en-us/windows/msix/desktop/desktop-to-uwp-behind-the-scenes) by testing a separate reader.
- Linux uses XDG JSON. Flatpak can redirect configuration into a private directory. Avoid broad filesystem access. A future portal key would need its own agreement. Dark appearance alone says nothing about black.
- macOS uses Application Support JSON where accessible. Do not prompt for broad access. Label sandbox-only settings accurately.
- Android can store a local choice. Consider an optional read-only provider once independent readers exist. Avoid blocking first paint or requiring a companion install.
- iOS and iPadOS can share within authorized app groups. Label that limited scope.
- Web storage is site-local. CSS prefers-color-scheme controls mode only. [Future CSS sketch](../examples/css/future-web-idea.css) is hypothetical. Avoid exposing a new tracking signal.

Framework adapters should return a palette decision, leave mode scheduling alone and require no network. Prioritize a small independent integration before proposing new OS interfaces.
