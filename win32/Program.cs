using System;
using System.Collections.Generic;
using System.Diagnostics;
using System.Drawing;
using System.Drawing.Drawing2D;
using System.Drawing.Imaging;
using System.IO;
using System.Net.Http;
using System.Runtime.InteropServices;
using System.Text;
using System.Text.Json;
using System.Windows.Forms;
using Microsoft.Win32;
using Microsoft.Web.WebView2.Core;
using Microsoft.Web.WebView2.WinForms;

namespace GeminiPet;

internal static class Program
{
    private static Mutex? _singleMutex;

    [STAThread]
    private static void Main(string[] args)
    {
        _singleMutex = new Mutex(true, "Local\\GeminiPetSingleInstance", out bool createdNew);
        if (!createdNew) return;

        ApplicationConfiguration.Initialize();
        string targetUrl = "http://127.0.0.1:47921/desktop.html";
        int port = 47921;
        foreach (string arg in args)
        {
            if (arg.StartsWith("--url=")) targetUrl = arg.Substring("--url=".Length);
            else if (arg.StartsWith("--port=") && int.TryParse(arg.Substring("--port=".Length), out int p)) port = p;
        }
        Application.Run(new PetForm(targetUrl, port));
        GC.KeepAlive(_singleMutex);
    }
}

internal sealed class PetForm : Form
{
    private const int GWL_EXSTYLE = -20;
    private const int WS_EX_TRANSPARENT = 0x20;
    private const int WS_EX_LAYERED = 0x80000;
    private const int WS_EX_TOOLWINDOW = 0x80;
    private const int SW_SHOW = 5;
    private const int SW_RESTORE = 9;
    private const uint GW_OWNER = 4;
    private const uint SWP_NOSIZE = 0x0001;
    private const uint SWP_NOMOVE = 0x0002;
    private const uint SWP_SHOWWINDOW = 0x0040;
    private static readonly IntPtr HWND_TOPMOST = new IntPtr(-1);
    private static readonly IntPtr HWND_NOTOPMOST = new IntPtr(-2);
    private const int ASFW_ANY = -1;
    private const int DWMWA_EXTENDED_FRAME_BOUNDS = 9;
    private const int DWMWA_CLOAKED = 14;
    private static readonly Color KeyColor = Color.FromArgb(1, 2, 3);

    [StructLayout(LayoutKind.Sequential)]
    private struct RECT
    {
        public int Left, Top, Right, Bottom;
        public int Width => Right - Left;
        public int Height => Bottom - Top;
    }

    [StructLayout(LayoutKind.Sequential)]
    private struct LASTINPUTINFO
    {
        public uint cbSize;
        public uint dwTime;
    }

    private delegate bool EnumWindowsProc(IntPtr hWnd, IntPtr lParam);

    [DllImport("user32.dll")] private static extern IntPtr GetForegroundWindow();
    [DllImport("user32.dll")] private static extern bool GetWindowRect(IntPtr hWnd, out RECT lpRect);
    [DllImport("user32.dll")] private static extern bool IsIconic(IntPtr hWnd);
    [DllImport("user32.dll")] private static extern bool IsWindowVisible(IntPtr hWnd);
    [DllImport("user32.dll")] private static extern uint GetWindowThreadProcessId(IntPtr hWnd, out uint lpdwProcessId);
    [DllImport("user32.dll", CharSet = CharSet.Unicode)] private static extern int GetClassName(IntPtr hWnd, StringBuilder lpClassName, int nMaxCount);
    [DllImport("user32.dll", CharSet = CharSet.Unicode)] private static extern int GetWindowText(IntPtr hWnd, StringBuilder lpString, int nMaxCount);
    [DllImport("user32.dll")] private static extern bool EnumWindows(EnumWindowsProc lpEnumFunc, IntPtr lParam);
    [DllImport("user32.dll")] private static extern bool SetForegroundWindow(IntPtr hWnd);
    [DllImport("user32.dll")] private static extern bool ShowWindow(IntPtr hWnd, int nCmdShow);
    [DllImport("user32.dll")] private static extern IntPtr GetWindow(IntPtr hWnd, uint uCmd);
    [DllImport("user32.dll")] private static extern bool BringWindowToTop(IntPtr hWnd);
    [DllImport("user32.dll")] private static extern bool AttachThreadInput(uint idAttach, uint idAttachTo, bool fAttach);
    [DllImport("user32.dll")] private static extern bool AllowSetForegroundWindow(int dwProcessId);
    [DllImport("user32.dll")] private static extern void SwitchToThisWindow(IntPtr hWnd, bool fAltTab);
    [DllImport("user32.dll")] private static extern bool SetWindowPos(IntPtr hWnd, IntPtr hWndInsertAfter, int X, int Y, int cx, int cy, uint uFlags);
    [DllImport("kernel32.dll")] private static extern uint GetCurrentThreadId();
    [DllImport("user32.dll")] private static extern int GetWindowLong(IntPtr hWnd, int nIndex);
    [DllImport("user32.dll")] private static extern int SetWindowLong(IntPtr hWnd, int nIndex, int dwNewLong);
    [DllImport("user32.dll")] private static extern uint GetDpiForWindow(IntPtr hwnd);
    [DllImport("user32.dll")] private static extern uint GetDpiForSystem();
    [DllImport("user32.dll")] private static extern bool GetLastInputInfo(ref LASTINPUTINFO plii);
    [DllImport("dwmapi.dll")] private static extern int DwmGetWindowAttribute(IntPtr hwnd, int dwAttribute, out RECT pvAttribute, int cbAttribute);
    [DllImport("dwmapi.dll")] private static extern int DwmGetWindowAttribute(IntPtr hwnd, int dwAttribute, out int pvAttribute, int cbAttribute);

    private readonly WebView2 _webView;
    private readonly NotifyIcon _tray;
    private readonly System.Windows.Forms.Timer _tickTimer;
    private readonly System.Windows.Forms.Timer _flingTimer;
    private readonly HttpClient _http;
    private readonly string _url;
    private readonly int _port;
    private readonly string _posPath;
    private readonly string _hubToken;
    private readonly uint _selfPid = (uint)Environment.ProcessId;

    private const int DefaultWidth = 450;
    private const int DefaultHeight = 395;
    private const int HOME_MARGIN_RIGHT = 20;
    private const int HOME_MARGIN_BOTTOM = 60;

    private int GetEffectiveDpi(int dpiOverride = 0)
    {
        if (dpiOverride > 0) return dpiOverride;
        try
        {
            if (IsHandleCreated)
            {
                uint winDpi = GetDpiForWindow(Handle);
                if (winDpi >= 96) return (int)winDpi;
            }
            if (DeviceDpi >= 96) return DeviceDpi;
            uint sysDpi = GetDpiForSystem();
            if (sysDpi >= 96) return (int)sysDpi;
        }
        catch { }
        return 96;
    }

    private double GetDpiScale(int dpiOverride = 0) => Math.Max(1.0, GetEffectiveDpi(dpiOverride) / 96.0);
    private int ScaleDpi(int logicalPx, int dpiOverride = 0) => (int)Math.Round(logicalPx * GetDpiScale(dpiOverride));
    private bool _isPeeking;
    private bool _webReady;
    private bool _chatOpen;
    private int _chatPanelHeight = 224;
    private int _stackHeight;
    private bool _attachWindow = true;
    private bool _clickThroughEnabled = true;
    private bool _isClickThroughNow;
    private bool _hiddenByFullscreen;
    private bool _hiddenByBlacklist;
    private bool _isSleeping;
    private bool _agentActive;
    private bool _powerSaveSent;
    private bool _hasLastCursorPt;
    private Point _lastCursorPt;
    private Point _lastCursorFormLoc;
    private readonly Dictionary<string, string> _lastWebPayloadByType = new(StringComparer.Ordinal);

    private bool _manualDragging;
    private Point _dragStartCursor;
    private Point _dragStartForm;
    private Point _lastDragCursor;
    private float _dragVx;
    private float _dragVy;
    private float _flingVx;
    private float _flingVy;

