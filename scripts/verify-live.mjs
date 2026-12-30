import { execFileSync, spawn } from 'node:child_process';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { isEligibleTarget } from '../hub/cdp-composer.mjs';
import { COMPOSER_VERSION_REL_PATH } from './composer-version.mjs';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const PLUGIN_ROOT = path.resolve(__dirname, '..');
const HUB_PORT = Number(process.env.GEMINI_PET_PORT || 47921);
const CDP_PORT = 9000;
const HUB_URL = `http://127.0.0.1:${HUB_PORT}`;
const CDP_LIST_URL = `http://127.0.0.1:${CDP_PORT}/json/list`;

function parseArgs(argv) {
  let restart = true;
  for (const arg of argv) {
    if (arg === '--no-restart') {
      restart = false;
    } else {
      throw new Error(`Unknown argument: ${arg}. Supported flags: --no-restart`);
    }
  }
  return { restart };
}

function runStepCmd(label, cmd, args) {
  console.log(`\n=== ${label} ===`);
  try {
    if (process.platform === 'win32' && /\.(?:cmd|bat)$/i.test(cmd)) {
      execFileSync('cmd.exe', ['/d', '/s', '/c', `${cmd} ${args.join(' ')}`], {
        cwd: PLUGIN_ROOT,
        stdio: 'inherit',
        windowsHide: true,
      });
    } else {
      execFileSync(cmd, args, {
        cwd: PLUGIN_ROOT,
        stdio: 'inherit',
        windowsHide: true,
      });
    }
  } catch (err) {
    const code = typeof err?.status === 'number' ? err.status : 1;
    throw new Error(`${label} failed with exit code ${code}`);
  }
}

function runPowerShell(psScript) {
  return execFileSync(
    'powershell.exe',
    ['-NoProfile', '-NonInteractive', '-ExecutionPolicy', 'Bypass', '-Command', psScript],
    {
      cwd: PLUGIN_ROOT,
      encoding: 'utf8',
      windowsHide: true,
    }
  );
}

function resolveDataDirFromRunningHub() {
  if (process.platform === 'win32') {
    const raw = runPowerShell(
      "$ErrorActionPreference = 'Stop'; " +
      "Get-CimInstance Win32_Process | Where-Object { $_.Name -eq 'node.exe' -and $_.CommandLine -like '*state-hub.mjs*' -and $_.CommandLine -notlike '*--test*' } | Select-Object -ExpandProperty CommandLine"
    );
    const m = /--data-dir=(?:"([^"]+)"|([^\s]+))/.exec(raw || '');
    if (m) return m[1] || m[2];
  }
  if (process.env.PLUGIN_DATA) return process.env.PLUGIN_DATA;
  const agPluginData = path.join(os.homedir(), '.gemini', 'antigravity', 'plugin_data', 'gemini-pet');
  if (fs.existsSync(agPluginData)) return agPluginData;
  return path.join(PLUGIN_ROOT, 'data');
}

async function fetchJson(url, timeoutMs = 2500) {
  const res = await fetch(url, { signal: AbortSignal.timeout(timeoutMs) });
  if (!res.ok) {
    throw new Error(`HTTP ${res.status} from ${url}`);
  }
  return await res.json();
}

async function isHubReachable() {
  try {
    const res = await fetch(`${HUB_URL}/health`, { signal: AbortSignal.timeout(800) });
    return res.ok;
  } catch {
    return false;
  }
}

