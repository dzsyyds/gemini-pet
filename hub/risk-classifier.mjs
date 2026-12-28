export const DEFAULT_PROTECTED_PATHS = Object.freeze([
  'win32/Program.cs',
  'PRODUCT.md',
]);

const HIGH_RISK_RULES = [
  {
    reason: 'destructive_delete',
    zh: '包含高危删除或清空指令',
    tag: 'destructive',
    re: /(?:^|[\s;|&`])rm\s+-[a-zA-Z]*r[a-zA-Z]*f|remove-item\b[^\r\n]*(?:-recurse\b[^\r\n]*-force\b|-force\b[^\r\n]*-recurse\b)|\b(?:rd|rmdir)\s+(?:\/s\s+\/q|\/q\s+\/s)\b|del\s+\/f\s+\/s\s+\/q|\bformat\s+[a-z]:|\bdrop\s+table\b|\btruncate\s+table\b/i,
  },
  {
    reason: 'destructive_git',
    zh: '包含不可逆 Git 强推或硬重置操作',
    tag: 'destructive-git',
    re: /\bgit\s+push\b[^\r\n]*(?:--force\b|-f\b)|\bgit\s+reset\s+--hard\b|\bgit\s+clean\s+-[a-zA-Z]*f[a-zA-Z]*d[a-zA-Z]*x/i,
  },
  {
    reason: 'remote_exec_or_priv',
    zh: '包含远程脚本执行或提权操作',
    tag: 'remote-exec',
    re: /\b(?:curl|wget)\b[^\r\n]*\|\s*(?:ba)?sh\b|\b(?:irm|iwr)\b[^\r\n]*\|\s*iex\b|\binvoke-expression\b|\bpowershell(?:\.exe)?\b[^\r\n]*\s-(?:enc|encodedcommand|e)\b|\bcmd(?:\.exe)?\s+\/c\b[^\r\n]*(?:\bdel\b|\brd\b|\brmdir\b|\breg\s+delete\b|\bpowershell\b)|\breg\s+delete\b|\bschtasks\s+\/create\b|\bnet\s+user\b|\bchmod\s+777\b/i,
  },
  {
    reason: 'sensitive_path',
    zh: '涉及敏感凭据或系统核心路径',
    tag: 'sensitive',
    re: /(?:~|\/|\\|\.)\.ssh(?:\/|\\|$)|(?:~|\/|\\|\.)\.aws(?:\/|\\|$)|hub\.token\b|c:\\windows\\system32\b/i,
  },
];

const MEDIUM_RISK_TOOLS = new Set([
  'run_command',
  'bash',
  'shell',
  'write_file',
  'edit_file',
  'patch_file',
  'write_to_file',
  'replace_file_content',
  'multi_replace_file_content',
  'delete_file',
]);

function normalizePathForMatch(p) {
  return String(p || '').replace(/\\/g, '/').toLowerCase();
}

export function classifyConfirmationRisk({
  kind = 'approval',
  toolName = '',
  summary = '',
  command = '',
  filePath = '',
  protectedPaths = DEFAULT_PROTECTED_PATHS,
} = {}) {
  if (kind !== 'approval' && kind !== 'plan_review') {
    return { riskLevel: 'low', riskReasons: [], reasons: [], tags: [] };
  }

  const haystack = [toolName, summary, command, filePath].filter(Boolean).join('\n');
  const normHaystack = normalizePathForMatch(haystack);

  const riskReasons = [];
  const reasons = [];
  const tags = [];

  for (const rule of HIGH_RISK_RULES) {
    if (rule.re.test(haystack)) {
      riskReasons.push(rule.reason);
      reasons.push(rule.zh);
      tags.push(rule.tag);
    }
  }

  const protectedList = Array.isArray(protectedPaths) && protectedPaths.length
    ? protectedPaths
    : DEFAULT_PROTECTED_PATHS;
  for (const rawProt of protectedList) {
    const prot = normalizePathForMatch(rawProt).trim();
    if (!prot) continue;
    if (normHaystack.includes(prot)) {
      if (!riskReasons.includes('protected_path')) riskReasons.push('protected_path');
      reasons.push(`涉及受保护冻结路径: ${rawProt}`);
      if (!tags.includes('frozen-path')) tags.push('frozen-path');
    }
  }

  if (riskReasons.length > 0) {
    return { riskLevel: 'high', riskReasons, reasons, tags };
  }

  if (kind === 'approval' && MEDIUM_RISK_TOOLS.has(String(toolName || '').trim())) {
    return {
      riskLevel: 'medium',
      riskReasons: ['mutating_tool'],
      reasons: ['涉及本地文件修改或命令执行'],
      tags: ['mutating'],
    };
  }

  return { riskLevel: 'low', riskReasons: [], reasons: [], tags: [] };
}