    private IntPtr _lastForegroundHwnd = IntPtr.Zero;
    private string _lastForegroundTitle = string.Empty;
    private string _lastReportedFgTitle = string.Empty;
    private DateTime _lastFgReportAt = DateTime.MinValue;
    private DateTime _lastAttachCheck = DateTime.MinValue;
    private uint _prevInputTick;
    private int _typingBurstScore;
    private Rectangle[] _hitRects = Array.Empty<Rectangle>();
    private ToolStripMenuItem? _attachMenuItem;
    private ToolStripMenuItem? _clickThroughMenuItem;
    private SettingsForm? _settingsForm;
    private string _appDataDir = string.Empty;

    private readonly HashSet<string> _processBlacklist = new HashSet<string>(StringComparer.OrdinalIgnoreCase)
    {
        "cs2.exe",
        "valorant.exe",
        "genshinimpact.exe",
        "starrail.exe",
        "obs64.exe",
    };

    private readonly Dictionary<uint, (string Name, DateTime ExpireAt)> _pidNameCache = new();
    private readonly HashSet<string> _editorProcs = new HashSet<string>(StringComparer.OrdinalIgnoreCase)
    {
        "antigravity.exe", "code.exe", "cursor.exe", "rider64.exe", "devenv.exe", "windowsterminal.exe", "idea64.exe", "pycharm64.exe",
    };
    private readonly HashSet<string> _browserMediaProcs = new HashSet<string>(StringComparer.OrdinalIgnoreCase)
    {
        "chrome.exe", "msedge.exe", "firefox.exe", "brave.exe", "bilibili.exe", "potplayermini64.exe", "vlc.exe", "qqmusic.exe", "cloudmusic.exe",
    };

    private DateTime _enteredGameAt = DateTime.MinValue;
    private string _lastGameProc = string.Empty;
    private DateTime _gameExitCandidateAt = DateTime.MinValue;
    private DateTime _enteredBrowserAt = DateTime.MinValue;
    private bool _wasAfk;
    private DateTime _afkStartedAt = DateTime.MinValue;
    private DateTime _codingSessionStart = DateTime.UtcNow;
    private DateTime _lastMarathonReportedAt = DateTime.MinValue;
    private DateTime _lastScenePostAt = DateTime.MinValue;
    private bool _positionReady;
    private bool _suppressLocationEvents;
    private Point _lastValidLocation = Point.Empty;
    private bool _reportedUserAway;

    private static bool IsTrustedHubUri(string? rawUri, int port)
    {
        if (string.IsNullOrWhiteSpace(rawUri) || !Uri.TryCreate(rawUri, UriKind.Absolute, out var uri))
            return false;
        return uri.Scheme == Uri.UriSchemeHttp
            && (uri.Host == "127.0.0.1" || uri.Host.Equals("localhost", StringComparison.OrdinalIgnoreCase))
            && uri.Port == port;
    }

    public PetForm(string url, int port)
    {
        _url = IsTrustedHubUri(url, port) ? url : $"http://127.0.0.1:{port}/desktop.html";
        _port = port;
        _hubToken = ReadHubToken();
        _http = new HttpClient { Timeout = TimeSpan.FromSeconds(8) };
        if (!string.IsNullOrEmpty(_hubToken))
        {
            _http.DefaultRequestHeaders.Add("X-Gemini-Pet-Token", _hubToken);
        }

        string appData = Path.Combine(
            Environment.GetFolderPath(Environment.SpecialFolder.LocalApplicationData),
            "GeminiPetWebView2");
        Directory.CreateDirectory(appData);
        _appDataDir = appData;
        _posPath = Path.Combine(appData, "pos.json");
        try { File.WriteAllText(Path.Combine(appData, "pet.pid"), Environment.ProcessId.ToString()); } catch { }

        Text = "Gemini 娘桌宠";
        FormBorderStyle = FormBorderStyle.None;
        TopMost = true;
        ShowInTaskbar = false;
        BackColor = KeyColor;
        TransparencyKey = KeyColor;
        Width = ScaleDpi(DefaultWidth);
        Height = ScaleDpi(DefaultHeight);

        StartPosition = FormStartPosition.Manual;
        RestorePosition();

        _webView = new WebView2
        {
            Dock = DockStyle.Fill,
            DefaultBackgroundColor = Color.Transparent,
        };
        Controls.Add(_webView);

        var menu = new ContextMenuStrip();
        menu.Items.Add("显示 / 隐藏桌宠", null, (_, _) =>
        {
            if (Visible) Hide();
            else { _hiddenByFullscreen = false; _hiddenByBlacklist = false; SafeRestoreAndShow(activate: true); }
        });
        menu.Items.Add("打开设置 / 运行态诊断", null, (_, _) => OpenSettingsWindow());
        _attachMenuItem = new ToolStripMenuItem("吸附到活动窗口顶部", null, (_, _) =>
        {
            _attachWindow = !_attachWindow;
            if (_attachMenuItem != null) _attachMenuItem.Checked = _attachWindow;
            PostSettings(JsonSerializer.Serialize(new { desktopAttach = _attachWindow }));
            if (_attachWindow) TryAttachToForeground(force: true);
        }) { Checked = _attachWindow };
        menu.Items.Add(_attachMenuItem);

        _clickThroughMenuItem = new ToolStripMenuItem("空白区鼠标穿透（防误触）", null, (_, _) =>
        {
            _clickThroughEnabled = !_clickThroughEnabled;
            if (_clickThroughMenuItem != null) _clickThroughMenuItem.Checked = _clickThroughEnabled;
            if (!_clickThroughEnabled) SetClickThrough(false);
        }) { Checked = _clickThroughEnabled };
        menu.Items.Add(_clickThroughMenuItem);

        menu.Items.Add("👀 看看当前屏幕", null, (_, _) => CaptureAndSendScreen());
        menu.Items.Add("贴边躲猫猫 / 恢复", null, (_, _) => TogglePeek());
        menu.Items.Add("归位到右下角", null, (_, _) => { _attachWindow = false; if (_attachMenuItem != null) _attachMenuItem.Checked = false; ResetPosition(); });
        menu.Items.Add(new ToolStripSeparator());
        menu.Items.Add("切回内置面板（收起桌宠）", null, (_, _) => PostSettings("{\"displayMode\":\"in_app\"}"));
        menu.Items.Add("切换双开模式", null, (_, _) => PostSettings("{\"displayMode\":\"both\"}"));
        menu.Items.Add("🎉 试看子代理庆祝", null, (_, _) => PostEmpty("/demo"));
        menu.Items.Add(new ToolStripSeparator());
        menu.Items.Add("退出桌宠", null, (_, _) => Close());

        _tray = new NotifyIcon
        {
            Icon = SystemIcons.Application,
            Text = "Gemini 娘桌宠",
            Visible = true,
            ContextMenuStrip = menu,
        };
        _tray.DoubleClick += (_, _) =>
        {
            if (Visible) Hide();
            else { _hiddenByFullscreen = false; _hiddenByBlacklist = false; SafeRestoreAndShow(activate: true); }
        };

        _tickTimer = new System.Windows.Forms.Timer { Interval = 45 };
        _tickTimer.Tick += (_, _) => OnTick();

        _flingTimer = new System.Windows.Forms.Timer { Interval = 16 };
        _flingTimer.Tick += (_, _) => OnFlingStep();

        SystemEvents.DisplaySettingsChanged += OnDisplaySettingsChanged;
        DpiChanged += OnDpiChangedHandler;

        LocationChanged += (_, _) =>
        {
            if (!_positionReady || _suppressLocationEvents || !Visible || WindowState == FormWindowState.Minimized) return;
            if (!IsReasonableLocation(Location))
            {
                RestoreLastValidOrReset();
                return;
            }
            if (!_manualDragging) ClampToWorkArea();
            if (IsReasonableLocation(Location))
            {
                _lastValidLocation = Location;
                SavePosition();
            }
        };
        Load += async (_, _) =>
        {
            int targetW = ScaleDpi(DefaultWidth);
            int targetH = ScaleDpi(DefaultHeight);
            if (Width != targetW || Height != targetH)
            {
                Width = targetW;
                Height = targetH;
                ResetPosition();
            }
            await InitWebViewAsync(appData);
        };
        FormClosed += (_, _) =>
        {
            _tickTimer.Stop();
            _flingTimer.Stop();
            try { _settingsForm?.Close(); } catch { }
            SystemEvents.DisplaySettingsChanged -= OnDisplaySettingsChanged;
            DpiChanged -= OnDpiChangedHandler;
            _tray.Visible = false;
            _http.Dispose();
            SavePosition();
            try { File.Delete(Path.Combine(appData, "pet.pid")); } catch { }
        };
    }

