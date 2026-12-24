export const incidents = [
  {
    id: 'metabase-h2-rce',
    name: 'Metabase – H2 Database Connection String Injection and Remote Code Execution',
    category: 'Remote Code Execution (RCE)',
    eventType: 'Vulnerability disclosure',
    date: 'July 2023',
    status: 'Security advisory',
    summary:
      'Metabase disclosed unauthenticated remote code execution vulnerabilities involving user-supplied H2 database connection strings. Its follow-up advisory explained that H2 connection strings could include executable code and identified the connection-validation API, callable without validation, as the primary vector for later H2 disclosures. The advisories describe multiple disclosures; they do not establish a customer breach.',
    timeline: [
      {
        date: 'July 20, 2023',
        title: 'Metabase issues an urgent security advisory',
        detail:
          'Metabase warned that an unauthenticated attacker could run commands with the privileges of the Metabase server. The vendor said it had found no known exploitation of that vulnerability at the time.',
      },
      {
        date: 'July 21, 2023',
        title: 'Patched Metabase releases published',
        detail:
          'Metabase published patched releases, including 0.46.6.1 for open source and 1.46.6.1 for Enterprise, with additional fixes for supported older branches.',
      },
      {
        date: 'July 28, 2023',
        title: 'Follow-up H2 connection-string advisory',
        detail:
          'Metabase disclosed additional H2 connection-string vulnerabilities, said the later exploit was in the wild, and announced that it was removing support for adding H2 databases.',
      },
    ],
    methodology: [
      'Metabase explained that user-supplied H2 connection strings can include code executed by H2, creating a server-side code-execution path through unsafe connection-string handling.',
      'Metabase identified its connection-validation API as the primary vector for the later H2 disclosures and said it could be called without validation.',
      'The advisories describe a path to unauthenticated server-side command execution; they do not publish a full exploit procedure.',
    ],
    affectedAssets: [
      'Self-hosted Metabase versions identified as affected in the vendor advisories; the July 20 advisory identifies X.43 and later as at risk.',
      'The Metabase server process and its host, with potential command execution at the server process privilege level.',
      'The connection-validation path and H2 connection handling described in Metabase’s July 28 follow-up.',
      'Metabase stated that using H2 as the Metabase application database was unaffected; the disclosed exposure concerned H2 database connection setup and validation.',
      'Metabase did not publish customer-specific affected-host or compromise counts.',
    ],
    rootCause:
      'Metabase attributed the issue to unsafe handling of user-supplied H2 database connection strings that could include executable code. Its initial advisory does not provide a complete technical chain for CVE-2023-38646; the later H2 advisory covers additional disclosures.',
    businessImpact: [
      'Potential impact: unauthenticated server command execution with the privileges of the Metabase process.',
      'Metabase reported no known exploitation of the initial vulnerability in its July 20 advisory. Its July 28 advisory separately said a later H2 exploit was in the wild.',
      'No customer data loss, breach count, or financial impact was disclosed in these advisories.',
    ],
    recommendations: [
      'Upgrade self-hosted instances to the applicable fixed release and confirm the installed edition and version against Metabase’s advisory.',
      'Inventory internet-accessible Metabase instances and review relevant server and application logs for unexpected activity.',
      'Limit the Metabase process and host to the minimum privileges and network access needed for operation.',
      'Avoid enabling or accepting database connection features that are not required; follow Metabase’s H2 support guidance.',
    ],
    references: [
      {
        title: 'Please upgrade your Metabase immediately',
        publisher: 'Metabase',
        url: 'https://www.metabase.com/blog/vulnerability-advisory',
      },
      {
        title: 'H2-related remote code execution found',
        publisher: 'Metabase',
        url: 'https://www.metabase.com/blog/vulnerability-advisory-h2',
      },
      {
        title: 'CVE-2023-38646',
        publisher: 'NIST National Vulnerability Database',
        url: 'https://nvd.nist.gov/vuln/detail/CVE-2023-38646',
      },
      {
        title: 'Metabase v0.46.6.1 release',
        publisher: 'Metabase GitHub repository',
        url: 'https://github.com/metabase/metabase/releases/tag/v0.46.6.1',
      },
    ],
  },
  {
    id: 'zeabur-2026',
    name: 'Zeabur - Shared-cluster compromise and RCE',
    category: 'Cloud & platform security',
    eventType: 'Confirmed incident',
    date: 'August-September 2026',
    status: 'Vendor investigation published',
    summary:
      'Zeabur’s investigation says an attacker entered through a user-deployed NextChat service in a shared cluster, then crossed several platform and infrastructure boundaries. Zeabur confirmed reads of project environment variables and part of its production database.',
    timeline: [
      {
        date: 'August 27, 2026',
        title: 'Initial access and escalation',
        detail:
          'Zeabur’s logs place the earliest confirmed database intrusion record at 07:54 UTC. The vendor traced the entry point to a public NextChat v2.16.1 service and CVE-2026-7644.',
      },
      {
        date: 'August 28, 2026',
        title: 'Abuse reported and users notified',
        detail:
          'Zeabur received its first report of API-key abuse at 02:34 UTC and sent customer notices later that day; it subsequently corrected the initially incomplete impact assessment.',
      },
      {
        date: 'September 4-5, 2026',
        title: 'Confirmed paths contained',
        detail:
          'Zeabur reported that the confirmed incident paths had been closed, internal credentials rotated, and monitoring strengthened.',
      },
      {
        date: 'September 7, 2026',
        title: 'Public incident report published',
        detail:
          'Zeabur published its investigation, confirmed scope, root causes, and remediation measures.',
      },
    ],
    methodology: [
      'Zeabur attributes initial code execution to CVE-2026-7644 in the user-deployed NextChat v2.16.1 service; the issue concerns insufficient authorization checks in its MCP functionality.',
      'From the compromised service, the attacker reached the shared-cluster internal network and a routing cache that also held legacy API keys.',
      'The attacker used a team administrator’s legacy key, read internal service environment variables containing cloud credentials, and reached the Tokyo shared cluster and production database through an existing maintenance path.',
      'This was a multi-boundary escalation path described by Zeabur, not a claim that the initial RCE was a vulnerability in Zeabur itself.',
    ],
    affectedAssets: [
      'A user-deployed NextChat v2.16.1 service running in Zeabur’s Tokyo shared cluster.',
      'The shared-cluster network, routing cache, legacy API keys, and internal management service settings.',
      'AWS resources associated with the exposed credentials and the Tokyo shared cluster.',
      'Zeabur confirmed access to project environment-variable values and reads of part of its production database; no total count of affected users was published.',
    ],
    rootCause:
      'Zeabur identified weak isolation between shared-cluster workloads and internal services, legacy API keys without scopes or expiry, overly privileged cloud credentials, and a maintenance job with production network access and a database credential broader than its task required.',
    businessImpact: [
      'Project environment-variable names and values were read; these could contain third-party API keys, cloud credentials, database passwords, signing keys, and other settings.',
      'Zeabur confirmed account and AI Hub information queries and reads of part of the production database.',
      'Zeabur reported no AI Hub usage or charges from attacker-created keys. The report does not quantify total affected projects or financial losses.',
    ],
    recommendations: [
      'Keep customer workloads isolated from control-plane and other tenant networks; retire legacy shared infrastructure only after workloads have migrated.',
      'Use short-lived, narrowly scoped credentials and keep secrets out of source code, shared caches, and broadly readable environment settings.',
      'Apply least privilege to cloud identities, maintenance jobs, and database accounts; remove unnecessary cross-environment network paths.',
      'Correlate cluster, cloud, cache, database, and API audit events, with alerts for privileged changes and unusual reads.',
      'Rotate any still-valid secrets exposed through environment variables and review their access records.',
    ],
    references: [
      {
        title: 'Zeabur August 2026 security incident',
        publisher: 'Zeabur',
        url: 'https://zeabur.com/blogs/august-2026-security-incident',
      },
      {
        title: 'Zeabur incident status and updates',
        publisher: 'Zeabur Status',
        url: 'https://status.zeabur.com/incident/1037896',
      },
      {
        title: 'CVE-2026-7644',
        publisher: 'NIST National Vulnerability Database',
        url: 'https://nvd.nist.gov/vuln/detail/CVE-2026-7644',
      },
    ],
  },
  {
    id: 'okta-2023',
    name: 'Okta - Support-system breach and session security',
    category: 'Identity security',
    eventType: 'Confirmed incident',
    date: 'September-November 2023',
    status: 'Investigation closed',
    summary:
      'An attacker accessed files in Okta’s customer-support system using a compromised service-account credential. Some customer-uploaded HAR files contained session tokens; Okta reported that five customers’ legitimate Okta sessions were hijacked.',
    timeline: [
      {
        date: 'September 28-October 17, 2023',
        title: 'Unauthorized support-system access',
        detail:
          'Okta’s final investigation places unauthorized access to customer-support files within this period.',
      },
      {
        date: 'September 29-October 13, 2023',
        title: 'Customer reports and investigation',
        detail:
          'Customers reported suspicious activity. On October 13, BeyondTrust supplied an indicator that helped Okta identify additional file-access events.',
      },
      {
        date: 'October 16-20, 2023',
        title: 'Service account disabled and advisory published',
        detail:
          'Okta identified the compromised service account, disabled it on October 17, revoked exposed session tokens, and published its initial customer advisory on October 20.',
      },
      {
        date: 'November 3, 2023',
        title: 'Root cause and remediation disclosed',
        detail:
          'Okta published its final root-cause account and described remediation for the support system, employee browser profile use, monitoring, and administrator session protection.',
      },
    ],
    methodology: [
      'A threat actor used a stolen credential for a service account in Okta’s customer-support case-management system.',
      'The account could view and update support cases; the attacker accessed files through a separate Files view whose log events were initially not included in the investigation.',
      'Some customer-uploaded HAR files contained cookies or session tokens that could be used for session hijacking.',
      'Okta said its production identity service was not impacted by this support-system incident.',
    ],
    affectedAssets: [
      'Okta’s customer-support case-management system and files attached to support cases.',
      'Support files associated with 134 Okta customers (less than 1% of customers, according to Okta).',
      'Session tokens in some HAR files; Okta reported hijacking of five customers’ legitimate sessions.',
      'Okta’s production service and Auth0/CIC support case-management system were reported as not impacted.',
    ],
    rootCause:
      'Okta said a service-account credential was stored in the support system itself. An employee had saved that credential in a personal Google account signed into Chrome on an Okta-managed laptop; compromise of the personal account or device was identified as the most likely exposure path. Okta also identified a gap in how support-file downloads were logged and monitored.',
    businessImpact: [
      'Files associated with 134 customers were accessed; some included HAR files with session tokens.',
      'Okta reported that five customers’ legitimate sessions were hijacked.',
      'The production Okta service was not impacted. The incident report does not quantify financial loss.',
    ],
    recommendations: [
      'Do not store support-system service credentials in employee browser profiles; use managed, scoped credentials and controlled secret storage.',
      'Sanitize HAR files and remove cookies, tokens, and other credentials before sharing them with support.',
      'Monitor all file-access and download event types in support platforms, not only case-view events.',
      'Revoke exposed sessions quickly and use session protections such as network binding or re-authentication for high-risk changes.',
      'Require least privilege and periodic rotation for service accounts used by support tooling.',
    ],
    references: [
      {
        title: 'Unauthorized Access to Okta’s Support Case Management System: Root Cause and Remediation',
        publisher: 'Okta Security',
        url: 'https://sec.okta.com/articles/2023/11/unauthorized-access-oktas-support-case-management-system-root-cause',
      },
      {
        title: 'Tracking Unauthorized Access to Okta’s Support System',
        publisher: 'Okta Security',
        url: 'https://sec.okta.com/articles/2023/10/tracking-unauthorized-access-oktas-support-system',
      },
      {
        title: 'Okta October 2023 Security Incident Investigation Closure',
        publisher: 'Okta Security',
        url: 'https://sec.okta.com/harfiles',
      },
    ],
  },
  {
    id: 'brevo-2026',
    name: 'Brevo - Third-party JavaScript and ClickFix compromise',
    category: 'Supply-chain security',
    eventType: 'Confirmed incident',
    date: 'September 14, 2026',
    status: 'Resolved; hardening ongoing',
    summary:
      'An attacker used a compromised Cloudflare API key to deploy a Worker that modified content delivered at Brevo’s CDN edge. The injected script affected Brevo pages and embedded JavaScript used on customer sites, showing selected visitors a fake verification page associated with ClickFix.',
    timeline: [
      {
        date: 'September 14, 2026 - 14:23 UTC',
        title: 'Attacker hostname created',
        detail: 'Brevo’s postmortem says the first hostname used to serve the script was created on a Brevo-owned domain.',
      },
      {
        date: 'September 14, 2026 - 14:28 UTC',
        title: 'Worker deployed and tested',
        detail: 'The attacker deployed a Cloudflare Worker and tested it on lower-traffic Brevo domains.',
      },
      {
        date: 'September 14, 2026 - 15:01 UTC',
        title: 'Impact begins on Brevo web pages',
        detail: 'The Worker was routed to all of brevo.com; Brevo identifies this as the start of the main impact window.',
      },
      {
        date: 'September 14, 2026 - 16:07 UTC',
        title: 'Embedded scripts and sibforms.com affected',
        detail: 'The Worker was updated to append a loader to three embedded JavaScript files and was routed to sibforms.com.',
      },
      {
        date: 'September 14, 2026 - 19:33-20:30 UTC',
        title: 'Response, containment, and verification',
        detail: 'Brevo opened its security incident, removed the Worker and routes, revoked the compromised key and related credentials, and confirmed affected content was clean.',
      },
    ],
    methodology: [
      'The attacker used a compromised, long-lived Cloudflare API key to create a Worker, routes, and DNS records on Brevo’s zones.',
      'The Worker altered responses at the CDN edge and injected a loader into three customer-embedded JavaScript files; Brevo says its origin files were not modified.',
      'Selected visitors saw a fake Cloudflare verification prompt that asked them to run a command copied to the clipboard. The postmortem describes this as ClickFix.',
      'Brevo reported a separate attempted WordPress plugin installation for visitors logged in as site administrators on sites embedding a Brevo widget.',
    ],
    affectedAssets: [
      'Brevo and related public web surfaces, including brevo.com, sendinblue.com, and sibforms.com.',
      'Brevo Forms, Conversations widget, and SDK loader JavaScript embedded on customer websites.',
      'Brevo’s postmortem says app.brevo.com, its API, email sending, and customer account data held by Brevo were not affected.',
      'The report does not give a verified count of visitors, customer sites, or successful malware infections.',
    ],
    rootCause:
      'Brevo said a long-lived Cloudflare API key with full account permissions was stored in application source code and obtained by the attacker. The key could create Workers, routes, and DNS records without triggering an alert; edge response rewriting also bypassed origin-file integrity checks.',
    businessImpact: [
      'The main impact window was 15:01-20:30 UTC on September 14, 2026 (5 hours 29 minutes). Embedded scripts and sibforms.com were affected from 16:07 UTC.',
      'Visitors could be shown a social-engineering prompt that attempted to run clipboard-provided malware; the postmortem does not quantify successful infections.',
      'On WordPress sites embedding a Brevo widget, the script attempted plugin installation when a visitor was logged in as an administrator; no total count was disclosed.',
      'Brevo reported no modification of its origin application or files and said the Brevo API, email sending, and account data were unaffected.',
    ],
    recommendations: [
      'Keep CDN credentials out of source code; use short-lived, narrowly scoped tokens stored in a managed secret vault.',
      'Alert on CDN Worker, route, DNS, and account-access changes, and send audit logs to independently monitored storage.',
      'Monitor the content delivered to browsers at the edge, including third-party scripts and customer-embedded assets; use integrity controls where feasible.',
      'For affected visitors or site administrators, follow the vendor’s incident guidance to assess endpoint and WordPress plugin integrity.',
    ],
    references: [
      {
        title: 'Post-mortem: malicious “ClickFix” script served via Brevo’s Cloudflare account',
        publisher: 'Brevo Status',
        url: 'https://status.brevo.com/incidents/01M2QBC4EZ24ZACW6SWQYVW8N3/write-up',
      },
      {
        title: 'Security Incident - ClickFix',
        publisher: 'Brevo Status',
        url: 'https://status.brevo.com/incidents/01M2QBC4EZ24ZACW6SWQYVW8N3',
      },
    ],
  },
  {
    id: 'idcf-2026',
    name: 'IDC Frontier - IDCF Cloud ransomware incident',
    category: 'Cloud & platform security',
    eventType: 'Confirmed incident',
    date: 'October 7-27, 2026',
    status: 'Vendor investigation completed',
    summary:
      'IDC Frontier reported that attackers exploited a vulnerability in the open-source software used by the IDCF Cloud Portal authentication system, then used ransomware to stop and encrypt some customer virtual servers in part of East Japan Region 1.',
    timeline: [
      {
        date: 'October 7, 2026 - about 03:40 JST',
        title: 'Service disruption begins',
        detail: 'IDC Frontier detected that some customer virtual servers in part of East Japan Region 1 had stopped and could not be restarted.',
      },
      {
        date: 'October 7, 2026 - 06:20-11:42 JST',
        title: 'Investigation and containment',
        detail: 'The company began investigating a possible cyberattack, stopped the affected portal, disconnected storage in four zones, and identified ransomware as the cause.',
      },
      {
        date: 'October 14, 2026',
        title: 'Initial scope update',
        detail: 'IDC Frontier said it had found no evidence that customer virtual-server data had been taken outside the environment and reported portal-registration information queries affecting 48 companies.',
      },
      {
        date: 'October 27, 2026',
        title: 'Final investigation results published',
        detail: 'IDC Frontier reported up to 71 companies’ portal-registration information queried, completed its investigation, and described remediation and recovery support.',
      },
    ],
    methodology: [
      'IDC Frontier says the attacker exploited a vulnerability in open-source software used by the IDCF Cloud Portal authentication system.',
      'After entering the authentication system, the attacker used the management console to obtain unauthorized virtualization-platform administrator privileges.',
      'The attacker stopped and encrypted some customer virtual servers with ransomware.',
      'The vendor has not publicly identified the vulnerable software, vulnerability identifier, or a more detailed initial-access method.',
    ],
    affectedAssets: [
      'IDCF Cloud Portal authentication and management systems.',
      'Some virtual servers and storage in the tesla, henry, pascal, and joule zones of East Japan Region 1.',
      '495 company and local-government customers used virtual servers in the affected zones.',
      'Portal registration information for up to 71 companies was queried; up to 31 records included names or email addresses that may include a person’s name. Up to four customer login passwords were changed.',
    ],
    rootCause:
      'IDC Frontier attributed the initial unauthorized access to exploitation of an undisclosed vulnerability in open-source software used by the portal authentication system. The vendor has not named the component or CVE.',
    businessImpact: [
      'Some customer virtual servers were stopped and encrypted, disrupting customer services; the affected zone’s systems were not recoverable in the original environment according to the final report.',
      '495 companies and local governments were in the affected zones.',
      'IDC Frontier said its investigation found no evidence that data inside customer virtual servers was exfiltrated and no confirmed secondary misuse related to the incident.',
      'Portal registration information was queried for up to 71 companies; up to four passwords were changed and reset. The report does not quantify financial losses.',
    ],
    recommendations: [
      'Maintain an inventory of portal authentication components and continuously assess and patch their open-source dependencies.',
      'Separate portal identity, management interfaces, storage, and virtualization control planes; restrict administrative paths and access.',
      'Require phishing-resistant MFA and limit management access to explicitly approved networks and identities.',
      'Keep protected, isolated backups and routinely test restoration of customer workloads.',
      'Monitor authentication, management-console, storage, and hypervisor events together so suspicious privilege changes trigger rapid containment.',
    ],
    references: [
      {
        title: 'Investigation results and next steps regarding unauthorized access (English PDF)',
        publisher: 'IDC Frontier',
        url: 'https://www.idcf.jp/pdf/topics/20261027/20261027_IDCF_UA_Update7_EN.pdf',
      },
      {
        title: 'Final investigation report (Japanese)',
        publisher: 'IDC Frontier',
        url: 'https://www.idcf.jp/news/topics/20261027001/',
      },
      {
        title: 'Initial unauthorized-access notice (Japanese)',
        publisher: 'IDC Frontier',
        url: 'https://www.idcf.jp/news/topics/20261007001/',
      },
    ],
  },
]

export const capabilities = [
  { name: 'SAST', description: 'Active static analysis in the GitHub Actions security workflow', tool: 'Semgrep · Bandit', icon: '⌘' },
  { name: 'DAST', description: 'Dynamic application testing is not currently active', tool: 'Future integration · OWASP ZAP', icon: '◉' },
  { name: 'WAF', description: 'Web application firewall testing is not currently active', tool: 'Future integration · WAF lab', icon: '⬡' },
  { name: 'API Security', description: 'Dedicated API testing is not currently connected to CI', tool: 'Future integration · Burp Suite', icon: '⇄' },
]
