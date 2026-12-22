# SCA Testing Report – CyberIncident Hub

**Project:** CyberIncident Hub  
**Testing:** Software Composition Analysis (SCA)  
**Date:** 22 December 2026

## 1. Objective

To identify known security vulnerabilities in third-party packages and dependencies used by the CyberIncident Hub application.

## 2. Tools used

| Tool | Purpose | Component |
|---|---|---|
| npm audit | Checks npm dependencies for known vulnerabilities | React frontend |
| pip-audit | Checks Python dependencies for known vulnerabilities | Python backend |

## 3. Frontend SCA – npm audit

**Dependency file:** `frontend/package.json`

Command:

```powershell
npm.cmd audit
```

Initial scan encountered a DNS resolution error (`ENOTFOUND registry.npmjs.org`). After checking DNS resolution, the audit was successfully executed.

**Result:** 0 vulnerabilities reported.

## 4. Backend SCA – pip-audit

Installed pip-audit version: **2.10.1**

Installation command:

```powershell
.\venv\Scripts\python.exe -m pip install pip-audit
```

Scan command:

```powershell
.\venv\Scripts\python.exe -m pip_audit
```

**Result:**

```text
No known vulnerabilities found
```

## 5. Overall results

| Component | Tool | Result |
|---|---|---|
| Frontend | npm audit | 0 vulnerabilities |
| Backend | pip-audit | No known vulnerabilities found |

## 6. Limitations

- Results reflect the dependency versions and environment scanned.
- Zero findings do not guarantee complete application security.
- SCA does not replace SAST, DAST or manual security testing.
- Future dependency updates may introduce new vulnerabilities.

## 7. Recommended actions

1. Regularly scan dependencies.
2. Investigate newly reported vulnerabilities.
3. Update vulnerable packages safely.
4. Integrate SCA scans into GitHub Actions.
5. Review security findings before deployment.

## 8. Conclusion

Initial SCA testing was completed for both frontend and backend dependencies.

npm audit reported zero vulnerabilities, while pip-audit reported no known vulnerabilities.

The next activity is integrating SCA tools into the GitHub Actions CI/CD pipeline.