    private static string ReadHubToken()
    {
        string? envTok = Environment.GetEnvironmentVariable("GEMINI_PET_TOKEN");
        if (!string.IsNullOrWhiteSpace(envTok)) return envTok.Trim();

        string? dataDir = Environment.GetEnvironmentVariable("GEMINI_PET_DATA_DIR");
        var candidates = new List<string>();
        if (!string.IsNullOrWhiteSpace(dataDir)) candidates.Add(Path.Combine(dataDir, "hub.token"));
        string userProf = Environment.GetFolderPath(Environment.SpecialFolder.UserProfile);
        if (!string.IsNullOrWhiteSpace(userProf))
        {
            candidates.Add(Path.Combine(userProf, ".gemini", "antigravity", "plugin_data", "gemini-pet", "hub.token"));
        }
        string baseDir = AppContext.BaseDirectory;
        candidates.Add(Path.GetFullPath(Path.Combine(baseDir, "..", "..", "data", "hub.token")));
        candidates.Add(Path.GetFullPath(Path.Combine(baseDir, "..", "..", "..", "data", "hub.token")));
        foreach (string p in candidates)
        {
            try
            {
                if (File.Exists(p))
                {
                    string v = File.ReadAllText(p, Encoding.UTF8).Trim();
                    if (!string.IsNullOrEmpty(v)) return v;
                }
            }
            catch { }
        }
        return string.Empty;
    }

    protected override CreateParams CreateParams
    {
        get
        {
            CreateParams cp = base.CreateParams;
            cp.ExStyle |= WS_EX_TOOLWINDOW | WS_EX_LAYERED;
            return cp;
        }
    }

    private void SetClickThrough(bool enable)
    {
        if (!IsHandleCreated || _isClickThroughNow == enable) return;
        _isClickThroughNow = enable;
        int exStyle = GetWindowLong(Handle, GWL_EXSTYLE);
        if (enable) exStyle |= WS_EX_TRANSPARENT;
        else exStyle &= ~WS_EX_TRANSPARENT;
        SetWindowLong(Handle, GWL_EXSTYLE, exStyle);
    }

    private void UpdateDynamicClickThrough(Point screenPt)
    {
        if (!_clickThroughEnabled || _manualDragging || (ModifierKeys & Keys.Alt) != 0)
        {
            SetClickThrough(false);
            return;
        }

        Point clientPt = PointToClient(screenPt);
        if (clientPt.X < 0 || clientPt.Y < 0 || clientPt.X > Width || clientPt.Y > Height)
        {
            SetClickThrough(true);
            return;
        }

        bool inHotzone = false;
        if (_hitRects.Length > 0)
        {
            foreach (var r in _hitRects)
            {
                if (r.Contains(clientPt)) { inHotzone = true; break; }
            }
        }
        else
        {
            inHotzone = new Rectangle(Width / 2 - ScaleDpi(90), Height - ScaleDpi(260), ScaleDpi(180), ScaleDpi(250)).Contains(clientPt);
        }
        SetClickThrough(!inHotzone);
    }

    private void OnTick()
    {
        Point pt = Cursor.Position;

        if (_manualDragging)
        {
            if ((Control.MouseButtons & MouseButtons.Left) == 0)
            {
                EndManualDrag();
                return;
            }
            int dx = pt.X - _dragStartCursor.X;
            int dy = pt.Y - _dragStartCursor.Y;
            _dragVx = _dragVx * 0.55f + (pt.X - _lastDragCursor.X) * 0.45f;
            _dragVy = _dragVy * 0.55f + (pt.Y - _lastDragCursor.Y) * 0.45f;
            _lastDragCursor = pt;
            Location = new Point(_dragStartForm.X + dx, _dragStartForm.Y + dy);
            SendToWeb(new { type = "dragState", dragging = true, vx = _dragVx, vy = _dragVy });
            return;
        }

        if ((DateTime.UtcNow - _lastAttachCheck).TotalMilliseconds >= (_hiddenByBlacklist || _hiddenByFullscreen ? 700 : 260))
        {
            _lastAttachCheck = DateTime.UtcNow;
            TryAttachToForeground(force: false);
        }

        if (Visible && !_hiddenByFullscreen && !_hiddenByBlacklist)
        {
            UpdateDynamicClickThrough(pt);
        }

        uint idleMs = GetGlobalIdleMs();
        EvaluateAfkAndMarathon(idleMs);
        bool shouldPowerSave = !_chatOpen && (_isSleeping || _hiddenByFullscreen || _hiddenByBlacklist || (idleMs > 90000 && !_agentActive));
        int desiredInterval = shouldPowerSave ? 1500 : (idleMs > 20000 ? 180 : 45);
        if (_tickTimer.Interval != desiredInterval) _tickTimer.Interval = desiredInterval;

        if (shouldPowerSave != _powerSaveSent)
        {
            _powerSaveSent = shouldPowerSave;
            SendToWebDedup("powerSave", new { type = "powerSave", active = shouldPowerSave });
        }

        if (!shouldPowerSave && Visible && !_hiddenByFullscreen && !_hiddenByBlacklist)
        {
            PushCursorToWebView(pt);
        }
    }

    private uint GetGlobalIdleMs()
    {
        LASTINPUTINFO lii = new LASTINPUTINFO { cbSize = (uint)Marshal.SizeOf<LASTINPUTINFO>() };
        if (!GetLastInputInfo(ref lii)) return 0;
        ulong now64 = unchecked((ulong)Environment.TickCount64);
        uint nowLow = (uint)(now64 & 0xFFFFFFFFUL);
        // ActivityWatch guard: dwTime can occasionally lead sampled tick by ~15.6ms
        long diff = unchecked((long)nowLow - (long)lii.dwTime);
        if (diff < 0 && diff > -60_000) diff = 0;
        else if (diff < 0) diff += 0x1_0000_0000L;
        uint idleMs = diff >= uint.MaxValue ? uint.MaxValue : (uint)Math.Max(0L, diff);

        if (lii.dwTime != _prevInputTick)
        {
            if (_prevInputTick != 0 && unchecked(lii.dwTime - _prevInputTick) < 600)
            {
                _typingBurstScore = Math.Min(10, _typingBurstScore + 2);
                if (_typingBurstScore >= 4)
                {
                    SendToWeb(new { type = "inputPulse", intensity = _typingBurstScore });
                }
            }
            else
            {
                _typingBurstScore = Math.Max(0, _typingBurstScore - 1);
            }
            _prevInputTick = lii.dwTime;
        }
        else if (_typingBurstScore > 0)
        {
            _typingBurstScore = Math.Max(0, _typingBurstScore - 1);
        }
        return idleMs;
    }

    private void EvaluateAfkAndMarathon(uint idleMs)
    {
        DateTime now = DateTime.UtcNow;
        bool isAwayNow = idleMs >= 180_000;
        if (isAwayNow != _reportedUserAway)
        {
            _reportedUserAway = isAwayNow;
            PostPresence(isAwayNow, (int)(idleMs / 1000));
        }

        if (idleMs >= 600_000)
        {
            if (!_wasAfk)
            {
                _wasAfk = true;
                _afkStartedAt = now.AddMilliseconds(-idleMs);
            }
            return;
        }

        if (_wasAfk && idleMs < 3_000)
        {
            int awayMin = Math.Max(10, (int)Math.Round((now - _afkStartedAt).TotalMinutes));
            _wasAfk = false;
            _afkStartedAt = DateTime.MinValue;
            _codingSessionStart = now;
            if (!_hiddenByBlacklist && !_hiddenByFullscreen)
            {
                PostSceneEvent("afk_return", string.Empty, awayMin, $"离开约 {awayMin} 分钟后回到电脑前");
            }
            return;
        }

        if (!_hiddenByBlacklist && !_hiddenByFullscreen && !_wasAfk)
        {
            double activeMin = (now - _codingSessionStart).TotalMinutes;
            if (activeMin >= 45 && (now - _lastMarathonReportedAt).TotalMinutes >= 45)
            {
                _lastMarathonReportedAt = now;
                PostSceneEvent("coding_marathon", string.Empty, (int)Math.Round(activeMin), $"已连续专注约 {(int)Math.Round(activeMin)} 分钟");
            }
        }
    }

