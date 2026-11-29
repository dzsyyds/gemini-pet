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
    private const int DWMWA_EXTENDED_FRAME_BOUNDS = 9;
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
    [DllImport("user32.dll")] private static extern int GetWindowLong(IntPtr hWnd, int nIndex);
    [DllImport("user32.dll")] private static extern int SetWindowLong(IntPtr hWnd, int nIndex, int dwNewLong);
    [DllImport("user32.dll")] private static extern bool GetLastInputInfo(ref LASTINPUTINFO plii);
    [DllImport("dwmapi.dll")] private static extern int DwmGetWindowAttribute(IntPtr hwnd, int dwAttribute, out RECT pvAttribute, int cbAttribute);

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

    private const int DefaultHeight = 395;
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

    private readonly HashSet<string> _processBlacklist = new HashSet<string>(StringComparer.OrdinalIgnoreCase)
    {
        "cs2.exe",
        "valorant.exe",
        "genshinimpact.exe",
        "starrail.exe",
        "obs64.exe",
    };

    private readonly Dictionary<uint, (string Name, DateTime ExpireAt)> _pidNameCache = new();

    public PetForm(string url, int port)
    {
        _url = url;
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
        _posPath = Path.Combine(appData, "pos.json");
        try { File.WriteAllText(Path.Combine(appData, "pet.pid"), Environment.ProcessId.ToString()); } catch { }

        Text = "Gemini 娘桌宠";
        FormBorderStyle = FormBorderStyle.None;
        TopMost = true;
        ShowInTaskbar = false;
        BackColor = KeyColor;
        TransparencyKey = KeyColor;
        Width = 450;
        Height = 395;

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
            else { _hiddenByFullscreen = false; _hiddenByBlacklist = false; Show(); Activate(); }
        });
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
            else { _hiddenByFullscreen = false; _hiddenByBlacklist = false; Show(); Activate(); }
        };

        _tickTimer = new System.Windows.Forms.Timer { Interval = 45 };
        _tickTimer.Tick += (_, _) => OnTick();

        _flingTimer = new System.Windows.Forms.Timer { Interval = 16 };
        _flingTimer.Tick += (_, _) => OnFlingStep();

        LocationChanged += (_, _) =>
        {
            if (!_manualDragging) ClampToWorkArea();
            SavePosition();
        };
        Load += async (_, _) => await InitWebViewAsync(appData);
        FormClosed += (_, _) =>
        {
            _tickTimer.Stop();
            _flingTimer.Stop();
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
            inHotzone = new Rectangle(Width / 2 - 90, Height - 260, 180, 250).Contains(clientPt);
        }
        SetClickThrough(!inHotzone);
    }

    private void OnTick()
    {
        Point pt = Cursor.Position;

        if (_manualDragging)
        {
            int dx = pt.X - _dragStartCursor.X;
            int dy = pt.Y - _dragStartCursor.Y;
            _dragVx = _dragVx * 0.4f + (pt.X - _lastDragCursor.X) * 0.6f;
            _dragVy = _dragVy * 0.4f + (pt.Y - _lastDragCursor.Y) * 0.6f;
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
        bool shouldPowerSave = !_chatOpen && (_isSleeping || _hiddenByFullscreen || _hiddenByBlacklist || (idleMs > 90000 && !_agentActive));
        int desiredInterval = shouldPowerSave ? 1500 : (idleMs > 20000 ? 180 : 45);
        if (_tickTimer.Interval != desiredInterval) _tickTimer.Interval = desiredInterval;

        if (shouldPowerSave != _powerSaveSent)
        {
            _powerSaveSent = shouldPowerSave;
            SendToWeb(new { type = "powerSave", active = shouldPowerSave });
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
        uint nowTick = unchecked((uint)Environment.TickCount);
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
        return unchecked(nowTick - lii.dwTime);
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

    private RECT GetAccurateRect(IntPtr hwnd)
    {
        if (DwmGetWindowAttribute(hwnd, DWMWA_EXTENDED_FRAME_BOUNDS, out RECT r, Marshal.SizeOf<RECT>()) == 0 && r.Width > 0)
        {
            return r;
        }
        GetWindowRect(hwnd, out r);
        return r;
    }

    private void TryAttachToForeground(bool force)
    {
        if (_manualDragging || _flingTimer.Enabled) return;
        IntPtr fg = GetForegroundWindow();
        if (fg == IntPtr.Zero || fg == Handle || !IsWindowVisible(fg) || IsIconic(fg)) return;

        GetWindowThreadProcessId(fg, out uint pid);
        if (pid == _selfPid || IsSystemShellWindow(fg)) return;

        if (IsProcessBlacklisted(pid))
        {
            if (!_hiddenByBlacklist || Visible)
            {
                _hiddenByBlacklist = true;
                if (Visible) Hide();
            }
            return;
        }
        _hiddenByBlacklist = false;

        RECT rect = GetAccurateRect(fg);
        if (rect.Width < 360 || rect.Height < 220) return;

        Screen scr = Screen.FromHandle(fg);
        bool isFullscreen = rect.Left <= scr.Bounds.Left + 2 &&
                            rect.Top <= scr.Bounds.Top + 2 &&
                            rect.Right >= scr.Bounds.Right - 2 &&
                            rect.Bottom >= scr.Bounds.Bottom - 2;

        var titleSb = new StringBuilder(256);
        GetWindowText(fg, titleSb, titleSb.Capacity);
        string title = titleSb.ToString();
        bool isAntigravity = title.Contains("Antigravity", StringComparison.OrdinalIgnoreCase);

        if (isFullscreen && !isAntigravity)
        {
            if (Visible)
            {
                _hiddenByFullscreen = true;
                Hide();
            }
            return;
        }

        if (_hiddenByFullscreen || !Visible)
        {
            _hiddenByFullscreen = false;
            if (!Visible) Show();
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

        // Signed WorkingArea bounds so negative-coordinate secondary monitors attach cleanly
        Rectangle wa = scr.WorkingArea;
        int targetX = Math.Max(wa.Left - 40, Math.Min(wa.Right - Width + 40, rect.Right - Width - 110));
        int targetY = Math.Max(wa.Top - (Height / 3), Math.Min(wa.Bottom - 120, rect.Top - Height + 24));

        if (force || Math.Abs(Left - targetX) > 6 || Math.Abs(Top - targetY) > 6)
        {
            Location = new Point(targetX, targetY);
        }
    }

    private void StartManualDrag()
    {
        _flingTimer.Stop();
        _manualDragging = true;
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

    private void EndManualDrag()
    {
        if (!_manualDragging) return;
        _manualDragging = false;
        Capture = false;
        SendToWeb(new { type = "dragState", dragging = false });

        if (Math.Abs(_dragVx) > 3.5f || Math.Abs(_dragVy) > 3.5f)
        {
            _flingVx = Math.Max(-28f, Math.Min(28f, _dragVx));
            _flingVy = Math.Max(-28f, Math.Min(28f, _dragVy));
            _flingTimer.Start();
        }
        else if (_attachWindow)
        {
            TryAttachToForeground(force: true);
        }
    }

    private void OnFlingStep()
    {
        if (_manualDragging) { _flingTimer.Stop(); return; }
        _flingVx *= 0.86f;
        _flingVy = _flingVy * 0.86f + 0.9f;

        Rectangle wa = Screen.FromControl(this).WorkingArea;
        int nx = (int)Math.Round(Left + _flingVx);
        int ny = (int)Math.Round(Top + _flingVy);

        int minX = wa.Left - (Width / 3);
        int maxX = wa.Right - (Width * 2 / 3);
        int minY = wa.Top - (Height / 3);
        int maxY = wa.Bottom - Height + 14;

        if (nx <= minX || nx >= maxX) { _flingVx = -_flingVx * 0.45f; nx = Math.Max(minX, Math.Min(maxX, nx)); }
        if (ny <= minY) { _flingVy = -_flingVy * 0.45f; ny = minY; }
        if (ny >= maxY) { _flingVy = 0; ny = maxY; }

        Location = new Point(nx, ny);

        if (Math.Abs(_flingVx) < 0.7f && Math.Abs(_flingVy) < 0.9f)
        {
            _flingTimer.Stop();
            if (_attachWindow) TryAttachToForeground(force: true);
        }
    }

    private void FocusAntigravityWindow(string? targetTitle = null, string? projectName = null)
    {
        var matches = new List<(IntPtr Hwnd, string Title)>();
        EnumWindows((hwnd, _) =>
        {
            if (!IsWindowVisible(hwnd) || hwnd == Handle) return true;
            var sb = new StringBuilder(256);
            GetWindowText(hwnd, sb, sb.Capacity);
            string title = sb.ToString();
            if (title.Contains("Antigravity", StringComparison.OrdinalIgnoreCase))
            {
                matches.Add((hwnd, title));
            }
            return true;
        }, IntPtr.Zero);

        IntPtr found = IntPtr.Zero;
        if (!string.IsNullOrWhiteSpace(projectName))
        {
            found = matches.Find(m => m.Title.Contains(projectName, StringComparison.OrdinalIgnoreCase)).Hwnd;
        }
        if (found == IntPtr.Zero && !string.IsNullOrWhiteSpace(targetTitle))
        {
            found = matches.Find(m => m.Title.Contains(targetTitle, StringComparison.OrdinalIgnoreCase)).Hwnd;
        }
        if (found == IntPtr.Zero && matches.Count > 0)
        {
            found = matches[0].Hwnd;
        }

        if (found != IntPtr.Zero)
        {
            if (IsIconic(found)) ShowWindow(found, 9);
            SetForegroundWindow(found);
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

    private void ResetPosition()
    {
        _isPeeking = false;
        Rectangle wa = Screen.PrimaryScreen?.WorkingArea ?? new Rectangle(0, 0, 1920, 1080);
        int tx = Math.Max(wa.Left + 20, wa.Right - Width - 24);
        int ty = Math.Max(wa.Top + 20, wa.Bottom - Height - 16);
        Location = new Point(tx, ty);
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
            Location = new Point(wa.Right - Width - 20, Top);
        }
        SendToWeb(new { type = "peekState", peeking = _isPeeking });
    }

    private void ApplyDynamicWindowHeight(bool activate)
    {
        Rectangle wa = Screen.FromControl(this).WorkingArea;
        int bottom = Bottom;
        int extra = (_chatOpen ? Math.Max(190, _chatPanelHeight) : 0) + (_stackHeight > 0 ? _stackHeight : 0);
        int targetH = extra > 0 ? Math.Max(DefaultHeight, Math.Min(640, extra + 225)) : DefaultHeight;
        int newTop = _chatOpen
            ? Math.Max(wa.Top, bottom - targetH)
            : Math.Max(wa.Top - (targetH / 3), Math.Min(wa.Bottom - 80, bottom - targetH));
        if (Height != targetH) Height = targetH;
        if (Top != newTop) Top = newTop;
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
        Rectangle wa = Screen.FromControl(this).WorkingArea;
        int minX = wa.Left - (Width / 2);
        int maxX = wa.Right - (Width / 2);
        int minY = wa.Top - (Height / 3);
        int maxY = wa.Bottom - 80;
        int nx = Math.Max(minX, Math.Min(maxX, Left));
        int ny = Math.Max(minY, Math.Min(maxY, Top));
        if (nx != Left || ny != Top) Location = new Point(nx, ny);
    }

    private void RestorePosition()
    {
        try
        {
            if (File.Exists(_posPath))
            {
                using var doc = JsonDocument.Parse(File.ReadAllText(_posPath));
                int x = doc.RootElement.GetProperty("x").GetInt32();
                int y = doc.RootElement.GetProperty("y").GetInt32();
                Location = new Point(x, y);
                ClampToWorkArea();
                return;
            }
        }
        catch { }
        ResetPosition();
    }

    private void SavePosition()
    {
        try { File.WriteAllText(_posPath, JsonSerializer.Serialize(new { x = Left, y = Top })); } catch { }
    }

    private void PushCursorToWebView(Point p)
    {
        if (!_webReady || !Visible) return;
        float cx = Left + (Width / 2f);
        float cy = Top + (Height * 0.62f);
        float dx = p.X - cx;
        float dy = p.Y - cy;
        float dist = (float)Math.Sqrt(dx * dx + dy * dy);
        float ex = 0f, ey = 0f;
        if (dist > 1f && dist < 720f)
        {
            float factor = Math.Min(1f, dist / 240f);
            ex = (dx / dist) * 2.5f * factor;
            ey = (dy / dist) * 1.9f * factor;
        }
        SendToWeb(new { type = "cursor", dx = ex, dy = ey });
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
            _webView.CoreWebView2.WebMessageReceived += (_, e) =>
            {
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
                _tickTimer.Start();
            };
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
