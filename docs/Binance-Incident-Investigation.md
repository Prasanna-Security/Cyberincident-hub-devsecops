
# Binance Cybersecurity Incident Investigation

## 1. Incident Overview

- Organization: Binance
- Incident date: 29 October 2026
- Incident category: Cryptocurrency theft / Internal infrastructure compromise
- Affected infrastructure: Hot wallets and internal wallet-signing service
- Reported value of assets impacted: Approximately USD 6.34 billion
- Investigation status: Public reporting available; some technical details remain undisclosed.

## 2. Confirmed Attack Sequence

1. An attacker approached an employee through a fake recruitment process.
2. The employee downloaded a malicious coding assignment onto a work computer.
3. The malware established communication with an attacker-controlled server.
4. Attackers leveraged compromised internal AI tooling.
5. Credentials and a container deployment permission token were misused.
6. Attackers deployed a container and triggered a malicious script.
7. Attackers obtained unauthorized access to the internal wallet-signing service.
8. Unauthorized cryptocurrency transactions were signed and transferred.

## 3. Systems and Assets Affected

- Employee engineering workstations
- Internal AI coding tool
- Container deployment environment
- Wallet-signing service
- Cryptocurrency hot wallets

## 4. Initial Security Observations

- Social engineering targeting employees
- Malicious software execution
- Compromised developer environment
- Credential and deployment-token misuse
- Unauthorized access to sensitive signing operations
- Transaction authorization controls requiring review

## 5. Important Technical Concepts to Investigate

- Social engineering
- Endpoint compromise
- Persistence
- Lateral movement
- Container security
- Credential security
- Wallet-signing architecture
- Multi-Party Computation (MPC)
- Ethereum EIP-7702 authorization

## 6. Evidence and References

- Binance: Initial Findings and Response Update, 3 November 2026.
- Binance: Asset Coverage Completed and What’s Been Done, 14 December 2026.
- US Department of Justice: Verified Complaint for Forfeiture, 23 November 2026.

## 7. Open Investigation Questions

- How were deployment permissions insufficiently restricted?
- What controls could have prevented unauthorized container deployment?
- How should signing requests be independently authorized?
- How could suspicious transaction activity be detected earlier?
- How could incident containment invalidate existing on-chain authorizations?

---

## 8. Security Finding 01 – Employee Workstation Compromise

### 8.1 Incident Evidence
Binance reported that an engineer downloaded malicious software through a fake recruitment assignment. The malicious code executed on the employee's workstation and communicated with attacker-controlled infrastructure.

### 8.2 Security Risk
A compromised developer workstation can expose credentials, active sessions and access to internal development resources.

### 8.3 Security Assessment
The incident demonstrates the risks of executing untrusted code in a developer environment and the importance of endpoint protection.

### 8.4 Recommended Security Controls

| Security Control | Purpose |
|---|---|
| Application Allowlisting | Prevent unauthorized applications from executing |
| EDR | Detect and respond to suspicious endpoint activity |
| Least Privilege | Restrict unnecessary employee permissions |
| Secure Web Gateway | Control access to risky websites and downloads |
| Developer Environment Isolation | Separate untrusted code from sensitive systems |
| Credential Protection | Protect credentials and authentication tokens |

### 8.5 Validation Plan
1. Create a harmless test executable in a controlled Windows lab.
2. Configure an application execution restriction.
3. Attempt to execute the unapproved application.
4. Verify that execution is blocked.
5. Review the security logs.
6. Document the test results.

### 8.6 Learning Outcome
Application Allowlisting, EDR and least privilege provide complementary security protections. No single control can prevent every endpoint compromise.

### 8.7 Evidence Classification
- Confirmed: Malicious code executed on an engineer's workstation.
- Analyst assessment: A compromised developer endpoint can create risks to internal resources.
- Recommendations: Defensive controls proposed for our project.
- Limitation: These recommendations do not establish which controls were absent from Binance's environment.
### 8.8 Application Allowlisting – Initial Lab Simulation

**Environment:** Windows 10 Pro Virtual Machine

**Tool:** Microsoft AppLocker

**Test Type:** Policy simulation (not enforced)

| Test File | Policy Decision | Result |
|---|---|---|
| TestApp.ps1 | Allowed | Matched explicit hash-based Allow rule |
| UnapprovedApp.ps1 | DeniedByDefault | No matching Allow rule |

**Observation:**

The AppLocker simulation allowed the approved test script based on its SHA-256 hash. The unapproved script received a DeniedByDefault decision.

**Limitation:**

This was a policy simulation only. Actual execution blocking has not yet been demonstrated.

**Evidence Screenshot:**

### 8.8 Application Allowlisting – Initial Lab Simulation

**Environment:** Windows 10 Pro Virtual Machine

**Tool:** Microsoft AppLocker

**Test Type:** Policy simulation (not enforced)

| Test File | Policy Decision | Result |
|---|---|---|
| TestApp.ps1 | Allowed | Matched explicit hash-based Allow rule |
| UnapprovedApp.ps1 | DeniedByDefault | No matching Allow rule |

Observation:

The AppLocker simulation allowed the approved test script based on its SHA-256 hash. The unapproved script received a DeniedByDefault decision.

Limitation:

This was a policy simulation only. Actual execution blocking has not yet been demonstrated.


**Evidence Screenshot:**

![AppLocker policy simulation](evidence/binance/security-finding-01/applocker-policy-simulation.png)

### 8.9 AppLocker Policy Testing and Validation

**Objective:** Validate whether AppLocker can distinguish between an approved script and an unapproved script using a hash-based allowlisting policy.

**Test Environment:** Windows 10 Pro Virtual Machine  
**Test Location:** `C:\AppLockerLab`

**Test Cases:**

| Test ID | Test Description | Expected Result | Observed Result | Status |
|---|---|---|---|---|
| APP-01 | Simulate execution of approved TestApp.ps1 | Allowed | Allowed | PASS |
| APP-02 | Simulate execution of UnapprovedApp.ps1 | DeniedByDefault | DeniedByDefault | PASS |
| APP-03 | Verify effective AppLocker policy | Script collection in AuditOnly mode | AuditOnly confirmed | PASS |
| APP-04 | Verify AppLocker audit events | Relevant audit events generated | Event ID 8009 reported component unavailable | BLOCKED |
| APP-05 | Verify actual execution blocking | Unapproved script blocked | Not tested | PENDING |

**Testing Procedure:**

1. Created two harmless PowerShell test scripts.
2. Generated a SHA-256 hash-based Allow rule for TestApp.ps1.
3. Created default AppLocker Script Rules.
4. Used Test-AppLockerPolicy to simulate policy decisions.
5. Confirmed the approved script received an Allowed decision.
6. Confirmed the unapproved script received a DeniedByDefault decision.
7. Configured Script Rules in AuditOnly mode.
8. Verified the effective policy using Get-AppLockerPolicy.

**Findings:**

The policy simulation successfully distinguished the approved script from the unapproved script. However, the Windows 10 VM returned Event ID 8009 indicating that the AppLocker component was unavailable on the installed SKU.

Consequently, actual enforcement and runtime audit logging could not be validated.

**Conclusion:**

Hash-based application allowlisting was successfully demonstrated through policy simulation. Further validation using an updated, supported Windows environment is required to demonstrate actual enforcement.