    private void EvaluateSceneTransition(string procExe, bool isBlacklisted, bool isAntigravity)
    {
        DateTime now = DateTime.UtcNow;
        if (isBlacklisted)
        {
            if (_enteredGameAt == DateTime.MinValue)
            {
                _enteredGameAt = now;
                _lastGameProc = procExe;
            }
            _gameExitCandidateAt = DateTime.MinValue;
            _enteredBrowserAt = DateTime.MinValue;
            return;
        }

        if (_enteredGameAt != DateTime.MinValue)
        {
            if (_gameExitCandidateAt == DateTime.MinValue)
            {
                _gameExitCandidateAt = now;
            }
            else if ((now - _gameExitCandidateAt).TotalSeconds >= 5)
            {
                int gameMin = Math.Max(1, (int)Math.Round((_gameExitCandidateAt - _enteredGameAt).TotalMinutes));
                string gameName = _lastGameProc;
                _enteredGameAt = DateTime.MinValue;
                _gameExitCandidateAt = DateTime.MinValue;
                _lastGameProc = string.Empty;
                _codingSessionStart = now;
                PostSceneEvent("game_exit", gameName, gameMin, $"刚退出 {gameName} 回到桌面");
            }
        }

        bool isEditor = isAntigravity || (!string.IsNullOrEmpty(procExe) && _editorProcs.Contains(procExe));
        bool isBrowser = !isEditor && !string.IsNullOrEmpty(procExe) && _browserMediaProcs.Contains(procExe);

        if (isBrowser)
        {
            if (_enteredBrowserAt == DateTime.MinValue) _enteredBrowserAt = now;
        }
        else if (isEditor && _enteredBrowserAt != DateTime.MinValue)
        {
            double slackSec = (now - _enteredBrowserAt).TotalSeconds;
            _enteredBrowserAt = DateTime.MinValue;
            if (slackSec >= 180)
            {
                int slackMin = Math.Max(3, (int)Math.Round(slackSec / 60.0));
                PostSceneEvent("slack_to_work", procExe, slackMin, $"浏览/放松约 {slackMin} 分钟后切回编辑器");
            }
        }
        else if (!isEditor && !isBrowser)
        {
            _enteredBrowserAt = DateTime.MinValue;
        }
    }

    private void PostSceneEvent(string ev, string processName, int minutes, string summary)
    {
        DateTime now = DateTime.UtcNow;
        if ((now - _lastScenePostAt).TotalSeconds < 30) return;
        _lastScenePostAt = now;
        _ = System.Threading.Tasks.Task.Run(async () =>
        {
            try
            {
                var body = JsonSerializer.Serialize(new
                {
                    @event = ev,
                    processName,
                    minutes,
                    summary,
                });
                using var content = new StringContent(body, Encoding.UTF8, "application/json");
                await _http.PostAsync($"http://127.0.0.1:{_port}/scene-event", content);
            }
            catch { }
        });
    }

    private void PostPresence(bool away, int idleSec)
    {
        _ = System.Threading.Tasks.Task.Run(async () =>
        {
            try
            {
                var body = JsonSerializer.Serialize(new { away, idleSec });
                using var content = new StringContent(body, Encoding.UTF8, "application/json");
                await _http.PostAsync($"http://127.0.0.1:{_port}/presence", content);
            }
            catch { }
        });
    }

    private string GetProcessNameSafe(uint pid)
    {
        DateTime now = DateTime.UtcNow;
        if (_pidNameCache.TryGetValue(pid, out var cached) && cached.ExpireAt > now)
        {
            return cached.Name;
        }
        string name = string.Empty;
        try
        {
            using var proc = Process.GetProcessById((int)pid);
            name = proc.ProcessName + ".exe";
        }
        catch { }

        if (_pidNameCache.Count > 128) _pidNameCache.Clear();
        _pidNameCache[pid] = (name, now.AddSeconds(10));
        return name;
    }

    private bool IsProcessBlacklisted(uint pid)
    {
        if (_processBlacklist.Count == 0 || pid == 0) return false;
        string procExe = GetProcessNameSafe(pid);
        if (string.IsNullOrEmpty(procExe)) return false;
        if (_processBlacklist.Contains(procExe)) return true;
        string stem = Path.GetFileNameWithoutExtension(procExe);
        return _processBlacklist.Contains(stem);
    }

    private bool IsSystemShellWindow(IntPtr hwnd)
    {
        var cls = new StringBuilder(64);
        GetClassName(hwnd, cls, cls.Capacity);
        string c = cls.ToString();
        return c == "Progman" || c == "WorkerW" || c == "Shell_TrayWnd" || c == "Shell_SecondaryTrayWnd";
    }

    private bool IsWindowCloaked(IntPtr hwnd)
    {
        try
        {
            if (DwmGetWindowAttribute(hwnd, DWMWA_CLOAKED, out int cloaked, sizeof(int)) == 0)
            {
                return cloaked != 0;
            }
        }
        catch { }
        return false;
    }

    private bool IsValidWindowRect(RECT r)
    {
        if (r.Left <= -10000 || r.Top <= -10000 || r.Right <= -10000 || r.Bottom <= -10000) return false;
        if (r.Width <= 0 || r.Height <= 0 || r.Width > 16000 || r.Height > 16000) return false;
        Rectangle vs = SystemInformation.VirtualScreen;
        Rectangle rect = Rectangle.FromLTRB(r.Left, r.Top, r.Right, r.Bottom);
        return rect.IntersectsWith(vs);
    }

    private bool IsReasonableLocation(Point pt)
    {
        if (pt.X <= -10000 || pt.Y <= -10000) return false;
        if (pt.X == 0 && pt.Y == 0) return false;
        Rectangle vs = SystemInformation.VirtualScreen;
        Rectangle expanded = Rectangle.Inflate(vs, Width / 2, Height / 2);
        Point center = new Point(pt.X + Width / 2, pt.Y + Height / 2);
        return expanded.Contains(center);
    }

    private void SetLocationSafe(Point pt)
    {
        _suppressLocationEvents = true;
        try
        {
            Location = pt;
            if (IsReasonableLocation(pt)) _lastValidLocation = pt;
        }
        finally
        {
            _suppressLocationEvents = false;
        }
    }

    private void RestoreLastValidOrReset()
    {
        if (_lastValidLocation != Point.Empty && IsReasonableLocation(_lastValidLocation))
        {
            SetLocationSafe(_lastValidLocation);
            ClampToWorkArea();
        }
        else
        {
            ResetPosition();
        }
    }

    private void SafeRestoreAndShow(bool activate)
    {
        _flingTimer.Stop();
        if (_manualDragging)
        {
            _manualDragging = false;
            _tickTimer.Interval = 45;
            Capture = false;
            SendToWeb(new { type = "dragState", dragging = false });
        }
        if (!IsReasonableLocation(Location))
        {
            RestoreLastValidOrReset();
        }
        else
        {
            ClampToWorkArea();
        }
        if (!Visible) Show();
        if (activate) Activate();
    }

    private RECT GetAccurateRect(IntPtr hwnd)
    {
        if (DwmGetWindowAttribute(hwnd, DWMWA_EXTENDED_FRAME_BOUNDS, out RECT r, Marshal.SizeOf<RECT>()) == 0 && IsValidWindowRect(r))
        {
            return r;
        }
        GetWindowRect(hwnd, out r);
        return r;
    }

