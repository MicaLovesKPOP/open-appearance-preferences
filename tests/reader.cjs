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
