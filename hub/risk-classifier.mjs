const HIGH_RISK_RULES = [
  {
    reason: 'destructive_delete',
    re: /(?:^|[\s;|&`])rm\s+-[a-zA-Z]*r[a-zA-Z]*f|remove-item\b[^\r\n]*-recurse[^\r\n]*-force|del\s+\/f\s+\/s\s+\/q|\bformat\s+[a-z]:|\bdrop\s+table\b|\btruncate\s+table\b/i,
  },
  {
    reason: 'destructive_git',
    re: /\bgit\s+push\b[^\r\n]*(?:--force\b|-f\b)|\bgit\s+reset\s+--hard\b|\bgit\s+clean\s+-[a-zA-Z]*f[a-zA-Z]*d[a-zA-Z]*x/i,
  },
  {
    reason: 'remote_exec_or_priv',
    re: /\b(?:curl|wget)\b[^\r\n]*\|\s*(?:ba)?sh\b|\b(?:irm|iwr)\b[^\r\n]*\|\s*iex\b|\binvoke-expression\b|\breg\s+delete\b|\bschtasks\s+\/create\b|\bnet\s+user\b|\bchmod\s+777\b/i,
  },
  {
    reason: 'sensitive_path',
    re: /(?:~|\/|\\|\.)\.ssh(?:\/|\\|$)|(?:~|\/|\\|\.)\.aws(?:\/|\\|$)|hub\.token\b|c:\\windows\\system32\b/i,
  },
];

const MEDIUM_RISK_TOOLS = new Set([
  'run_command',
  'write_to_file',
  'replace_file_content',
  'multi_replace_file_content',
  'delete_file',
]);

export function classifyConfirmationRisk({
  kind = 'approval',
  toolName = '',
  summary = '',
  command = '',
} = {}) {
  if (kind !== 'approval') {
    return { riskLevel: 'low', riskReasons: [] };
  }

  const haystack = [toolName, summary, command].filter(Boolean).join('\n');
  const riskReasons = [];
  for (const rule of HIGH_RISK_RULES) {
    if (rule.re.test(haystack)) {
      riskReasons.push(rule.reason);
    }
  }

  if (riskReasons.length > 0) {
    return { riskLevel: 'high', riskReasons };
  }

  if (MEDIUM_RISK_TOOLS.has(String(toolName || '').trim())) {
    return { riskLevel: 'medium', riskReasons: ['mutating_tool'] };
  }

  return { riskLevel: 'low', riskReasons: [] };
}