    private void TryAttachToForeground(bool force)
    {
        if (!_positionReady || _manualDragging || _flingTimer.Enabled) return;
        IntPtr fg = GetForegroundWindow();
        if (fg == IntPtr.Zero || fg == Handle || !IsWindowVisible(fg) || IsIconic(fg) || IsWindowCloaked(fg)) return;

        GetWindowThreadProcessId(fg, out uint pid);
        if (pid == _selfPid || IsSystemShellWindow(fg)) return;

        string fgProcExe = GetProcessNameSafe(pid);
        if (IsProcessBlacklisted(pid))
        {
            EvaluateSceneTransition(fgProcExe, isBlacklisted: true, isAntigravity: false);
            if (!_hiddenByBlacklist || Visible)
            {
                _flingTimer.Stop();
                if (_manualDragging)
                {
                    _manualDragging = false;
                    _tickTimer.Interval = 45;
                    Capture = false;
                    SendToWeb(new { type = "dragState", dragging = false });
                }
                _hiddenByBlacklist = true;
                if (Visible) Hide();
            }
            return;
        }
        _hiddenByBlacklist = false;

        RECT rect = GetAccurateRect(fg);
        if (!IsValidWindowRect(rect) || rect.Width < 360 || rect.Height < 220) return;

        Screen scr = Screen.FromHandle(fg);
        bool isFullscreen = rect.Left <= scr.Bounds.Left + 2 &&
                            rect.Top <= scr.Bounds.Top + 2 &&
                            rect.Right >= scr.Bounds.Right - 2 &&
                            rect.Bottom >= scr.Bounds.Bottom - 2;

        var titleSb = new StringBuilder(256);
        GetWindowText(fg, titleSb, titleSb.Capacity);
        string title = titleSb.ToString();
        bool isAntigravity = title.Contains("Antigravity", StringComparison.OrdinalIgnoreCase);

        if (!isFullscreen || isAntigravity)
        {
            EvaluateSceneTransition(fgProcExe, isBlacklisted: false, isAntigravity: isAntigravity);
        }

        if (isFullscreen && !isAntigravity)
        {
            if (Visible)
            {
                _flingTimer.Stop();
                if (_manualDragging)
                {
                    _manualDragging = false;
                    _tickTimer.Interval = 45;
                    Capture = false;
                    SendToWeb(new { type = "dragState", dragging = false });
                }
                _hiddenByFullscreen = true;
                Hide();
            }
            return;
        }

        if (_hiddenByFullscreen || !Visible)
        {
            _hiddenByFullscreen = false;
            SafeRestoreAndShow(activate: false);
        }

        _lastForegroundHwnd = fg;
        _lastForegroundTitle = title;
        if (title != _lastReportedFgTitle || (DateTime.UtcNow - _lastFgReportAt).TotalSeconds >= 2.5)
        {
            _lastReportedFgTitle = title;
            _lastFgReportAt = DateTime.UtcNow;
            PostForeground(title, isAntigravity);
        }

        if (!_attachWindow || _isPeeking || _chatOpen) return;
        if (Width != ScaleDpi(DefaultWidth)) ApplyDynamicWindowHeight(activate: false);

        // Signed WorkingArea bounds so negative-coordinate secondary monitors attach cleanly without snapping to (0,0)
        Rectangle wa = scr.WorkingArea;
        int padX = ScaleDpi(8);
        int minTargetX = wa.Left + padX;
        int maxTargetX = Math.Max(minTargetX, wa.Right - Width - padX);
        int rawX = rect.Right - Width - ScaleDpi(110);
        int targetX = Math.Max(minTargetX, Math.Min(maxTargetX, rawX));

        int minTargetY = wa.Top + ScaleDpi(4);
        int maxTargetY = Math.Max(minTargetY, wa.Bottom - Height - ScaleDpi(8));
        int rawY = rect.Top - Height + ScaleDpi(24);
        int targetY = Math.Max(minTargetY, Math.Min(maxTargetY, rawY));

        if (force || Math.Abs(Left - targetX) > 6 || Math.Abs(Top - targetY) > 6)
        {
            SetLocationSafe(new Point(targetX, targetY));
            SavePosition();
        }
    }

    private void StartManualDrag()
    {
        if (!_positionReady || !Visible || _hiddenByBlacklist || _hiddenByFullscreen) return;
        _flingTimer.Stop();
        if (!IsReasonableLocation(Location)) RestoreLastValidOrReset();
        _manualDragging = true;
        _tickTimer.Interval = 16;
        SetClickThrough(false);
        _dragStartCursor = Cursor.Position;
        _lastDragCursor = _dragStartCursor;
        _dragStartForm = Location;
        _dragVx = 0;
        _dragVy = 0;
        Capture = true;
    }

    protected override void OnMouseUp(MouseEventArgs e)
    {
        base.OnMouseUp(e);
        if (_manualDragging) EndManualDrag();
    }

    protected override void OnDeactivate(EventArgs e)
    {
        base.OnDeactivate(e);
        if (_manualDragging) EndManualDrag();
    }

    private void EndManualDrag()
    {
        if (!_manualDragging)
        {
            SendToWeb(new { type = "dragState", dragging = false });
            return;
        }
        _manualDragging = false;
        _tickTimer.Interval = 45;
        Capture = false;
        SendToWeb(new { type = "dragState", dragging = false });

        double movedDist = Math.Sqrt(Math.Pow(Location.X - _dragStartForm.X, 2) + Math.Pow(Location.Y - _dragStartForm.Y, 2));
        if (movedDist >= 12 && (Math.Abs(_dragVx) > 4.5f || Math.Abs(_dragVy) > 4.5f))
        {
            _flingVx = Math.Max(-28f, Math.Min(28f, _dragVx));
            _flingVy = Math.Max(-28f, Math.Min(28f, _dragVy));
            _flingTimer.Start();
        }
        else if (_attachWindow)
        {
            TryAttachToForeground(force: true);
        }
        else if (IsReasonableLocation(Location))
        {
            ClampToWorkArea();
            _lastValidLocation = Location;
            SavePosition();
        }
    }

    private void OnFlingStep()
    {
        if (_manualDragging || !_positionReady || !Visible || _hiddenByBlacklist || _hiddenByFullscreen)
        {
            _flingTimer.Stop();
            return;
        }
        if (!IsReasonableLocation(Location))
        {
            _flingTimer.Stop();
            RestoreLastValidOrReset();
            return;
        }
        _flingVx *= 0.86f;
        _flingVy = _flingVy * 0.86f + 0.9f;

        Rectangle wa = Screen.FromPoint(new Point(Left + Width / 2, Top + Height / 2)).WorkingArea;
        int nx = (int)Math.Round(Left + _flingVx);
        int ny = (int)Math.Round(Top + _flingVy);

        int minX = wa.Left - (Width / 4);
        int maxX = wa.Right - (Width * 3 / 4);
        int minY = wa.Top;
        int maxY = wa.Bottom - Height + ScaleDpi(14);

        if (nx <= minX || nx >= maxX) { _flingVx = -_flingVx * 0.45f; nx = Math.Max(minX, Math.Min(maxX, nx)); }
        if (ny <= minY) { _flingVy = -_flingVy * 0.45f; ny = minY; }
        if (ny >= maxY) { _flingVy = 0; ny = maxY; }

        SetLocationSafe(new Point(nx, ny));

        if (Math.Abs(_flingVx) < 0.7f && Math.Abs(_flingVy) < 0.9f)
        {
            _flingTimer.Stop();
            SavePosition();
            if (_attachWindow) TryAttachToForeground(force: true);
        }
    }

    private static bool MatchesTruncatedTitle(string winTitle, string wanted)
    {
        if (string.IsNullOrWhiteSpace(winTitle) || string.IsNullOrWhiteSpace(wanted)) return false;
        if (winTitle.Contains(wanted, StringComparison.OrdinalIgnoreCase)) return true;
        if (wanted.Contains(winTitle, StringComparison.OrdinalIgnoreCase)) return true;
        string trimmed = winTitle.TrimEnd();
        if (trimmed.EndsWith("...", StringComparison.Ordinal)) trimmed = trimmed.Substring(0, trimmed.Length - 3).TrimEnd();
        else if (trimmed.EndsWith("…", StringComparison.Ordinal)) trimmed = trimmed.Substring(0, trimmed.Length - 1).TrimEnd();
        return trimmed.Length >= 4 && wanted.StartsWith(trimmed, StringComparison.OrdinalIgnoreCase);
    }

