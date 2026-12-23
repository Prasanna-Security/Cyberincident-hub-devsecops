# SQL Injection – SAST Detection and Remediation Report

## 1. Project Overview

**Project:** CyberIncident Hub  
**Security Category:** Web Application Security / DevSecOps  
**Testing Type:** Static Application Security Testing (SAST)  
**Detection Tool:** Semgrep  
**CI/CD Platform:** GitHub Actions  
**Target:** Python SQLite login demonstration application

## 2. Objective

The objective of this exercise was to demonstrate how SQL Injection vulnerabilities can be introduced, detected through static code analysis, and remediated using parameterized SQL queries.

A custom Semgrep rule was integrated into the GitHub Actions pipeline to identify unsafe SQL query construction.

## 3. Vulnerability Demonstration

An intentionally vulnerable login function was initially implemented using SQL string concatenation.

**Vulnerable implementation:**

```python
query = (
    "SELECT * FROM lab_users "
    "WHERE username = '" + username +
    "' AND password = '" + password + "'"
)
cursor.execute(query)
```

**Security risk:**

User-controlled input was concatenated directly into the SQL statement. This could allow an attacker to manipulate the query and potentially bypass authentication.

SQL Injection was successfully demonstrated in the isolated lab environment.

## 4. SAST Detection Using Semgrep

A custom Semgrep rule was created:

**Rule ID:** `cyberincident-sql-string-concatenation`

**Severity:** ERROR

**Detection objective:** Identify SQL query construction using unsafe string concatenation.

The rule was configured to run against the SQL Injection lab directory.

During the vulnerable-code test, Semgrep identified one blocking finding.

**Finding message:**

Potential SQL injection: SQL query is built using string concatenation.

## 5. Remediation

The vulnerable SQL query was replaced with a parameterized SQL statement.

**Secure implementation:**

```python
query = """
    SELECT * FROM lab_users
    WHERE username = ? AND password = ?
"""

cursor.execute(query, (username, password))
result = cursor.fetchone()
```

**Remediation explanation:**

- SQL query structure is separated from user-provided values.
- SQLite binds the values through placeholders.
- User input cannot modify the intended SQL query structure through this operation.

The dummy user insertion operation also uses parameterized queries.

## 6. CI/CD Integration

The custom Semgrep rule was integrated into:

`.github/workflows/security-scan.yml`

A dedicated GitHub Actions job was configured:

**Job:** SQL Injection Security Scan

The scan uses the custom Semgrep rule with the `--error` option, making detected findings fail the job.

## 7. Validation Results

| Validation | Result |
|---|---|
| Vulnerable SQL query detection | 1 blocking finding |
| Secure parameterized query scan | 0 findings |
| Backend Security Checks | Passed |
| Frontend Security Checks | Passed |
| SQL Injection Security Scan | Passed |

**Final GitHub Actions result:** 3 out of 3 security jobs passed.

## 8. Security Outcome

The exercise demonstrated:

1. SQL Injection vulnerability identification.
2. Custom SAST rule creation.
3. Automated security scanning.
4. CI/CD security gate integration.
5. Secure SQL query implementation.
6. Validation of remediation through automated scanning.

## 9. Limitations and Further Improvements

- The custom Semgrep rule detects a specific unsafe string-concatenation pattern and does not identify every possible SQL Injection vulnerability.
- Zero findings do not guarantee that an application is completely free from SQL Injection.
- The lab uses dummy credentials and plaintext passwords for demonstration only.
- Real applications should use secure password hashing, such as Argon2, and appropriate authentication controls.
- Further testing should include dynamic application security testing (DAST).

## 10. Conclusion

Successfully demonstrated the SQL Injection vulnerability lifecycle, from initial vulnerability identification to remediation and automated CI/CD validation.

The exercise demonstrates how SAST tools and automated security gates can help identify insecure coding patterns before deployment.