async function restartHubAndDesktop() {
  console.log('\n=== [Gate 2] Safe restart of state-hub.mjs & GeminiPet.exe ===');
  const dataDir = resolveDataDirFromRunningHub();
  console.log(`Target dataDir: ${dataDir}`);

  if (process.platform !== 'win32') {
    throw new Error('Safe Windows process restart in verify-live.mjs requires win32.');
  }

  // Strictly filter node.exe for state-hub.mjs so self / unrelated processes are never killed.
  runPowerShell(
    "$ErrorActionPreference = 'SilentlyContinue'; " +
    "Get-CimInstance Win32_Process | Where-Object { $_.Name -eq 'node.exe' -and $_.CommandLine -like '*state-hub.mjs*' -and $_.CommandLine -notlike '*--test*' } | ForEach-Object { Stop-Process -Id $_.ProcessId -Force -ErrorAction SilentlyContinue }; " +
    "$petProcs = Get-Process -Name 'GeminiPet' -ErrorAction SilentlyContinue; if ($petProcs) { $petProcs | Stop-Process -Force -ErrorAction SilentlyContinue }; " +
    "exit 0"
  );

  const stopDeadline = Date.now() + 6000;
  while (Date.now() < stopDeadline) {
    const stillUp = await isHubReachable();
    const petAlive = runPowerShell(
      "$ErrorActionPreference = 'SilentlyContinue'; if (Get-Process -Name 'GeminiPet') { '1' } else { '0' }"
    ).trim();
    if (!stillUp && petAlive === '0') break;
    await new Promise((r) => setTimeout(r, 200));
  }
  if (await isHubReachable()) {
    throw new Error(`Old state-hub on port ${HUB_PORT} did not exit within 6000ms.`);
  }

  const hubScript = path.join(PLUGIN_ROOT, 'hub', 'state-hub.mjs');
  const child = spawn(process.execPath, [hubScript, `--data-dir=${dataDir}`], {
    cwd: PLUGIN_ROOT,
    detached: true,
    stdio: 'ignore',
    windowsHide: true,
  });
  child.unref();

  const startDeadline = Date.now() + 15000;
  let lastHealth = null;
  let hubUp = false;
  while (Date.now() < startDeadline) {
    try {
      lastHealth = await fetchJson(`${HUB_URL}/health`, 1200);
      hubUp = true;
      if (lastHealth.petExeExists === false) {
        throw new Error('GeminiPet.exe missing (petExeExists === false); build win32/GeminiPet.csproj first.');
      }
      if (lastHealth.desktopRunning === true && Number(lastHealth.composerBridge?.attachedPages || 0) >= 1) {
        break;
      }
    } catch (err) {
      if (String(err?.message || '').includes('GeminiPet.exe missing')) throw err;
    }
    await new Promise((r) => setTimeout(r, 350));
  }

  if (!hubUp) {
    throw new Error(`state-hub.mjs failed to become ready on ${HUB_URL}/health within 15000ms.`);
  }
  console.log('Restarted state-hub.mjs & GeminiPet.exe.');
}

async function assertHubHealth() {
  console.log('\n=== [Gate 3] Hub /health hard assertions ===');
  const health = await fetchJson(`${HUB_URL}/health`, 2500);
  if (health?.ok !== true) {
    throw new Error(`Hub /health returned ok=${JSON.stringify(health?.ok)}`);
  }
  if (health.desktopRunning !== true) {
    throw new Error(
      `Hub /health assertion failed: desktopRunning=${JSON.stringify(health.desktopRunning)} ` +
      `(petExeExists=${JSON.stringify(health.petExeExists)}). Ensure GeminiPet.exe is running and displayMode includes desktop.`
    );
  }
  const attachedPages = Number(health.composerBridge?.attachedPages ?? 0);
  const bridgePort = Number(health.composerBridge?.port ?? 0);
  if (attachedPages < 1) {
    throw new Error(
      `Hub /health assertion failed: composerBridge.attachedPages=${attachedPages} (bridgePort=${bridgePort}). ` +
      '请检查 Antigravity 9000 端口 CDP 是否开启，以及是否存在已打开的 Antigravity 窗口。'
    );
  }
  console.log(`Hub OK: port=${health.port}, desktopRunning=${health.desktopRunning}, attachedPages=${attachedPages}`);
  return health;
}

function evalInTarget(wsUrl, expression) {
  return new Promise((resolve, reject) => {
    const ws = new WebSocket(wsUrl);
    const timer = setTimeout(() => {
      try { ws.close(); } catch {}
      reject(new Error(`CDP evaluate timeout on ${wsUrl}`));
    }, 5000);

    ws.addEventListener('open', () => {
      ws.send(JSON.stringify({
        id: 1,
        method: 'Runtime.evaluate',
        params: { expression, returnByValue: true },
      }));
    });

    ws.addEventListener('message', (ev) => {
      let msg;
      try { msg = JSON.parse(String(ev.data)); } catch { return; }
      if (msg.id !== 1) return;
      clearTimeout(timer);
      try { ws.close(); } catch {}
      if (msg.error) {
        reject(new Error(msg.error.message || 'CDP Runtime.evaluate error'));
      } else if (msg.result?.exceptionDetails) {
        reject(new Error(msg.result.exceptionDetails.text || 'CDP page exception'));
      } else {
        resolve(msg.result?.result?.value);
      }
    });

    ws.addEventListener('error', (err) => {
      clearTimeout(timer);
      reject(new Error(`CDP WebSocket error on ${wsUrl}: ${err?.message || 'unknown'}`));
    });
  });
}

const EXPECTED_RIG_ORIGINS = {
  '.gp-rig': '50% 14%',
  '.gp-rig-tail': '66% 71.3%',
  '.gp-rig-legl': '41.5% 73.2%',
  '.gp-rig-legr': '57.2% 72.9%',
  '.gp-rig-body': '50% 50%',
};