    private static void BringWindowToForeground(IntPtr targetHwnd, uint targetPid)
    {
        if (IsIconic(targetHwnd))
        {
            ShowWindow(targetHwnd, SW_RESTORE);
        }
        else if (!IsWindowVisible(targetHwnd))
        {
            ShowWindow(targetHwnd, SW_SHOW);
        }

        IntPtr fgHwnd = GetForegroundWindow();
        uint fgThread = fgHwnd != IntPtr.Zero ? GetWindowThreadProcessId(fgHwnd, out _) : 0;
        uint targetThread = GetWindowThreadProcessId(targetHwnd, out _);
        uint curThread = GetCurrentThreadId();

        bool attachedFg = false;
        bool attachedTarget = false;
        try
        {
            if (fgThread != 0 && fgThread != curThread)
            {
                attachedFg = AttachThreadInput(curThread, fgThread, true);
            }
            if (targetThread != 0 && targetThread != curThread && targetThread != fgThread)
            {
                attachedTarget = AttachThreadInput(curThread, targetThread, true);
            }

            AllowSetForegroundWindow(targetPid > 0 ? (int)targetPid : ASFW_ANY);
            BringWindowToTop(targetHwnd);
            bool ok = SetForegroundWindow(targetHwnd);
            if (!ok || GetForegroundWindow() != targetHwnd)
            {
                SwitchToThisWindow(targetHwnd, true);
                SetWindowPos(targetHwnd, HWND_TOPMOST, 0, 0, 0, 0, SWP_NOMOVE | SWP_NOSIZE | SWP_SHOWWINDOW);
                SetWindowPos(targetHwnd, HWND_NOTOPMOST, 0, 0, 0, 0, SWP_NOMOVE | SWP_NOSIZE | SWP_SHOWWINDOW);
                BringWindowToTop(targetHwnd);
                SetForegroundWindow(targetHwnd);
            }
        }
        finally
        {
            if (attachedTarget) AttachThreadInput(curThread, targetThread, false);
            if (attachedFg) AttachThreadInput(curThread, fgThread, false);
        }
    }

    private void FocusAntigravityWindow(string? targetTitle = null, string? projectName = null)
    {
        var matches = new List<(IntPtr Hwnd, string Title, uint Pid, bool IsAgProc)>();
        EnumWindows((hwnd, _) =>
        {
            if (hwnd == Handle) return true;
            GetWindowThreadProcessId(hwnd, out uint pid);
            if (pid == 0 || pid == _selfPid) return true;
            if (GetWindow(hwnd, GW_OWNER) != IntPtr.Zero) return true;

            bool visOrMin = IsWindowVisible(hwnd) || IsIconic(hwnd);
            if (!visOrMin) return true;

            var titleSb = new StringBuilder(512);
            GetWindowText(hwnd, titleSb, titleSb.Capacity);
            string title = titleSb.ToString();

            var clsSb = new StringBuilder(128);
            GetClassName(hwnd, clsSb, clsSb.Capacity);
            string cls = clsSb.ToString();

            string procExe = GetProcessNameSafe(pid);
            bool isAgProc = procExe.Equals("antigravity.exe", StringComparison.OrdinalIgnoreCase);
            bool isMainElectron = isAgProc
                && cls.Equals("Chrome_WidgetWin_1", StringComparison.OrdinalIgnoreCase)
                && !string.IsNullOrWhiteSpace(title);
            bool isTitleMatch = title.Contains("Antigravity", StringComparison.OrdinalIgnoreCase);

            if (isMainElectron || isTitleMatch)
            {
                matches.Add((hwnd, title, pid, isAgProc));
            }
            return true;
        }, IntPtr.Zero);

        (IntPtr Hwnd, string Title, uint Pid, bool IsAgProc) found = default;
        if (!string.IsNullOrWhiteSpace(projectName))
        {
            found = matches.Find(m => m.IsAgProc && m.Title.Contains(projectName, StringComparison.OrdinalIgnoreCase));
            if (found.Hwnd == IntPtr.Zero)
            {
                found = matches.Find(m => m.Title.Contains(projectName, StringComparison.OrdinalIgnoreCase));
            }
        }
        if (found.Hwnd == IntPtr.Zero && !string.IsNullOrWhiteSpace(targetTitle))
        {
            found = matches.Find(m => m.IsAgProc && MatchesTruncatedTitle(m.Title, targetTitle));
            if (found.Hwnd == IntPtr.Zero)
            {
                found = matches.Find(m => MatchesTruncatedTitle(m.Title, targetTitle));
            }
        }
        if (found.Hwnd == IntPtr.Zero)
        {
            found = matches.Find(m => m.IsAgProc);
        }
        if (found.Hwnd == IntPtr.Zero && matches.Count > 0)
        {
            found = matches[0];
        }

        if (found.Hwnd != IntPtr.Zero)
        {
            BringWindowToForeground(found.Hwnd, found.Pid);
        }
    }

    private async void CaptureAndSendScreen()
    {
        try
        {
            IntPtr target = _lastForegroundHwnd != IntPtr.Zero && IsWindowVisible(_lastForegroundHwnd)
                ? _lastForegroundHwnd
                : GetForegroundWindow();

            Rectangle capRect;
            string winTitle = _lastForegroundTitle;
            if (target != IntPtr.Zero && target != Handle && IsWindowVisible(target))
            {
                RECT r = GetAccurateRect(target);
                capRect = new Rectangle(r.Left, r.Top, Math.Max(100, r.Width), Math.Max(100, r.Height));
                var sb = new StringBuilder(256);
                GetWindowText(target, sb, sb.Capacity);
                if (sb.Length > 0) winTitle = sb.ToString();
            }
            else
            {
                capRect = Screen.FromControl(this).WorkingArea;
            }

            // Clip capture rectangle to multi-monitor VirtualScreen (handles negative X/Y safely)
            capRect = Rectangle.Intersect(capRect, SystemInformation.VirtualScreen);
            if (capRect.Width < 16 || capRect.Height < 16)
            {
                capRect = Screen.FromControl(this).WorkingArea;
            }

            using var rawBmp = new Bitmap(capRect.Width, capRect.Height, PixelFormat.Format24bppRgb);
            using (var g = Graphics.FromImage(rawBmp))
            {
                g.CopyFromScreen(capRect.Location, Point.Empty, capRect.Size);
            }

            int maxDim = Math.Max(rawBmp.Width, rawBmp.Height);
            int tw = rawBmp.Width;
            int th = rawBmp.Height;
            if (maxDim > 896)
            {
                double ratio = 896.0 / maxDim;
                tw = Math.Max(1, (int)Math.Round(rawBmp.Width * ratio));
                th = Math.Max(1, (int)Math.Round(rawBmp.Height * ratio));
            }
            using var scaled = new Bitmap(tw, th);
            using (var g2 = Graphics.FromImage(scaled))
            {
                g2.InterpolationMode = InterpolationMode.HighQualityBicubic;
                g2.DrawImage(rawBmp, 0, 0, tw, th);
            }
            using var ms = new MemoryStream();
            scaled.Save(ms, ImageFormat.Jpeg);
            string b64 = Convert.ToBase64String(ms.ToArray());

            var payload = JsonSerializer.Serialize(new { title = winTitle, imageBase64 = b64, width = tw, height = th });
            await _http.PostAsync($"http://127.0.0.1:{_port}/vision", new StringContent(payload, Encoding.UTF8, "application/json"));
        }
        catch { }
    }

    private Point GetHomePos()
    {
        Rectangle wa = Screen.PrimaryScreen?.WorkingArea ?? new Rectangle(0, 0, 1920, 1080);
        int tx = Math.Max(wa.Left + ScaleDpi(8), wa.Right - Width - ScaleDpi(HOME_MARGIN_RIGHT));
        int ty = Math.Max(wa.Top + ScaleDpi(8), wa.Bottom - Height - ScaleDpi(HOME_MARGIN_BOTTOM));
        return new Point(tx, ty);
    }

