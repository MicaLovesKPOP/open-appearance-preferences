# Prefer black backgrounds at night

[Check support](support.md) first. Download [the demo](demo.html) and open it in a browser to experiment without changing any settings.

## Windows pilots

In Audio Limits open Settings → Appearance. Leave Dark appearance on Follow shared preference and turn on Prefer true black in compatible apps. Choose Auto in WindBar and turn off backgroundless surfaces. Both should use black in Windows app dark mode. Try switching Windows back to light. Explicit local choices stay in place.

Turn the same switch off to withdraw the shared request. If one app still looks black, check its own theme. Some apps need to restart.

### Advanced Windows setup

Review and download the [enable](../examples/windows/enable-true-black.reg) or [disable](../examples/windows/disable-true-black.reg) file, then open it to import the preference for your Windows account. These files only set the request. They do not install support.

## Linux and macOS

Use a compatible setter or follow [the JSON instructions](../SPEC.md). Preserve other entries in an existing file. Set the boolean to false to undo. Sandboxed apps may see only their own settings.
