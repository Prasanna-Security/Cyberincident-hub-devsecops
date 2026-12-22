# SAST Testing Report – CyberIncident Hub

**Project:** CyberIncident Hub  
**Testing date:** 22 December 2026  
**Status:** Initial SAST checks completed; follow-up remains.

## 1. Objective

Static Application Security Testing (SAST) was performed to inspect source code for potential security weaknesses without executing the application.

The checks covered:
- Python backend source using Bandit.
- JavaScript/React frontend source using Semgrep.

## 2. Tools used

| Tool | Purpose | Scope |
|---|---|---|
| Bandit | Static security analysis for Python | Backend |
| Semgrep | Static analysis using JavaScript rules | Frontend |
| Docker | Runs Semgrep in a container | Frontend scan environment |

## 3. Bandit – Backend

### Commands used

Run from the `backend` directory:

```powershell
.\venv\Scripts\python.exe -m bandit -r . -x ./venv
```

Targeted check:

```powershell
.\venv\Scripts\python.exe -m bandit .\main.py -t B105 -f json
```

Save JSON output:

```powershell
.\venv\Scripts\python.exe -m bandit .\main.py -t B105 -f json > bandit-report.json
```

### Observation and analysis

The recursive scan reported a low-severity, medium-confidence `B105:hardcoded_password_string` finding at `main.py` for:

```python
"token_type": "bearer"
```

The value `bearer` identifies the standard HTTP Bearer authentication scheme in the login response. It is not a password or hardcoded credential, so this was assessed as a likely false positive for this specific code.

A `# nosec B105` suppression was attempted. However, Bandit also printed warnings that the `nosec` comment did not match a failed test on the relevant line. The suppression behaviour was therefore not confirmed as clean.

The targeted JSON report showed no errors and an empty `results` array. It also showed `skipped_tests: 1` and `nosec: 0`. This targeted result should not be treated as proof that the complete backend is vulnerability-free. The earlier recursive scan reported the finding, and the suppression warnings need review.

**Backend assessment:** Bandit was run against the backend and the `B105` finding was investigated. Follow-up is required to resolve the suppression warning and rerun/review the recursive scan.

## 4. Semgrep – Frontend

### Command used

Run from the project root:

```powershell
docker run --rm -v "${PWD}/frontend:/src" semgrep/semgrep semgrep scan --config p/javascript --no-git-ignore /src/src
```

This mounts the local `frontend` folder at `/src` in the container and scans `/src/src`, corresponding to the local `frontend/src` directory.

### Results

| Metric | Result |
|---|---:|
| Rules run | 68 |
| Targets scanned | 2 |
| Parsed lines | Approximately 100% |
| Findings | 0 |
| Blocking findings | 0 |

### Analysis

Semgrep successfully scanned two frontend source files using 68 JavaScript rules. No findings were reported by the selected rules.

This result is limited to the two files scanned and the rules applied. It does not establish that all frontend files, dependencies, runtime behaviour, or application security controls are free from vulnerabilities.

## 5. Overall findings and limitations

| Area | Tool | Observation | Status |
|---|---|---|---|
| Backend Python source | Bandit | `B105` flagged the HTTP Bearer scheme string; likely false positive. Suppression warnings need review. | Follow-up required |
| Frontend React source | Semgrep | 2 files scanned, 68 rules run, 0 findings. | Initial scan completed |

### Limitations

1. The Semgrep scan covered two frontend source files only.
2. Zero findings means no issue was detected by the rules applied to the files scanned; it is not a guarantee of security.
3. Bandit and Semgrep cover different languages and rule sets. Neither replaces manual code review or dynamic testing.
4. Third-party dependency vulnerabilities are assessed separately through Software Composition Analysis (SCA).
5. Dynamic Application Security Testing (DAST) is not covered by this report.

## 6. Recommended follow-up

1. Review the Bandit `B105` suppression warning and rerun the recursive backend scan.
2. Confirm the intended frontend source files are included as the frontend grows.
3. Perform SCA on backend and frontend dependencies.
4. Add security scans to the CI/CD pipeline so they run automatically on code changes.
5. Perform DAST against the running application and API in a controlled local test environment.

## 7. Conclusion

Initial SAST checks were performed on the CyberIncident Hub backend and frontend using Bandit and Semgrep.

Semgrep scanned two frontend source files with 68 rules and reported zero findings. Bandit identified a likely false positive involving the standard HTTP Bearer scheme value; its targeted check returned no findings, but suppression warnings require follow-up.

SAST should therefore be treated as an initial security-testing activity, not as completed security assurance. The next planned activity is **Software Composition Analysis (SCA)** to assess third-party package dependencies.