    private void OnDisplaySettingsChanged(object? sender, EventArgs e)
    {
        if (IsDisposed || !IsHandleCreated) return;
        try
        {
            BeginInvoke(() =>
            {
                if (IsDisposed) return;
                ApplyDynamicWindowHeight(activate: false);
                if (_manualDragging || _isPeeking) return;
                if (_attachWindow && !_chatOpen) TryAttachToForeground(force: true);
                else ClampToWorkArea();
            });
        }
        catch { }
    }

    private void OnDpiChangedHandler(object? sender, DpiChangedEventArgs e)
    {
        if (IsDisposed) return;
        ApplyDynamicWindowHeight(activate: false, dpiOverride: e.DeviceDpiNew);
        if (_manualDragging || _isPeeking) return;
        if (_attachWindow && !_chatOpen) TryAttachToForeground(force: true);
        else ClampToWorkArea();
    }

    private void ResetPosition()
    {
        _isPeeking = false;
        _flingTimer?.Stop();
        Point home = GetHomePos();
        SetLocationSafe(home);
        _lastValidLocation = home;
        _positionReady = true;
        SavePosition();
    }

    private void TogglePeek()
    {
        Rectangle wa = Screen.FromControl(this).WorkingArea;
        if (!_isPeeking)
        {
            _isPeeking = true;
            Location = new Point(wa.Right - (Width / 2), Top);
        }
        else
        {
            _isPeeking = false;
            Location = new Point(wa.Right - Width - ScaleDpi(20), Top);
        }
        SendToWebDedup("peekState", new { type = "peekState", peeking = _isPeeking });
    }

    private void ApplyDynamicWindowHeight(bool activate, int dpiOverride = 0)
    {
        Rectangle wa = Screen.FromPoint(new Point(Left + Width / 2, Top + Height / 2)).WorkingArea;
        int right = Right;
        int bottom = Bottom;
        int targetW = ScaleDpi(DefaultWidth, dpiOverride);
        int baseH = ScaleDpi(DefaultHeight, dpiOverride);
        int chatExtra = _chatOpen ? ScaleDpi(Math.Max(190, _chatPanelHeight), dpiOverride) : 0;
        int stackExtra = _stackHeight > 0 ? _stackHeight : 0;
        int extra = chatExtra + stackExtra;
        int maxAllowedH = Math.Max(baseH, Math.Min(Math.Max(baseH, wa.Height - ScaleDpi(16, dpiOverride)), ScaleDpi(640, dpiOverride)));
        int targetH = extra > 0
            ? Math.Max(baseH, Math.Min(maxAllowedH, extra + ScaleDpi(225, dpiOverride)))
            : baseH;
        int maxTop = Math.Max(wa.Top, wa.Bottom - Math.Min(targetH, ScaleDpi(80, dpiOverride)));
        int newTop = Math.Max(wa.Top, Math.Min(maxTop, bottom - targetH));
        int minLeft = wa.Left - (targetW / 4);
        int maxLeft = Math.Max(minLeft, wa.Right - (targetW * 3 / 4));
        int newLeft = Width != targetW
            ? Math.Max(minLeft, Math.Min(maxLeft, right - targetW))
            : Left;
        if (Width != targetW) Width = targetW;
        if (Height != targetH) Height = targetH;
        if (Left != newLeft || Top != newTop) SetLocationSafe(new Point(newLeft, newTop));
        if (activate)
        {
            SetClickThrough(false);
            Activate();
        }
        else if (!_chatOpen)
        {
            UpdateDynamicClickThrough(Cursor.Position);
        }
        SavePosition();
    }

    private void SetChatOpen(bool open, int panelHeight)
    {
        _chatOpen = open;
        if (open) _chatPanelHeight = panelHeight;
        ApplyDynamicWindowHeight(activate: open);
    }

    private void SetStackState(int stackHeight)
    {
        _stackHeight = Math.Max(0, stackHeight);
        if (!_hiddenByBlacklist && !_hiddenByFullscreen)
        {
            ApplyDynamicWindowHeight(activate: false);
        }
    }

    private void ClampToWorkArea()
    {
        if (!IsReasonableLocation(Location))
        {
            RestoreLastValidOrReset();
            return;
        }
        Rectangle wa = Screen.FromPoint(new Point(Left + Width / 2, Top + Height / 2)).WorkingArea;
        int minX = wa.Left - (Width / 4);
        int maxX = Math.Max(minX, wa.Right - (Width * 3 / 4));
        int minY = wa.Top;
        int maxY = Math.Max(minY, wa.Bottom - ScaleDpi(80));
        int nx = Math.Max(minX, Math.Min(maxX, Left));
        int ny = Math.Max(minY, Math.Min(maxY, Top));
        if (nx != Left || ny != Top) SetLocationSafe(new Point(nx, ny));
    }

    private void RestorePosition()
    {
        // Always lock initial startup position to primary screen bottom-right HOME_POS
        ResetPosition();
    }

    private void SavePosition()
    {
        if (!_positionReady || !IsReasonableLocation(Location)) return;
        try { File.WriteAllText(_posPath, JsonSerializer.Serialize(new { x = Left, y = Top })); } catch { }
    }

    private void PushCursorToWebView(Point p)
    {
        if (!_webReady || !Visible) return;
        Point curLoc = Location;
        if (_hasLastCursorPt && curLoc == _lastCursorFormLoc &&
            Math.Abs(p.X - _lastCursorPt.X) < 2 && Math.Abs(p.Y - _lastCursorPt.Y) < 2)
        {
            return;
        }
        _hasLastCursorPt = true;
        _lastCursorPt = p;
        _lastCursorFormLoc = curLoc;

        float cx = Left + (Width / 2f);
        float cy = Top + (Height * 0.62f);
        float dx = p.X - cx;
        float dy = p.Y - cy;
        float dist = (float)Math.Sqrt(dx * dx + dy * dy);
        double ex = 0, ey = 0;
        if (dist > 1f && dist < 720f)
        {
            float factor = Math.Min(1f, dist / 240f);
            ex = Math.Round((dx / dist) * 2.5f * factor, 2);
            ey = Math.Round((dy / dist) * 1.9f * factor, 2);
        }
        SendToWebDedup("cursor", new { type = "cursor", dx = ex, dy = ey });
    }

    private void SendToWebDedup(string key, object obj)
    {
        if (!_webReady) return;
        string json = JsonSerializer.Serialize(obj);
        if (_lastWebPayloadByType.TryGetValue(key, out string? prev) && string.Equals(prev, json, StringComparison.Ordinal))
        {
            return;
        }
        _lastWebPayloadByType[key] = json;
        try { _webView.CoreWebView2.PostWebMessageAsJson(json); } catch { }
    }

    private void SendToWeb(object obj)
    {
        if (!_webReady) return;
        try { _webView.CoreWebView2.PostWebMessageAsJson(JsonSerializer.Serialize(obj)); } catch { }
    }

