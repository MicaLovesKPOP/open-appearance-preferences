// CC0. Main process only. Read once during startup or refresh, never per frame.
const fs = require("node:fs/promises");
const os = require("node:os");
const path = require("node:path");
const execFile = require("node:util").promisify(require("node:child_process").execFile);

function parseRegistry(text) {
  return /^[ \t]*PreferTrueBlackInDarkMode[ \t]+REG_DWORD[ \t]+0x0*1[ \t]*$/im.test(text);
}

async function preferTrueBlackInDarkMode() {
  try {
    if (process.platform === "win32") {
      const reg = path.join(process.env.SystemRoot, "System32", "reg.exe");
      const { stdout } = await execFile(reg, [
        "query", "HKCU\\Software\\OpenAppearance\\Preferences", "/v", "PreferTrueBlackInDarkMode"
      ], { windowsHide: true, timeout: 2000 });
      return parseRegistry(stdout);
    }
    const xdg = process.env.XDG_CONFIG_HOME || "";
    const base = path.isAbsolute(xdg) ? xdg : path.join(os.homedir(), ".config");
    if (!["darwin", "linux"].includes(process.platform)) return false;
    const dir = process.platform === "darwin"
      ? path.join(os.homedir(), "Library/Application Support/OpenAppearance")
      : path.join(base, "openappearance");
    const data = await fs.readFile(path.join(dir, "preferences.json"), "utf8");
    return JSON.parse(data.replace(/^\uFEFF/, ""))?.preferTrueBlackInDarkMode === true;
  } catch {
    return false;
  }
}

function useBlack(dark, protectedPalette, shared, local = null) {
  return dark && !protectedPalette && (local ?? shared) === true;
}

// Recheck accessibility after awaiting I/O. Pass an explicit app mode when applicable.
async function shouldUseTrueBlackDarkMode({ local = null, isDark, protectedPalette } = {}) {
  const theme = require("electron").nativeTheme;
  const shared = local == null && await preferTrueBlackInDarkMode();
  return useBlack(isDark?.() ?? theme.shouldUseDarkColors,
    Boolean(theme.shouldUseHighContrastColors || theme.inForcedColorsMode || protectedPalette?.()),
    shared, local);
}

module.exports = { preferTrueBlackInDarkMode, shouldUseTrueBlackDarkMode, parseRegistry, useBlack };
