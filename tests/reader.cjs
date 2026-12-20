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
  if (["darwin","linux"].includes(process.platform)) {
    const os = require("node:os"), path = require("node:path");
    const dir = fs.mkdtempSync(path.join(os.tmpdir(),"oap-"));
    const before = {...process.env};
    try {
      process.env.HOME = dir;
      process.env.XDG_CONFIG_HOME = path.join(dir,"config");
      process.env.OPEN_APPEARANCE_PREFER_TRUE_BLACK_IN_DARK_MODE = "1";
      const file = path.join(dir,process.platform === "darwin" ?
        "Library/Application Support/OpenAppearance/preferences.json" :
        "config/openappearance/preferences.json");
      fs.mkdirSync(path.dirname(file),{recursive:true});
      assert.equal(await reader.preferTrueBlackInDarkMode(),false);
      for(const value of [true,false,1,"true",null]) {
        fs.writeFileSync(file, JSON.stringify({preferTrueBlackInDarkMode:value}));
        assert.equal(await reader.preferTrueBlackInDarkMode(),value===true);
      }
    } finally {
      for (const k of ["HOME","XDG_CONFIG_HOME","OPEN_APPEARANCE_PREFER_TRUE_BLACK_IN_DARK_MODE"]) {
        if(before[k]===undefined) delete process.env[k]; else process.env[k]=before[k];
      }
      fs.rmSync(dir,{recursive:true,force:true});
    }
  }
  const choose = exportsForTest.exports.shouldUseTrueBlackDarkMode;
  assert.equal(await choose({local:true}),false);
  theme.shouldUseHighContrastColors = false;
  assert.equal(await choose({local:true}),true);
  theme.inForcedColorsMode = true;
  assert.equal(await choose({local:true}),false);
  console.log("JavaScript cases passed");
})().catch(error => { console.error(error); process.exitCode = 1; });
