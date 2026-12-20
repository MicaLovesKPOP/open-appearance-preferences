using System.IO;
using Microsoft.Win32;
using System.Reflection;
using System.Text.Json;
using Oap = OpenAppearance.OpenAppearancePreferences;

using var cases = JsonDocument.Parse(File.ReadAllText(Path.Join(AppContext.BaseDirectory, "cases.json")));
foreach (var row in cases.RootElement.EnumerateArray())
{
    if (Oap.UseBlack(row[0].GetBoolean(), row[1].GetBoolean(), row[2].GetBoolean(),
        row[3].Deserialize<bool?>()) != row[4].GetBoolean()) throw new Exception(row.ToString());
}
Console.WriteLine("C# palette cases passed");
if (args.Length == 0)
{
    await VerifyWatcher();
    Console.WriteLine("Creation, deletion and re-creation passed");
    return;
}

static async Task VerifyWatcher()
{
    var parent = @"Software\OpenAppearanceTest-" + System.Guid.NewGuid();
    var testPath = parent + @"\Shared";
    using var updates = new SemaphoreSlim(0);
    async Task Expect(bool expected)
    {
        using var timeout = new CancellationTokenSource(TimeSpan.FromSeconds(8));
        while (true)
        {
            await updates.WaitAsync(timeout.Token);
            using var key = Registry.CurrentUser.OpenSubKey(testPath);
            if (Oap.ReadValue(key) == expected) return;
        }
    }

    try
    {
        using var watcher = new OpenAppearance.PreferenceWatcher(() => updates.Release(), testPath);
        await Expect(false);
        if (Registry.CurrentUser.OpenSubKey(testPath) != null) throw new Exception("Reader created key");
        for (int i = 0; i < 2; i++)
        {
            using (var key = Registry.CurrentUser.CreateSubKey(testPath))
                key.SetValue(Oap.Name, 1, RegistryValueKind.DWord);
            await Expect(true);
            Registry.CurrentUser.DeleteSubKey(testPath);
            await Expect(false);
        }
    }
    finally { Registry.CurrentUser.DeleteSubKeyTree(parent, false); }
}

// Only use known pilot assemblies. Each invocation opens its own temporary test subkey.
var id = Guid.Parse(args[0]);
var path = @"Software\OpenAppearanceTest-" + id;
var app = Assembly.LoadFrom(Path.GetFullPath(args[1]));
Type TypeOf(string name) => app.GetType(name, true)!;
object? Call(string type, string name, params object?[] values) =>
    TypeOf(type).GetMethod(name, BindingFlags.Static | BindingFlags.NonPublic)!.Invoke(null, values);
const string reader = "OpenAppearance.OpenAppearancePreferences";
foreach (var name in new[] { "Name", "Path" })
    if (!Equals(TypeOf(reader).GetField(name, BindingFlags.NonPublic | BindingFlags.Static)!.GetRawConstantValue(),
        name == "Name" ? Oap.Name : Oap.Path)) throw new Exception(name);
if (args[2] == "write")
{
    using var key = Registry.CurrentUser.CreateSubKey(path, true);
    const string audio = "AudioLimits.App.Services.DarkAppearance";
    Call(audio, "WriteValue", key, bool.Parse(args[3]));
    foreach (var row in cases.RootElement.EnumerateArray())
    {
        int local = row[3].Deserialize<bool?>() switch { true => 2, false => 1, null => 0 };
        if (!Equals(Call(audio, "UseBlack", row[0].GetBoolean(), row[1].GetBoolean(),
            row[2].GetBoolean(), local), row[4].GetBoolean())) throw new Exception(row.ToString());
    }
}
else
{
    var core = Assembly.LoadFrom(Path.Combine(Path.GetDirectoryName(app.Location)!, "WindBar.Core.dll"));
    var bar = core.GetType("WindBar.Core.BarTheme", true)!;
    foreach (var variant in new[] { "Dark", "Oled" })
    {
        var brush = (System.Windows.Media.SolidColorBrush)Call(
            "WindBar.App.MainWindow", "DarkTaskbarBrush", Enum.Parse(bar, variant))!;
        if ((brush.Color == System.Windows.Media.Colors.Black) != (variant == "Oled"))
            throw new Exception("Taskbar brush mismatch");
    }
    using var key = Registry.CurrentUser.OpenSubKey(path);
    var shared = (bool)Call(reader, "ReadValue", key)!;
    if (shared != bool.Parse(args[3])) throw new Exception("Reader mismatch");
    foreach (var light in new[] { false, true })
    foreach (var contrast in new[] { false, true })
    {
        var scheme = Call("WindBar.App.Services.AppearancePreferenceService", "AutomaticScheme",
            light, contrast, shared);
        var expected = light ? "Light" : shared && !contrast ? "TrueBlack" : "Dark";
        if (scheme?.ToString() != expected) throw new Exception(expected);
    }
}
Console.WriteLine($"{app.GetName().Name} {args[2]} {args[3]} passed");
