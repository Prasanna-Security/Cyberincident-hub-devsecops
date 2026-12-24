export const remediationReports = [
  {
    incidentId: 'metabase-h2-rce',
    label: 'Metabase',
    category: 'Remote Code Execution (RCE)',
    title: 'Metabase – H2 Database Connection String Injection and Remote Code Execution',
    weakness:
      'Metabase documented that user-supplied H2 database connection strings could include executable code. Its connection-validation API could be called without validation, creating a path to unauthenticated server-side code execution.',
    confirmedActions: [
      'Metabase published patched releases for the July 20, 2023 advisory, including open-source 0.46.6.1 and Enterprise 1.46.6.1, with fixes for affected older release branches.',
      'For Metabase Cloud, the July 20 advisory says the vulnerable issue was fixed and patched and that customer-instance network access was audited.',
      'After the July 28 follow-up found additional vulnerabilities related to H2 connection-string handling, Metabase published more patches and removed support for adding new H2 database connections.',
    ],
    ongoingOrgWork: [
      'The July 28 advisory encouraged users with existing production H2 connections to migrate to another database. It does not claim that every self-hosted customer completed a migration.',
    ],
    immediateContainment: [
      'Identify exposed, self-hosted instances and move each to the applicable fixed release; keep an unpatched instance off untrusted networks until it can be upgraded.',
      'Preserve relevant application, host, and network logs and investigate possible server-side activity before treating an upgrade alone as incident clearance.',
      'For cloud-managed instances, follow the vendor advisory and contact Metabase if evidence suggests instance-specific activity.',
    ],
    permanentRemediation: [
      'Stay on a vendor-supported release and remove or disable H2 connection functionality where the deployed version supports it.',
      'Constrain database connection input to supported drivers and validated options; do not rely on string filtering as the sole defense against executable connection-string features.',
      'Run the application with least privilege and separate its service identity from database and host administration.',
      'Maintain an upgrade and emergency patch process that covers all deployed editions and older supported branches.',
    ],
    preventiveControls: [
      'Maintain an inventory of Metabase versions, exposure, edition, and configured database drivers; alert on versions outside the approved patch baseline.',
      'Add security regression coverage for connection validation and supported database configuration changes.',
      'Review logs for unexpected connection validation, new database connections, process launches, and outbound connections after an exposure.',
    ],
    controls: {
      applicationSecurity: [
        'Validate connection settings against an explicit schema for each supported database driver and reject unsupported drivers and options.',
        'Keep the application and embedded database libraries patched; test both normal connection setup and rejection paths.',
      ],
      networkSecurity: [
        'Place the administrative interface behind authenticated access and restrict inbound reachability to approved operator networks.',
        'Limit server egress and database reachability to required destinations; separate the application host from unrelated systems.',
      ],
      waf: [
        'A WAF or reverse-proxy rule may provide a supplemental temporary filter for identified suspicious connection-validation requests while patching; do not assume it will block every variant.',
        'Do not treat WAF filtering as the fix: it does not remove unsafe connection-string behavior or replace the vendor patch, input validation, and least-privilege controls.',
      ],
    },
    attackVsDefence: {
      vulnerability: 'The connection-validation path did not safely constrain user-supplied H2 connection strings that could include executable code.',
      attackBehavior: 'An unauthenticated request could reach the affected validation path and cause code execution with the privileges of the Metabase server process.',
      securityControl: 'Install the applicable vendor fix, remove new H2 connection support as directed, allow only supported drivers and validated options, and minimize service privileges.',
      expectedOutcome: 'The vulnerable connection path is patched or unavailable, and only approved database configurations are accepted; least privilege limits potential process impact.',
    },
    labEvidence: {
      performed: [],
      pending: [
        'Record the deployed Metabase edition and version, then verify it is at or above the applicable vendor-fixed release.',
        'In an isolated authorized test environment, verify supported connection settings still work and unsupported or invalid settings are rejected safely.',
        'Review application and host logs for unexpected validation requests, process activity, and outbound connections; save the evidence and review period.',
      ],
    },
    sourceUrls: [
      'https://www.metabase.com/blog/vulnerability-advisory',
      'https://www.metabase.com/blog/vulnerability-advisory-h2',
      'https://github.com/metabase/metabase/releases/tag/v0.46.6.1',
    ],
  },
  {
    incidentId: 'zeabur-2026',
    label: 'Zeabur',
    category: 'Cloud & platform security',
    title: 'Zeabur - Remote code execution and cross-boundary access',
    weakness:
      'The initial RCE was in a user-deployed NextChat service, not in Zeabur itself. Zeabur reported that weak tenant-network isolation, legacy unscoped keys, over-privileged cloud credentials, and a maintenance job with production network and database access widened the incident.',
    confirmedActions: [
      'Zeabur disabled or rotated internal administrative keys and passwords, disabled Legacy API Key authentication, revoked attacker-created AI Hub keys, and strengthened API authorization and access records.',
      'It disconnected the shared cluster path to the production database, revoked the related database service account, and removed unusual cluster permissions.',
      'It disabled legacy internal services involved, separated routing information from user credentials, removed credentials from the legacy cache, and replaced shared-cluster hosts.',
      'It added alerts for privileged changes, unusual cloud use, and suspicious database queries, improved log retention and monitoring, and completed security self-checks of involved employee devices and development environments.',
    ],
    ongoingOrgWork: [
      'Zeabur described continued cross-system log comparison and continued replacement of affected third-party credentials as ongoing after the report.',
      'The report describes continued work on isolation and monitoring for retiring systems and further authentication, authorization, auditing, and incident-detection improvements.',
    ],
    immediateContainment: [
      'Isolate the affected workload and its namespace from control-plane, tenant, cache, cloud, and production networks while preserving logs and forensic snapshots.',
      'Disable exposed tokens and service identities; rotate affected cloud, database, cache, and application credentials, then review their use before restoring access.',
      'Block unnecessary cross-environment paths and suspend maintenance jobs that combine broad database rights with production connectivity.',
    ],
    permanentRemediation: [
      'Patch or retire vulnerable user-deployed services, enforce authorization at the service boundary, and prevent workloads from reaching internal platform endpoints by default.',
      'Use short-lived, scoped, auditable access tokens; remove legacy keys and credentials from shared caches and environment values.',
      'Separate tenant workloads, routing, control plane, cloud identities, and production data; grant each job only the network routes and database operations it needs.',
      'Centralize cross-layer audit events and alert on credential reads, privileged changes, unusual database queries, and unexpected service-to-service traffic.',
    ],
    preventiveControls: [
      'Apply tenant isolation as a default-deny design and review every exception that connects workload networks to management or production systems.',
      'Use cloud identity policies that deny root or broad administrative credentials to application workloads and scheduled jobs.',
      'Keep secrets short-lived and scoped, rotate credentials after exposure, and retain access records long enough to investigate delayed indicators.',
    ],
    controls: {
      applicationSecurity: [
        'Patch the vulnerable application and require authorization checks on every MCP/API operation; verify tenant and resource ownership server-side.',
        'Use workload identities and per-service credentials with explicit scopes, expiry, and auditable usage.',
      ],
      networkSecurity: [
        'Enforce network policies between tenant workloads, routing/cache services, control plane, cloud management, and production databases.',
        'Remove unnecessary private routes and egress; isolate maintenance jobs and limit each job to its documented destination and database permissions.',
      ],
      waf: [
        'Where the service is HTTP-facing, apply a WAF or API gateway policy as a supplementary filter and rate/behavior control for exposed endpoints.',
        'A WAF cannot enforce workload-to-control-plane segmentation or correct broken authorization; keep those protections in service policy and network controls.',
      ],
    },
    attackVsDefence: {
      vulnerability: 'A vulnerable public workload could execute code, and platform boundaries, credential scope, and a maintenance path did not sufficiently constrain what it could reach.',
      attackBehavior: 'The intruder moved from the user workload through internal networking and credentials into cloud and production access paths.',
      securityControl: 'Patch the workload; default-deny tenant and control-plane connectivity; use scoped, expiring identities; remove overbroad maintenance access; correlate audit events.',
      expectedOutcome: 'Compromise of one workload remains contained to that workload and cannot obtain platform credentials or reach unrelated tenant and production data.',
    },
    labEvidence: {
      performed: [],
      pending: [
        'In an isolated staging cluster, verify a compromised test workload cannot reach another tenant, routing/cache services, control-plane endpoints, or production networks.',
        'Verify legacy credentials are rejected and scoped tokens expire, enforce intended permissions, and produce useful access records.',
        'Confirm maintenance jobs can reach only required destinations and database operations; validate alerts for unusual privileged and cross-boundary activity.',
      ],
    },
    sourceUrls: [
      'https://zeabur.com/blogs/august-2026-security-incident',
      'https://status.zeabur.com/incident/1037896',
      'https://nvd.nist.gov/vuln/detail/CVE-2026-7644',
    ],
  },
  {
    incidentId: 'okta-2023',
    label: 'Okta',
    category: 'Identity security',
    title: 'Okta - Authentication and support-session security',
    weakness:
      'A compromised support-system service-account credential allowed access to customer support files. Some HAR files contained session tokens, and support-file downloads through a separate Files view generated log events that were not initially included in the investigation.',
    confirmedActions: [
      'Okta disabled the compromised service account, terminated its associated sessions, and revoked session tokens found in accessed HAR files; it later revoked tokens in newly identified files as the investigation expanded.',
      'Okta implemented a Chrome Enterprise configuration preventing personal Google profile sign-in on managed Chrome laptops.',
      'Okta deployed additional monitoring and detection rules for the customer-support system.',
      'Okta released network-location-based binding for administrator session tokens, requiring re-authentication when a network change is detected; the report described it as an early-access feature customers could enable.',
    ],
    ongoingOrgWork: [
      'The report documented customer notifications and continued customer assistance during the investigation. Do not interpret that as evidence that every customer had sanitized old HAR files or enabled the optional session-binding feature.',
    ],
    immediateContainment: [
      'Disable compromised support identities, terminate their sessions, revoke affected identity-provider sessions and tokens, and block access paths until scope is understood.',
      'Preserve and query every support-system file access and download event, including alternate views and event identifiers, before closing the investigation.',
      'Notify affected customers using verified scope and advise them to review suspicious sessions and rotate credentials where exposure is indicated.',
    ],
    permanentRemediation: [
      'Keep support credentials out of support platforms and personal browser profiles; use centrally managed, scoped credentials with controlled access and rotation.',
      'Sanitize HAR files and other support attachments to remove cookies, bearer tokens, and secrets before upload or sharing.',
      'Monitor all support-case and file operations, correlate identity, device, and network indicators, and retain complete logs.',
      'Use short-lived sessions, re-authentication for high-risk actions, and network/device-aware protections for administrator sessions.',
    ],
    preventiveControls: [
      'Apply least privilege and separate service identities for support workflows; prohibit credential reuse and personal profile sync on managed devices.',
      'Set a secure support-data handling policy, automated secret redaction, and a short retention period for sensitive attachments.',
      'Exercise token revocation and customer-notification procedures so exposed sessions can be invalidated promptly.',
    ],
    controls: {
      applicationSecurity: [
        'Require strong authentication and case/file-level authorization for support tooling; log reads, downloads, exports, and administrative changes consistently.',
        'Redact session cookies and secrets from diagnostic bundles before storage, and test that redaction covers every file-upload path.',
      ],
      networkSecurity: [
        'Restrict support administration to managed devices and approved access paths; correlate session use with device and network changes.',
        'Segment support tooling from production identity systems and apply monitored, time-limited administrative access.',
      ],
      waf: [
        'A WAF is not a primary defense against stolen credentials or replayed session tokens. Protect public support endpoints with standard application-layer filtering and rate limits only as a supplement.',
        'Prioritize identity controls, session revocation, complete file-access audit logs, and support-system authorization over WAF signatures.',
      ],
    },
    attackVsDefence: {
      vulnerability: 'A stored support-service credential and incomplete coverage of file-download events weakened account and evidence controls; HAR files could contain reusable session tokens.',
      attackBehavior: 'The actor used the support identity to access customer files and used exposed tokens to hijack some customer sessions.',
      securityControl: 'Remove unmanaged credential storage, disable compromised identities, revoke sessions, sanitize support files, and log every file-access route.',
      expectedOutcome: 'Support credentials and attachments do not expose reusable customer sessions, and anomalous case or file access is quickly attributable and containable.',
    },
    labEvidence: {
      performed: [],
      pending: [
        'Verify disabled support credentials and revoked test sessions can no longer authenticate; record invalidation timestamps and audit events.',
        'Test that support-file downloads from every UI/API route generate complete actor, object, time, and source records.',
        'Validate HAR redaction on representative synthetic files and verify administrator re-authentication behavior when network context changes.',
      ],
    },
    sourceUrls: [
      'https://sec.okta.com/articles/2023/11/unauthorized-access-oktas-support-case-management-system-root-cause',
      'https://sec.okta.com/articles/2023/10/tracking-unauthorized-access-oktas-support-system',
      'https://sec.okta.com/harfiles',
    ],
  },
  {
    incidentId: 'brevo-2026',
    label: 'Brevo',
    category: 'Supply-chain security',
    title: 'Brevo - Supply-chain and third-party JavaScript security',
    weakness:
      'Brevo reported that a long-lived Cloudflare API key with full account permissions was stored in application source code. It could create Workers, routes, and DNS records without an alert; edge response rewriting bypassed origin-file integrity checks.',
    confirmedActions: [
      'Brevo removed the malicious Worker, its routes, and attacker-created hostnames; revoked the compromised key and credentials created with it; reviewed account credentials and members; and purged edge caches.',
      'Brevo reported that independent verification found affected pages and scripts clean after containment.',
      'Brevo removed the hardcoded credential from source code and replaced it with narrowly scoped, short-lived tokens.',
    ],
    ongoingOrgWork: [
      'Brevo listed a centralized Vault-based key store with automatic rotation, alerts for Worker/route/DNS/account changes, Cloudflare audit-log monitoring, integrity protection for versioned assets, external scanning, and a review of third-party edge configurations as changes it was undertaking.',
      'The postmortem labels the incident resolved with hardening ongoing; it does not claim every listed improvement was complete at publication.',
    ],
    immediateContainment: [
      'Disable the exposed CDN credential, remove unauthorized edge Workers/routes/hostnames, revoke credentials created through it, and purge caches.',
      'Compare origin and edge-delivered content across affected pages and embedded scripts; preserve CDN audit logs and access evidence.',
      'If a visitor executed the social-engineering command or an administrator used an affected embedded site, follow the vendor incident guidance for endpoint and WordPress integrity review.',
    ],
    permanentRemediation: [
      'Keep CDN credentials out of source code and configuration; use a secrets manager, short-lived scoped tokens, and automated rotation.',
      'Alert on account access, Worker, route, DNS, and token changes; send immutable provider audit logs to independently monitored storage.',
      'Protect versioned customer-embedded scripts with integrity controls where feasible, and continuously compare public edge content with approved releases.',
      'Review third-party edge configuration and separate credentials and permissions by zone and operational purpose.',
    ],
    preventiveControls: [
      'Use a reviewed release process for third-party JavaScript and CDN configuration, with ownership, approval, and rollback records.',
      'Apply Content Security Policy and restrictive script sources where compatible, while recognizing that a compromised edge may alter response headers.',
      'Maintain a response playbook for visitors, customer sites, and privileged web sessions affected by injected social-engineering content.',
    ],
    controls: {
      applicationSecurity: [
        'Inventory embedded scripts and vendors; pin and integrity-check versioned assets where technically supported, and alert on unexpected script or header changes.',
        'Use restrictive Content Security Policy and avoid granting embedded scripts unnecessary access to privileged site actions.',
      ],
      networkSecurity: [
        'Restrict CDN/API credentials by account, zone, permission, and source where supported; monitor administrative access and DNS/edge configuration changes.',
        'Separate origin and CDN administration, and retain independent logs that can detect changes even when origin files remain untouched.',
      ],
      waf: [
        'Use WAF/CDN protections to monitor and filter abusive web traffic and to support temporary containment, but do not assume a WAF detects malicious code injected into otherwise valid responses.',
        'Validate content and configuration at the edge, including delivered scripts and security headers; treat credential protection and audit alerts as primary controls.',
      ],
    },
    attackVsDefence: {
      vulnerability: 'A full-permission, long-lived CDN key was exposed in source code and edge configuration changes were not alerted on.',
      attackBehavior: 'The actor used the key to change edge routing and inject a script into public pages and customer-embedded JavaScript without modifying origin files.',
      securityControl: 'Use scoped, short-lived managed credentials; alert on edge changes; verify public delivered content and integrity independently of origin state.',
      expectedOutcome: 'Unauthorized CDN configuration changes are prevented or rapidly detected, and customers can verify that the content browsers receive matches approved assets.',
    },
    labEvidence: {
      performed: [],
      pending: [
        'Review repository and build outputs for secrets using an approved secret scanner; confirm the check is limited to authorized project files.',
        'In a test CDN zone, verify token permissions, expiry, rotation, and alerting for Worker, route, DNS, and account-access changes.',
        'Compare approved origin assets with edge-delivered pages and scripts; verify CSP/integrity behavior and record any deliberate exceptions.',
      ],
    },
    sourceUrls: [
      'https://status.brevo.com/incidents/01M2QBC4EZ24ZACW6SWQYVW8N3/write-up',
      'https://status.brevo.com/incidents/01M2QBC4EZ24ZACW6SWQYVW8N3',
    ],
  },
  {
    incidentId: 'idcf-2026',
    label: 'IDC Frontier',
    category: 'Cloud & platform security',
    title: 'IDC Frontier - Ransomware and cloud control-plane security',
    weakness:
      'IDC Frontier attributed initial access to exploitation of an undisclosed vulnerability in open-source software used by the IDCF Cloud Portal authentication system. The actor then obtained virtualization-platform administrator privileges through the management console. The vendor has not named the component or CVE.',
    confirmedActions: [
      'IDC Frontier stopped the affected East Japan Region 1 portal and disconnected storage in four affected zones; it later stopped other regional portals and blocked external network connections to the portal during its safety investigation.',
      'It reset up to four customer login passwords that had been changed without authorization and notified affected customers.',
      'It coordinated alternative-environment migration and backup extraction support; the final report says 206 customers had recoverable backup data.',
      'IDC Frontier established an independent security organization and reported that its investigation was complete.',
    ],
    ongoingOrgWork: [
      'IDC Frontier said it was rebuilding the portal in a new environment, changing credentials on its servers, replacing the authentication system with an external IdP, restricting portal access to customer IP addresses, and requiring MFA before safe reopening.',
      'It also described expanding continuous vulnerability/attack diagnostics to open-source software, centralizing software inventory as an SBOM, and automating vulnerability matching. The report presents these as measures to implement, not all as completed.',
    ],
    immediateContainment: [
      'Disable affected portal access and isolate impacted control-plane and storage paths while collecting authentication, management-console, hypervisor, and network evidence.',
      'Assess adjacent regions and shared control planes before reopening; reset impacted credentials and notify affected customers using verified scope.',
      'Prioritize recovery from verified backups into clean, isolated environments and validate restored workloads before reconnecting them.',
    ],
    permanentRemediation: [
      'Identify the affected authentication component, patch or replace it, and continuously inventory open-source dependencies with version and vulnerability tracking.',
      'Rebuild management and authentication services in a clean environment; use a dedicated IdP, MFA, customer IP restrictions, and strong administrative access policies.',
      'Separate portal identity, virtualization management, storage, and customer workloads; require explicit, auditable authorization for administrative actions.',
      'Maintain isolated, immutable backups and test recovery of both data and service configuration; retain independent evidence of restore validation.',
    ],
    preventiveControls: [
      'Adopt a vulnerability management SLA for internet-facing authentication dependencies and verify remediation through independent scanning.',
      'Require phishing-resistant MFA for privileged access and use source-network restrictions as an additional boundary, not the sole identity control.',
      'Monitor portal logins, privilege changes, hypervisor operations, storage actions, and backup access in one incident timeline.',
    ],
    controls: {
      applicationSecurity: [
        'Build and maintain a complete SBOM for the portal; test dependency updates and replace unsupported authentication components promptly.',
        'Enforce server-side authorization for every management-console operation and require step-up authentication for destructive or privileged actions.',
      ],
      networkSecurity: [
        'Place identity, customer portal, virtualization control plane, storage, and tenant workloads in separately controlled network zones.',
        'Default-deny management traffic, restrict portal ingress to approved customer networks where feasible, and alert on cross-zone access.',
      ],
      waf: [
        'Use a WAF or reverse-proxy policy for the exposed portal as an additional layer and temporary virtual patch only when the vendor has a validated rule.',
        'A WAF cannot replace patching the unknown vulnerable component, MFA, or control-plane isolation; verify the component fix and management-plane boundaries directly.',
      ],
    },
    attackVsDefence: {
      vulnerability: 'An undisclosed open-source authentication-system flaw enabled entry to a cloud management system with a path to virtualization administration.',
      attackBehavior: 'After entering the portal authentication system, the actor used the management console to obtain platform administrator access and encrypt some virtual servers.',
      securityControl: 'Patch or replace the authentication dependency, require MFA and restricted portal access, segment management planes, and keep independently restorable backups.',
      expectedOutcome: 'A portal compromise cannot directly become unrestricted hypervisor/storage control, and affected workloads can be restored in a verified clean environment.',
    },
    labEvidence: {
      performed: [],
      pending: [
        'Identify the portal authentication component and versions from an authorized inventory; check them against vendor advisories and verify fixed versions.',
        'Test that portal access requires MFA and approved network context, and that unauthorized identities cannot perform privileged management actions.',
        'Validate network separation between portal, hypervisor, storage, and tenant workloads; document denied-path evidence.',
        'Restore a representative workload from an isolated backup and record integrity, recovery time, and post-restore security checks.',
      ],
    },
    sourceUrls: [
      'https://www.idcf.jp/pdf/topics/20261027/20261027_IDCF_UA_Update7_EN.pdf',
      'https://www.idcf.jp/news/topics/20261027001/',
      'https://www.idcf.jp/news/topics/20261007001/',
    ],
  },
]