async function verifyCdp9000(expectedVersion) {
  console.log('\n=== [Gate 4] CDP 9000 real page probe ===');
  let targets;
  try {
    targets = await fetchJson(CDP_LIST_URL, 3000);
  } catch (err) {
    throw new Error(
      `Failed to reach local CDP port ${CDP_PORT} (${CDP_LIST_URL}): ${err.message}. ` +
      '请检查 Antigravity 是否已开启 9000 端口远程调试 (--remote-debugging-port=9000)。'
    );
  }

  const eligible = Array.isArray(targets) ? targets.filter(isEligibleTarget) : [];
  if (eligible.length === 0) {
    throw new Error(`No eligible Antigravity pages found on CDP port ${CDP_PORT}.`);
  }

  const probeExpr = `(() => {
    const pet = window.__geminiComposerPet;
    const dbg = pet?.getDebugState?.() || null;
    const dockEls = document.querySelectorAll('#ag-gemini-pet-dock');
    const liveDockEls = document.querySelectorAll('#ag-gemini-pet-dock[data-gp-live="1"]');
    const cssEls = document.querySelectorAll('#ag-gemini-pet-composer-css');
    const dock = dockEls[0] || null;
    const mainImg = document.querySelector('#ag-gemini-pet-dock .gp-main > img');
    let liveRenderErr = null;
    try {
      if (pet && typeof pet.setPose === 'function') {
        pet.setPose(dbg?.manualPose || '');
      }
    } catch (e) {
      liveRenderErr = String(e && e.stack ? e.stack : e);
    }
    const postDbg = pet?.getDebugState?.() || dbg || null;
    const rigNodes = ['.gp-rig', '.gp-rig-tail', '.gp-rig-legl', '.gp-rig-legr', '.gp-rig-body']
      .map((sel) => {
        const el = document.querySelector('#ag-gemini-pet-dock ' + sel);
        if (!el) return null;
        return { sel, transformOrigin: getComputedStyle(el).transformOrigin };
      })
      .filter(Boolean);
    return {
      title: document.title || '',
      hasPet: Boolean(pet),
      version: postDbg?.version ?? null,
      renderCount: postDbg?.renderCount ?? null,
      lastRenderError: postDbg?.lastRenderError ?? null,
      mavatarError: postDbg?.mavatarError ?? null,
      liveRenderErr,
      dockRight: dock ? dock.style.right : '',
      dockBottom: dock ? dock.style.bottom : '',
      dockCount: dockEls.length,
      liveDockCount: liveDockEls.length,
      debugDockCount: postDbg?.dockCount ?? null,
      cssCount: cssEls.length,
      mainImgOrigin: mainImg ? getComputedStyle(mainImg).transformOrigin : null,
      rigNodes,
    };
  })()`;

  const results = [];
  for (const target of eligible) {
    const probe = await evalInTarget(target.webSocketDebuggerUrl, probeExpr);
    if (!probe || !probe.hasPet) {
      throw new Error(`Target "${target.title}" (${target.id}) is missing window.__geminiComposerPet.`);
    }
    if (probe.version !== expectedVersion) {
      throw new Error(
        `Version mismatch on "${probe.title}": expected=${JSON.stringify(expectedVersion)}, actual=${JSON.stringify(probe.version)}`
      );
    }
    if (probe.dockCount !== 1 || probe.liveDockCount !== 1 || probe.debugDockCount !== 1) {
      throw new Error(
        `Duplicate or missing pet host on "${probe.title}": dockCount=${probe.dockCount}, liveDockCount=${probe.liveDockCount}, debugDockCount=${probe.debugDockCount}`
      );
    }
    if (probe.cssCount !== 1) {
      throw new Error(
        `Style tag count mismatch on "${probe.title}": #ag-gemini-pet-composer-css count=${probe.cssCount} (expected 1)`
      );
    }
    if (Number(probe.renderCount) < 1) {
      throw new Error(
        `Pet never rendered cleanly on "${probe.title}": renderCount=${JSON.stringify(probe.renderCount)}`
      );
    }
    if (probe.lastRenderError) {
      throw new Error(
        `Pet reported lastRenderError on "${probe.title}": ${probe.lastRenderError}`
      );
    }
    if (probe.liveRenderErr) {
      throw new Error(
        `Pet live render probe threw on "${probe.title}": ${probe.liveRenderErr}`
      );
    }
    if (probe.mavatarError) {
      throw new Error(
        `Pet reported mavatarError on "${probe.title}": ${probe.mavatarError}`
      );
    }
    if (!probe.dockRight || !probe.dockBottom) {
      throw new Error(
        `Pet dock positioning styles missing on "${probe.title}": right=${JSON.stringify(probe.dockRight)}, bottom=${JSON.stringify(probe.dockBottom)}`
      );
    }

    let rigStatus = 'none';
    if (Array.isArray(probe.rigNodes) && probe.rigNodes.length > 0) {
      for (const rn of probe.rigNodes) {
        const expectedOrigin = EXPECTED_RIG_ORIGINS[rn.sel];
        if (expectedOrigin && rn.transformOrigin !== expectedOrigin) {
          throw new Error(
            `Rig transformOrigin polluted on "${probe.title}" (${rn.sel}): got "${rn.transformOrigin}", expected "${expectedOrigin}"`
          );
        }
        if (probe.mainImgOrigin && rn.sel !== '.gp-rig' && rn.transformOrigin === probe.mainImgOrigin) {
          throw new Error(
            `Rig joint ${rn.sel} shares mainImg transformOrigin "${probe.mainImgOrigin}" on "${probe.title}" — check CSS selector specificity!`
          );
        }
      }
      rigStatus = `ok(${probe.rigNodes.length})`;
    }

    results.push({ ...probe, rigStatus });
  }

  return results;
}

