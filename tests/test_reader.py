import json
import os
import sys
import tempfile
from pathlib import Path
from unittest.mock import patch, MagicMock

here = Path(__file__).resolve().parent
sys.path.insert(0, str(here.parent / 'examples/python'))
import open_appearance as oap

for dark, protected, shared, local, expected in json.loads((here / "cases.json").read_text()):
    with patch.object(oap, "prefer_true_black_in_dark_mode", return_value=shared):
        assert oap.should_use_true_black_dark_mode(dark, protected, local) is expected

with tempfile.TemporaryDirectory() as folder, patch.dict(os.environ, XDG_CONFIG_HOME=folder,
        OPEN_APPEARANCE_PREFER_TRUE_BLACK_IN_DARK_MODE='true'), patch.object(sys, 'platform', 'linux'):
    path = Path(folder) / 'openappearance/preferences.json'
    path.parent.mkdir()
    assert not oap.prefer_true_black_in_dark_mode()
    for data in ['[]', 'null', '{', '{}', '{"preferTrueBlackInDarkMode":1}', '{"preferTrueBlackInDarkMode":false}']:
        path.write_text(data)
        assert not oap.prefer_true_black_in_dark_mode()
    path.write_text('{"preferTrueBlackInDarkMode":true}')
    assert oap.prefer_true_black_in_dark_mode()
    reg = MagicMock()
    reg.REG_DWORD = 4
    with patch.dict(sys.modules, winreg=reg), patch.object(sys, 'platform', 'win32'):
        for value, kind, expected in [(0,4,False),(1,4,True),(1,11,False),(16,4,False)]:
            reg.QueryValueEx.return_value = (value, kind)
            assert oap.prefer_true_black_in_dark_mode() is expected
print("Python cases passed")
