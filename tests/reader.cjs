const assert = require("node:assert/strict");
const reader = require("../examples/javascript/electron-example.js");
for (const [dark, protectedPalette, shared, local, expected] of require("./cases.json")) {
  assert.equal(reader.useBlack(dark, protectedPalette, shared, local), expected);
}
for (const value of ["0x0","0x1","0x10","0x11","0x001","1","0x1x"]) {
  assert.equal(reader.parseRegistry("    PreferTrueBlackInDarkMode    REG_DWORD    " + value + "\r\n"),
    ["0x1","0x001"].includes(value));
}
assert.equal(reader.parseRegistry("PreferTrueBlackInDarkMode REG_SZ 0x1"),false);
console.log("JavaScript cases passed");

// Supply an isolated Electron theme without starting a browser process.
const fs = require("node:fs");
const vm = require("node:vm");
const theme = { shouldUseDarkColors: true, shouldUseHighContrastColors: true };
const exportsForTest = {};
vm.runInNewContext(fs.readFileSync(require.resolve("../examples/javascript/electron-example.js"), "utf8"), {
  require: name => name === "electron" ? { nativeTheme: theme } : require(name),
  module: exportsForTest, process
});
(async () => {
  const choose = exportsForTest.exports.shouldUseTrueBlackDarkMode;
  assert.equal(await choose({local:true}),false);
  theme.shouldUseHighContrastColors = false;
  assert.equal(await choose({local:true}),true);
  theme.inForcedColorsMode = true;
  assert.equal(await choose({local:true}),false);
})().catch(error => { console.error(error); process.exitCode = 1; });
