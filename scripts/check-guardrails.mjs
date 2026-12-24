import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import {
  COMPOSER_VERSION_REL_PATH,
  computeComposerVersion,
} from './composer-version.mjs';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const PLUGIN_ROOT = path.resolve(__dirname, '..');

const IGNORED_DIRS = new Set([
  'node_modules',
  '.git',
  'assets',
  'win32',
  'data',
]);

function walkFiles(dir, exts, out = []) {
  if (!fs.existsSync(dir)) return out;
  for (const ent of fs.readdirSync(dir, { withFileTypes: true })) {
    if (ent.isDirectory()) {
      if (IGNORED_DIRS.has(ent.name)) continue;
      walkFiles(path.join(dir, ent.name), exts, out);
    } else if (ent.isFile()) {
      if (!exts || exts.has(path.extname(ent.name).toLowerCase())) {
        out.push(path.join(dir, ent.name));
      }
    }
  }
  return out;
}

function relPath(absPath) {
  return path.relative(PLUGIN_ROOT, absPath).replace(/\\/g, '/');
}

function lineNumberAt(text, index) {
  let line = 1;
  for (let i = 0; i < index; i++) {
    if (text.charCodeAt(i) === 10) line++;
  }
  return line;
}

function fail(errors) {
  console.error('\n[FAIL] gemini-pet guardrails check failed:');
  for (const err of errors) {
    console.error(`  - ${err}`);
  }
  process.exit(1);
}

