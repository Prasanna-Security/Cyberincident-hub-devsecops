const repository = 'Prasanna-Security/Cyberincident-hub-devsecops'

export const securityWorkflow = {
  apiBaseUrl: `https://api.github.com/repos/${repository}`,
  workflowUrl: `https://github.com/${repository}/blob/main/.github/workflows/security-scan.yml`,
}

export const sastScanners = [
  {
    id: 'semgrep-frontend',
    name: 'Semgrep',
    description: 'JavaScript static analysis using the p/javascript ruleset.',
    scope: 'frontend/src',
    jobName: 'Frontend Security Checks',
    stepName: 'Run Semgrep frontend scan',
  },
  {
    id: 'bandit',
    name: 'Bandit',
    description: 'Python static analysis for common security issues.',
    scope: 'backend (excluding backend/venv)',
    jobName: 'Backend Security Checks',
    stepName: 'Run Bandit SAST scan',
  },
  {
    id: 'custom-sqli',
    name: 'Custom Semgrep SQL injection rule',
    description: 'Repository-specific source-pattern scan for SQL injection risks.',
    scope: 'security/sqli-lab · cyberincident-sql-string-concatenation',
    jobName: 'SQL Injection Security Scan',
    stepName: 'Run Custom SQL Injection Security Scan',
  },
]

export const dependencyScanners = [
  {
    id: 'npm-audit',
    name: 'npm audit',
    description: 'Dependency vulnerability audit; this is SCA, not SAST.',
    scope: 'frontend/package-lock.json',
    jobName: 'Frontend Security Checks',
    stepName: 'Run npm audit',
  },
  {
    id: 'pip-audit',
    name: 'pip-audit',
    description: 'Python dependency vulnerability audit; this is SCA, not SAST.',
    scope: 'backend/requirements.txt',
    jobName: 'Backend Security Checks',
    stepName: 'Run pip-audit SCA scan',
  },
]

export const futureSecurityIntegrations = [
  {
    id: 'dast',
    name: 'DAST',
    description: 'Dynamic testing against a running application is not currently connected to this workflow.',
    tool: 'Future integration · OWASP ZAP',
  },
  {
    id: 'waf',
    name: 'WAF',
    description: 'Web application firewall evaluation is not currently active in this project.',
    tool: 'Future integration · WAF lab',
  },
]