    private async System.Threading.Tasks.Task InitWebViewAsync(string userData)
    {
        try
        {
            var env = await CoreWebView2Environment.CreateAsync(null, userData);
            await _webView.EnsureCoreWebView2Async(env);
            _webView.CoreWebView2.Settings.AreDefaultContextMenusEnabled = false;
            _webView.CoreWebView2.Settings.AreDevToolsEnabled = false;
            _webView.CoreWebView2.NavigationStarting += (_, e) =>
            {
                if (!IsTrustedHubUri(e.Uri, _port)) e.Cancel = true;
            };
            _webView.CoreWebView2.WebMessageReceived += (_, e) =>
            {
                if (!IsTrustedHubUri(e.Source, _port)) return;
                try
                {
                    using var doc = JsonDocument.Parse(e.WebMessageAsJson);
                    string raw = doc.RootElement.ValueKind == JsonValueKind.String
                        ? (doc.RootElement.GetString() ?? "{}")
                        : e.WebMessageAsJson;
                    using var msg = JsonDocument.Parse(raw);
                    if (!msg.RootElement.TryGetProperty("type", out var t)) return;
                    string? kind = t.GetString();
                    if (kind == "drag")
                    {
                        BeginInvoke(StartManualDrag);
                    }
                    else if (kind == "dragEnd")
                    {
                        BeginInvoke(EndManualDrag);
                    }
                    else if (kind == "hitRects" && msg.RootElement.TryGetProperty("rects", out var rectsEl) && rectsEl.ValueKind == JsonValueKind.Array)
                    {
                        var list = new List<Rectangle>();
                        foreach (var item in rectsEl.EnumerateArray())
                        {
                            int rx = item.GetProperty("x").GetInt32();
                            int ry = item.GetProperty("y").GetInt32();
                            int rw = item.GetProperty("w").GetInt32();
                            int rh = item.GetProperty("h").GetInt32();
                            if (rw > 0 && rh > 0) list.Add(new Rectangle(rx, ry, rw, rh));
                        }
                        _hitRects = list.ToArray();
                    }
                    else if (kind == "sleepState" && msg.RootElement.TryGetProperty("sleeping", out var slEl))
                    {
                        _isSleeping = slEl.GetBoolean();
                    }
                    else if (kind == "agentState" && msg.RootElement.TryGetProperty("active", out var actEl))
                    {
                        _agentActive = actEl.GetBoolean();
                    }
                    else if (kind == "syncBlacklist" && msg.RootElement.TryGetProperty("list", out var blEl) && blEl.ValueKind == JsonValueKind.Array)
                    {
                        var next = new HashSet<string>(StringComparer.OrdinalIgnoreCase);
                        foreach (var item in blEl.EnumerateArray())
                        {
                            string? val = item.GetString();
                            if (!string.IsNullOrWhiteSpace(val)) next.Add(val.Trim());
                        }
                        BeginInvoke(() =>
                        {
                            _processBlacklist.Clear();
                            foreach (var v in next) _processBlacklist.Add(v);
                        });
                    }
                    else if (kind == "syncAttach" && msg.RootElement.TryGetProperty("attach", out var atEl))
                    {
                        bool next = atEl.GetBoolean();
                        if (_attachWindow != next)
                        {
                            _attachWindow = next;
                            BeginInvoke(() => { if (_attachMenuItem != null) _attachMenuItem.Checked = next; });
                        }
                    }
                    else if (kind == "focusIde")
                    {
                        string? wt = msg.RootElement.TryGetProperty("windowTitle", out var wtEl) ? wtEl.GetString() : null;
                        string? pn = msg.RootElement.TryGetProperty("projectName", out var pnEl) ? pnEl.GetString() : null;
                        BeginInvoke(() => FocusAntigravityWindow(wt, pn));
                    }
                    else if (kind == "stackState")
                    {
                        int sh = msg.RootElement.TryGetProperty("height", out var shEl) && shEl.TryGetInt32(out int hVal) ? hVal : 0;
                        BeginInvoke(() => SetStackState(sh));
                    }
                    else if (kind == "captureScreen")
                    {
                        BeginInvoke(CaptureAndSendScreen);
                    }
                    else if (kind == "peek")
                    {
                        BeginInvoke(TogglePeek);
                    }
                    else if (kind == "chatOpen" && msg.RootElement.TryGetProperty("open", out var coEl))
                    {
                        bool nextChat = coEl.ValueKind == JsonValueKind.True;
                        int reqH = msg.RootElement.TryGetProperty("panelHeight", out var phEl) && phEl.TryGetInt32(out int ph) ? ph : 230;
                        BeginInvoke(() => SetChatOpen(nextChat, reqH));
                    }
                    else if (kind == "quit")
                    {
                        BeginInvoke(Close);
                    }
                }
                catch { }
            };
            _webView.CoreWebView2.NavigationCompleted += (_, _) =>
            {
                _webReady = true;
                _lastWebPayloadByType.Clear();
                _hasLastCursorPt = false;
                _powerSaveSent = false;
                _tickTimer.Start();
            };
            if (!string.IsNullOrEmpty(_hubToken))
            {
                await _webView.CoreWebView2.AddScriptToExecuteOnDocumentCreatedAsync(
                    $"window.__GP_HUB_TOKEN__ = {JsonSerializer.Serialize(_hubToken)};");
            }
            _webView.CoreWebView2.Navigate(_url);
        }
        catch (Exception ex)
        {
            MessageBox.Show("WebView2 初始化失败: " + ex.Message, "Gemini 娘桌宠");
        }
    }

    private async void PostSettings(string json)
    {
        try
        {
            await _http.PostAsync(
                $"http://127.0.0.1:{_port}/settings",
                new StringContent(json, Encoding.UTF8, "application/json"));
        }
        catch { }
    }

    private async void PostEmpty(string path)
    {
        try
        {
            await _http.PostAsync($"http://127.0.0.1:{_port}{path}", new StringContent("{}", Encoding.UTF8, "application/json"));
        }
        catch { }
    }

    private void OpenSettingsWindow()
    {
        if (_settingsForm != null && !_settingsForm.IsDisposed)
        {
            if (_settingsForm.WindowState == FormWindowState.Minimized)
                _settingsForm.WindowState = FormWindowState.Normal;
            _settingsForm.Show();
            _settingsForm.Activate();
            return;
        }
        int w = ScaleDpi(680);
        int h = ScaleDpi(740);
        _settingsForm = new SettingsForm(_port, _hubToken, _appDataDir, w, h);
        _settingsForm.FormClosed += (_, _) => _settingsForm = null;
        _settingsForm.Show();
        _settingsForm.Activate();
    }

    private async void PostForeground(string title, bool isAntigravity)
    {
        try
        {
            var payload = JsonSerializer.Serialize(new { title, isAntigravity });
            await _http.PostAsync(
                $"http://127.0.0.1:{_port}/foreground",
                new StringContent(payload, Encoding.UTF8, "application/json"));
        }
        catch { }
    }
}

internal sealed class SettingsForm : Form
{
    private readonly WebView2 _webView;
    private readonly int _port;
    private readonly string _hubToken;
    private readonly string _userData;

    public SettingsForm(int port, string hubToken, string userData, int widthPx, int heightPx)
    {
        _port = port;
        _hubToken = hubToken;
        _userData = userData;

        Text = "Gemini 娘桌宠 · 设置与运行态诊断";
        BackColor = Color.FromArgb(20, 21, 24);
        ForeColor = Color.FromArgb(227, 227, 227);
        FormBorderStyle = FormBorderStyle.Sizable;
        StartPosition = FormStartPosition.CenterScreen;
        MinimumSize = new Size(460, 480);
        Width = Math.Max(460, widthPx);
        Height = Math.Max(480, heightPx);
        ShowInTaskbar = true;

        _webView = new WebView2
        {
            Dock = DockStyle.Fill,
            DefaultBackgroundColor = Color.FromArgb(20, 21, 24),
        };
        Controls.Add(_webView);

        Load += async (_, _) => await InitAsync();
    }

    private static bool IsTrustedLocalUri(string? rawUri, int port)
    {
        if (string.IsNullOrWhiteSpace(rawUri) || !Uri.TryCreate(rawUri, UriKind.Absolute, out var uri))
            return false;
        return uri.Scheme == Uri.UriSchemeHttp
            && (uri.Host == "127.0.0.1" || uri.Host.Equals("localhost", StringComparison.OrdinalIgnoreCase))
            && uri.Port == port;
    }

    private async System.Threading.Tasks.Task InitAsync()
    {
        try
        {
            var env = await CoreWebView2Environment.CreateAsync(null, _userData);
            await _webView.EnsureCoreWebView2Async(env);
            _webView.CoreWebView2.Settings.AreDefaultContextMenusEnabled = false;
            _webView.CoreWebView2.Settings.AreDevToolsEnabled = false;
            _webView.CoreWebView2.NavigationStarting += (_, e) =>
            {
                if (!IsTrustedLocalUri(e.Uri, _port)) e.Cancel = true;
            };
            if (!string.IsNullOrEmpty(_hubToken))
            {
                await _webView.CoreWebView2.AddScriptToExecuteOnDocumentCreatedAsync(
                    $"window.__GP_HUB_TOKEN__ = {JsonSerializer.Serialize(_hubToken)};");
            }
            _webView.CoreWebView2.Navigate($"http://127.0.0.1:{_port}/settings.html");
        }
        catch (Exception ex)
        {
            MessageBox.Show("设置窗口 WebView2 初始化失败: " + ex.Message, "Gemini 娘桌宠");
        }
    }
}