async function checkSingleSourceComposerVersion(errors) {
  const expectedVersion = computeComposerVersion(PLUGIN_ROOT);
  const versionFileAbs = path.join(PLUGIN_ROOT, COMPOSER_VERSION_REL_PATH);
  if (!fs.existsSync(versionFileAbs)) {
    errors.push(`Missing ${COMPOSER_VERSION_REL_PATH}; run "npm run build" first.`);
    return expectedVersion;
  }

  const verModUrl = pathToFileURL(versionFileAbs).href + `?t=${Date.now()}`;
  const verMod = await import(verModUrl);
  if (verMod.COMPOSER_VERSION !== expectedVersion) {
    errors.push(
      `COMPOSER_VERSION drift detected: ${COMPOSER_VERSION_REL_PATH} has ${JSON.stringify(verMod.COMPOSER_VERSION)}, ` +
      `expected ${JSON.stringify(expectedVersion)} from composer sources. Run "npm run build" to sync.`
    );
  }

  const composerIndexPath = path.join(PLUGIN_ROOT, 'ui', 'src', 'composer', 'index.js');
  const composerIndexSrc = fs.readFileSync(composerIndexPath, 'utf8');
  if (!/import\s*\{\s*COMPOSER_VERSION\s*\}\s*from\s*['"]\.\/version\.js['"]/.test(composerIndexSrc)) {
    errors.push('ui/src/composer/index.js must import COMPOSER_VERSION from "./version.js".');
  }
  if (/(?:const|let|var)\s+COMPOSER_VERSION\s*=/.test(composerIndexSrc)) {
    errors.push('ui/src/composer/index.js must NOT define a hardcoded COMPOSER_VERSION.');
  }

  const cdpPath = path.join(PLUGIN_ROOT, 'hub', 'cdp-composer.mjs');
  const cdpSrc = fs.readFileSync(cdpPath, 'utf8');
  if (!/import\s*\{\s*COMPOSER_VERSION\s*\}\s*from\s*['"]\.\.\/ui\/src\/composer\/version\.js['"]/.test(cdpSrc)) {
    errors.push('hub/cdp-composer.mjs must import COMPOSER_VERSION from "../ui/src/composer/version.js".');
  }
  if (/(?:const|let|var)\s+COMPOSER_VERSION\s*=/.test(cdpSrc)) {
    errors.push('hub/cdp-composer.mjs must NOT define a hardcoded COMPOSER_VERSION.');
  }
  if (!cdpSrc.includes('JSON.stringify(COMPOSER_VERSION)')) {
    errors.push('hub/cdp-composer.mjs must serialize COMPOSER_VERSION with JSON.stringify(COMPOSER_VERSION) in buildInjectScript.');
  }

  const cdpModUrl = pathToFileURL(cdpPath).href + `?t=${Date.now()}`;
  const cdpMod = await import(cdpModUrl);
  if (cdpMod.COMPOSER_VERSION !== expectedVersion) {
    errors.push(
      `hub/cdp-composer.mjs COMPOSER_VERSION (${JSON.stringify(cdpMod.COMPOSER_VERSION)}) != expected (${JSON.stringify(expectedVersion)}).`
    );
  }

  const bundlePath = path.join(PLUGIN_ROOT, 'ui', 'composer-bundle.js');
  if (!fs.existsSync(bundlePath)) {
    errors.push('Missing ui/composer-bundle.js; run "npm run build" first.');
  } else {
    const bundleText = fs.readFileSync(bundlePath, 'utf8');
    if (!bundleText.includes(expectedVersion)) {
      errors.push(
        `ui/composer-bundle.js is stale (missing ${JSON.stringify(expectedVersion)}); run "npm run build" first.`
      );
    }
  }

  return expectedVersion;
}

function checkCssMainImgSelector(errors) {
  const uiSrcFiles = walkFiles(path.join(PLUGIN_ROOT, 'ui', 'src'), new Set(['.js', '.mjs', '.css', '.html']));
  const extraFiles = [
    path.join(PLUGIN_ROOT, 'ui', 'desktop.html'),
    path.join(PLUGIN_ROOT, 'ui', 'composer-bundle.js'),
  ].filter((p) => fs.existsSync(p));

  const badSelectorRe = /\.gp-main(?:\.[a-zA-Z0-9_-]+)*(?:\[[^\]]+\])*\s+img(?![a-zA-Z0-9_-])/g;

  for (const file of [...uiSrcFiles, ...extraFiles]) {
    const text = fs.readFileSync(file, 'utf8');
    let m;
    while ((m = badSelectorRe.exec(text)) !== null) {
      const ln = lineNumberAt(text, m.index);
      errors.push(
        `Forbidden descendant selector "${m[0]}" at ${relPath(file)}:${ln}. Must use direct child ".gp-main > img" to preserve .gp-rig-* transform-origin.`
      );
    }
  }
}

function checkStyleHotReload(errors) {
  const stylesPath = path.join(PLUGIN_ROOT, 'ui', 'src', 'composer', 'styles.js');
  const stylesSrc = fs.readFileSync(stylesPath, 'utf8');
  if (!/export\s+const\s+STYLE_ID\s*=\s*['"]ag-gemini-pet-composer-css['"]/.test(stylesSrc)) {
    errors.push('ui/src/composer/styles.js must export STYLE_ID = "ag-gemini-pet-composer-css".');
  }

  const indexPath = path.join(PLUGIN_ROOT, 'ui', 'src', 'composer', 'index.js');
  const indexSrc = fs.readFileSync(indexPath, 'utf8');

  const earlySkipRe = /if\s*\(\s*!?\s*document\.getElementById\s*\(\s*(?:STYLE_ID|['"]ag-gemini-pet-composer-css['"])\s*\)\s*\)\s*(?:return|continue)\b/;
  if (earlySkipRe.test(indexSrc)) {
    errors.push('ui/src/composer/index.js must NOT skip #ag-gemini-pet-composer-css injection when it already exists.');
  }

  const getElRe = /(?:let|const|var)\s+([A-Za-z_$][A-Za-z0-9_$]*)\s*=\s*document\.getElementById\s*\(\s*(?:STYLE_ID|['"]ag-gemini-pet-composer-css['"])\s*\)\s*;/;
  const gm = getElRe.exec(indexSrc);
  if (!gm) {
    errors.push('ui/src/composer/index.js missing document.getElementById(STYLE_ID) style lookup.');
    return;
  }

  const varName = gm[1];
  const afterGet = indexSrc.slice(gm.index + gm[0].length, gm.index + gm[0].length + 600);

  // Ensure varName.textContent = COMPOSER_CSS occurs at depth 0 (outside `if (!varName) { ... }`).
  const ifStart = afterGet.search(new RegExp(`if\\s*\\(\\s*!\\s*${varName}\\s*\\)\\s*\\{`));
  if (ifStart === -1) {
    // Allow unconditional assignment even without `if (!stEl)` guard if `textContent = COMPOSER_CSS` exists
    if (!new RegExp(`${varName}\\.textContent\\s*=\\s*COMPOSER_CSS`).test(afterGet)) {
      errors.push('ui/src/composer/index.js must unconditionally assign stEl.textContent = COMPOSER_CSS for hot reload.');
    }
    return;
  }

  const openBraceIdx = afterGet.indexOf('{', ifStart);
  let depth = 0;
  let closeBraceIdx = -1;
  for (let i = openBraceIdx; i < afterGet.length; i++) {
    const ch = afterGet[i];
    if (ch === '{') depth++;
    else if (ch === '}') {
      depth--;
      if (depth === 0) {
        closeBraceIdx = i;
        break;
      }
    }
  }
  if (closeBraceIdx === -1) {
    errors.push('Failed to parse if (!stEl) { ... } block in ui/src/composer/index.js.');
    return;
  }

  const insideIf = afterGet.slice(openBraceIdx + 1, closeBraceIdx);
  const afterIf = afterGet.slice(closeBraceIdx + 1, closeBraceIdx + 200);
  const assignRe = new RegExp(`${varName}\\.textContent\\s*=\\s*COMPOSER_CSS`);

  if (assignRe.test(insideIf) && !assignRe.test(afterIf)) {
    errors.push(
      'ui/src/composer/index.js assigns style.textContent inside "if (!stEl)" — existing #ag-gemini-pet-composer-css would skip hot updates!'
    );
  } else if (!assignRe.test(afterIf)) {
    errors.push(
      'ui/src/composer/index.js must assign stEl.textContent = COMPOSER_CSS right after "if (!stEl) { ... }" so hot reload updates CSS.'
    );
  }
}

function checkPlaywrightSseNetworkIdle(errors) {
  const candidates = walkFiles(PLUGIN_ROOT, new Set(['.py', '.js', '.mjs', '.ts']));
  const networkIdleRe = /(?:wait_until\s*=|waitUntil\s*:|wait_for_load_state\s*\(|waitForLoadState\s*\()\s*["']networkidle["']/g;

  for (const file of candidates) {
    const rel = relPath(file);
    if (rel === 'scripts/check-guardrails.mjs' || rel === 'ui/composer-bundle.js') continue;
    const text = fs.readFileSync(file, 'utf8');
    if (!networkIdleRe.test(text)) continue;
    networkIdleRe.lastIndex = 0;

    const usesPlaywright = /(?:playwright|page\.goto|wait_for_load_state|waitForLoadState)/.test(text);
    const touchesLocalOrSse = /(?:127\.0\.0\.1|localhost|desktop\.html|app\.html|47921|EventSource|\/events)/.test(text);
    const inAutomationDir = rel.startsWith('scripts/') || rel.startsWith('test/') || rel.startsWith('video_build/');

    if (usesPlaywright && (touchesLocalOrSse || inAutomationDir)) {
      let m;
      while ((m = networkIdleRe.exec(text)) !== null) {
        const ln = lineNumberAt(text, m.index);
        errors.push(
          `Forbidden Playwright "networkidle" on local/SSE page at ${rel}:${ln}. Use "domcontentloaded" instead.`
        );
      }
    }
  }
}

function stripPsCommentsAndStrings(psText) {
  return psText
    .replace(/<#[\s\S]*?#>/g, ' ')
    .replace(/#[^\r\n]*/g, ' ')
    .replace(/'(?:''|[^'])*'/g, "''")
    .replace(/"(?:`[\s\S]|[^"])*"/g, '""');
}

function checkPowerShellAndWindowsSafety(errors) {
  const candidates = walkFiles(PLUGIN_ROOT, new Set(['.ps1', '.mjs', '.js', '.py', '.yml', '.yaml']));

  for (const file of candidates) {
    const rel = relPath(file);
    if (rel === 'scripts/check-guardrails.mjs' || rel === 'ui/composer-bundle.js') continue;
    const text = fs.readFileSync(file, 'utf8');

    if (rel.endsWith('.ps1')) {
      const stripped = stripPsCommentsAndStrings(text);
      const chainMatch = /\s&&\s/.exec(stripped);
      if (chainMatch) {
        const ln = lineNumberAt(stripped, chainMatch.index);
        errors.push(`PowerShell 5.1 forbids "&&" operator at ${rel}:${ln}.`);
      }
      if (/state-hub/i.test(text) && /(?:Stop-Process|taskkill|\.Kill\s*\(|\.Terminate\s*\(|Win32_Process|Get-CimInstance|Get-WmiObject)/i.test(text)) {
        if (!/node\.exe/i.test(text)) {
          errors.push(
            `PowerShell script ${rel} matching "state-hub" must explicitly filter "node.exe" (e.g. $_.Name -eq 'node.exe').`
          );
        }
      }
    } else if (/['"](?:powershell(?:\.exe)?|pwsh(?:\.exe)?)['"]/i.test(text)) {
      // Inspect PowerShell command blocks/strings inside non-.ps1 files
      const psCmdContext = /(?:Win32_Process|Stop-Process|Get-CimInstance|Get-WmiObject|Get-Process)/i.test(text);
      if (psCmdContext && /state-hub/i.test(text)) {
        // Check string literals containing state-hub or PowerShell kill commands
        const psStringRe = /"(?:\\.|[^"\\\r\n])*"|'(?:\\.|[^'\\\r\n])*'|`(?:\\.|[^`\\])*`/g;
        let sm;
        const psSnippets = [];
        while ((sm = psStringRe.exec(text)) !== null) {
          const s = sm[0];
          if (/state-hub/i.test(s) || /(?:Stop-Process|Win32_Process|Get-CimInstance|Get-WmiObject)/i.test(s)) {
            psSnippets.push(s);
          }
        }
        const joined = psSnippets.join('\n');
        if (/state-hub/i.test(joined) && /(?:Stop-Process|Win32_Process|Get-CimInstance|Get-WmiObject)/i.test(joined)) {
          if (!/node\.exe/i.test(joined)) {
            errors.push(
              `PowerShell command in ${rel} matching "state-hub" must explicitly filter "node.exe" (e.g. $_.Name -eq 'node.exe').`
            );
          }
          if (/\s&&\s/.test(joined)) {
            errors.push(`PowerShell command in ${rel} must be PS 5.1 compatible (no "&&").`);
          }
        }
      }
    }

    if (rel.startsWith('scripts/') && rel.endsWith('.mjs') && /node:child_process|child_process/.test(text)) {
      const spawnRe = /(?<!\.)\b(?:spawn|spawnSync|execFile|execFileSync|exec|execSync)\s*\(/g;
      let m;
      while ((m = spawnRe.exec(text)) !== null) {
        const snippet = text.slice(m.index, m.index + 320);
        if (!/windowsHide\s*:\s*true/.test(snippet)) {
          const ln = lineNumberAt(text, m.index);
          errors.push(`Child process call at ${rel}:${ln} must set "windowsHide: true".`);
        }
      }
    }
  }
}

function checkComposerRuntimeSafety(errors) {
  const indexPath = path.join(PLUGIN_ROOT, 'ui', 'src', 'composer', 'index.js');
  if (!fs.existsSync(indexPath)) {
    errors.push('Missing ui/src/composer/index.js.');
    return;
  }
  const indexSrc = fs.readFileSync(indexPath, 'utf8');
  const staleRefRe = /\b(?:chatWaiting|chatPopEl|chatPopOpen|chatPopBodyEl|chatPopInputEl|chatPopSendEl|chatSessionId|chatReqId|chatStreamBuf|setChatPopOpen)\b/g;
  let m;
  while ((m = staleRefRe.exec(indexSrc)) !== null) {
    const ln = lineNumberAt(indexSrc, m.index);
    errors.push(
      `Stale removed inline-chat identifier "${m[0]}" at ui/src/composer/index.js:${ln}. Use chatPop.* API instead.`
    );
  }
  if (!/catch\s*\([^)]*\)\s*\{\s*try\s*\{\s*destroySelf\(\)\s*;?\s*\}\s*catch/.test(indexSrc)) {
    errors.push('ui/src/composer/index.js mountComposerPet catch block must call destroySelf() to prevent zombie mounts.');
  }
  if (!/\brenderCount\b/.test(indexSrc) || !/\blastRenderError\b/.test(indexSrc)) {
    errors.push('ui/src/composer/index.js must expose renderCount and lastRenderError in getDebugState().');
  }
}

async function main() {
  const errors = [];
  const expectedVersion = await checkSingleSourceComposerVersion(errors);
  checkCssMainImgSelector(errors);
  checkStyleHotReload(errors);
  checkPlaywrightSseNetworkIdle(errors);
  checkPowerShellAndWindowsSafety(errors);
  checkComposerRuntimeSafety(errors);

  if (errors.length > 0) {
    fail(errors);
  }

  console.log(`[PASS] All guardrails passed (COMPOSER_VERSION=${expectedVersion})`);
}

main().catch((err) => {
  console.error('[FAIL] check-guardrails crashed:', err && err.stack ? err.stack : err);
  process.exit(1);
});
