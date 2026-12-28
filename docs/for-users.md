# Prefer black backgrounds at night

[Check support](support.md) first. Download [the demo](demo.html) and open it in a browser to experiment without changing any settings.

## Windows pilots

Preview the effect in the demo first. In a development build of Audio Limits, open **Settings → Appearance**, note your original choice and try **True black** or **Standard** under **Dark appearance**. Restore that choice when finished. Local choices override the shared request for this app.

Leave the account-wide switch alone in earlier pilots. They may change settings written by a newer app. If a compatible writer reports an unsupported version, keep the current settings and use a local choice. Turning off a supported shared preference writes zero. It does not restore an absent value.

## Windows examples

The earlier registry imports could overwrite a newer schema. Their text is retained for reference only. Developers can [review the guarded writer and verification steps](../ADOPTION.md#windows-writers). A setting alone cannot add support to an app.

## Linux and macOS

Use a compatible setter or follow [the JSON instructions](../SPEC.md). Preserve other entries in an existing file. Set the boolean to false to undo. Sandboxed apps may see only their own settings.
