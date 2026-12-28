"""CC0. Read the platform default. No writes or third-party imports."""
import json
import os
import sys
from pathlib import Path


def prefer_true_black_in_dark_mode():
    try:
        if sys.platform == "win32":
            import winreg
            with winreg.OpenKey(winreg.HKEY_CURRENT_USER,
                                r"Software\OpenAppearance\Preferences") as key:
                value, kind = winreg.QueryValueEx(key, "PreferTrueBlackInDarkMode")
                return kind == winreg.REG_DWORD and value == 1
        if sys.platform == "darwin":
            folder = Path.home() / "Library/Application Support/OpenAppearance"
        elif sys.platform.startswith("linux"):
            base = Path(os.getenv("XDG_CONFIG_HOME") or ".")
            folder = (base if base.is_absolute() else Path.home() / ".config") / "openappearance"
        else:
            return False
        data = json.loads((folder / "preferences.json").read_text(encoding="utf-8-sig"))
        return isinstance(data, dict) and data.get("preferTrueBlackInDarkMode") is True
    except (OSError, ValueError, RuntimeError, ImportError):
        return False


def should_use_true_black_dark_mode(app_is_using_dark_mode,
                                    accessibility_forced_colors_enabled=False,
                                    local=None):
    if accessibility_forced_colors_enabled or not app_is_using_dark_mode:
        return False
    return prefer_true_black_in_dark_mode() if local is None else local is True