function printSummary({ expectedVersion, health, cdpResults, elapsedMs, passed, errorMessage }) {
  const first = cdpResults[0] || {};
  console.log('\n================ VERIFY-LIVE SUMMARY ================');
  console.log(`| Metric            | Value`);
  console.log(`| ----------------- | -------------------------------------------`);
  console.log(`| Expected Version  | ${expectedVersion}`);
  console.log(`| Live CDP Version  | ${first.version ?? 'N/A'}`);
  console.log(`| desktopRunning    | ${health ? health.desktopRunning : 'N/A'}`);
  console.log(`| attachedPages     | ${health ? health.composerBridge?.attachedPages : 'N/A'}`);
  console.log(`| dockCount / css   | ${first.dockCount ?? 'N/A'} / ${first.cssCount ?? 'N/A'} (targets=${cdpResults.length})`);
  console.log(`| renderHealth      | count=${first.renderCount ?? 'N/A'}, err=${first.lastRenderError ?? 'null'}, mavatarErr=${first.mavatarError ?? 'null'}`);
  console.log(`| rigOriginStatus   | ${first.rigStatus ?? 'N/A'}`);
  console.log(`| Elapsed           | ${elapsedMs} ms`);
  console.log(`| Verdict           | ${passed ? 'PASS' : 'FAIL'}`);
  if (errorMessage) {
    console.log(`| Failure           | ${errorMessage}`);
  }
  console.log('=====================================================');
}

async function main() {
  const t0 = Date.now();
  const { restart } = parseArgs(process.argv.slice(2));
  const npmCmd = process.platform === 'win32' ? 'npm.cmd' : 'npm';

  let expectedVersion = 'unknown';
  let health = null;
  let cdpResults = [];

  try {
    // Gate 1: guardrails + build + unit tests
    runStepCmd('[Gate 1.1] npm run check:guardrails', npmCmd, ['run', 'check:guardrails']);
    runStepCmd('[Gate 1.2] node ui/src/build.mjs', process.execPath, ['ui/src/build.mjs']);
    runStepCmd('[Gate 1.3] npm test', npmCmd, ['test']);

    const verUrl = pathToFileURL(path.join(PLUGIN_ROOT, COMPOSER_VERSION_REL_PATH)).href + `?t=${Date.now()}`;
    const verMod = await import(verUrl);
    expectedVersion = verMod.COMPOSER_VERSION;

    // Gate 2: safe restart (unless --no-restart)
    if (restart) {
      await restartHubAndDesktop();
    } else {
      console.log('\n=== [Gate 2] Skipped restart (--no-restart) ===');
    }

    // Gate 3: Hub /health hard assertions
    health = await assertHubHealth();

    // Gate 4: CDP 9000 live page probe
    cdpResults = await verifyCdp9000(expectedVersion);

    // Gate 5: Summary
    printSummary({
      expectedVersion,
      health,
      cdpResults,
      elapsedMs: Date.now() - t0,
      passed: true,
    });
  } catch (err) {
    printSummary({
      expectedVersion,
      health,
      cdpResults,
      elapsedMs: Date.now() - t0,
      passed: false,
      errorMessage: err?.message || String(err),
    });
    process.exit(1);
  }
}

main();
