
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
