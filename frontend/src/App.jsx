import { useEffect, useMemo, useRef, useState } from 'react'
import './App.css'
import { capabilities, incidents } from './data/incidents'
import { remediationReports } from './data/remediation'
import {
  dependencyScanners,
  futureSecurityIntegrations,
  sastScanners,
  securityWorkflow,
} from './data/securityTesting'

const navigationItems = ['Overview', 'Incidents', 'Security Testing', 'Remediation', 'About']

const iconShapes = {
  Overview: <><rect x="3" y="3" width="7" height="7" rx="1" /><rect x="14" y="3" width="7" height="7" rx="1" /><rect x="3" y="14" width="7" height="7" rx="1" /><rect x="14" y="14" width="7" height="7" rx="1" /></>,
  Incidents: <><path d="M12 3 21 12 12 21 3 12 12 3Z" /><circle cx="12" cy="12" r="2" /></>,
  'Security Testing': <><path d="M4 5h16M4 12h16M4 19h16" /><circle cx="8" cy="5" r="1.5" /><circle cx="16" cy="12" r="1.5" /><circle cx="10" cy="19" r="1.5" /></>,
  Remediation: <><path d="M4 12.5 9.5 18 20 6" /><path d="M12 3a9 9 0 1 0 9 9" /></>,
  About: <><circle cx="12" cy="12" r="9" /><path d="M12 11v5m0-8h.01" /></>,
  investigations: <><rect x="4" y="4" width="16" height="16" rx="3" /><path d="M8 9h8M8 13h8M8 17h4" /></>,
  categories: <><path d="M4 5h16M4 12h16M4 19h16" /><circle cx="8" cy="5" r="1.5" /><circle cx="16" cy="12" r="1.5" /><circle cx="10" cy="19" r="1.5" /></>,
  references: <><path d="M8 4h9l3 3v13H8z" /><path d="M17 4v4h4M11 12h6M11 16h6" /><path d="M4 7v14h12" /></>,
  timeline: <><circle cx="6" cy="6" r="2" /><circle cx="6" cy="12" r="2" /><circle cx="6" cy="18" r="2" /><path d="M12 6h8M12 12h8M12 18h8" /></>,
}

function LineIcon({ name, className = '' }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      {iconShapes[name]}
    </svg>
  )
}

function HeroNetwork() {
  return (
    <svg className="hero-network" viewBox="0 0 300 230" role="img" aria-label="Illustration of a protected network">
      <path className="network-line" d="M46 56 105 93M254 48l-54 44M47 176l59-38m143 38-54-38M46 56l-2 120m210-128v128M46 56h208M44 176h212" />
      <circle className="network-node" cx="46" cy="56" r="5" />
      <circle className="network-node" cx="254" cy="48" r="5" />
      <circle className="network-node" cx="44" cy="176" r="5" />
      <circle className="network-node" cx="256" cy="176" r="5" />
      <circle className="network-node" cx="150" cy="30" r="4" />
      <path className="hero-shield" d="M150 66 197 83v36c0 31-20 52-47 67-27-15-47-36-47-67V83l47-17Z" />
      <path className="hero-shield-check" d="m130 119 14 14 28-31" />
      <circle className="hero-orbit" cx="150" cy="114" r="70" />
    </svg>
  )
}

function AttackDiagram({ incidentId, incidentName }) {
  let diagram

  if (incidentId === 'metabase-h2-rce') {
    diagram = (
      <svg viewBox="0 0 300 130" aria-hidden="true">
        <rect className="diagram-node" x="22" y="38" width="88" height="56" rx="9" />
        <path className="diagram-node-detail" d="M37 54h24m-24 10h37m-37 10h30" />
        <text className="diagram-label" x="66" y="111" textAnchor="middle">H2 connection</text>
        <path className="diagram-flow" d="M116 66h70" />
        <circle className="diagram-traveler" cx="119" cy="66" r="3.5" />
        <rect className="diagram-node" x="198" y="38" width="68" height="22" rx="4" />
        <rect className="diagram-node" x="198" y="66" width="68" height="22" rx="4" />
        <path className="diagram-node-detail" d="M209 49h17m-17 28h17" />
        <circle className="diagram-node-detail" cx="253" cy="49" r="2" />
        <circle className="diagram-node-detail" cx="253" cy="77" r="2" />
        <text className="diagram-label" x="232" y="111" textAnchor="middle">Metabase server</text>
      </svg>
    )
  } else if (incidentId === 'zeabur-2026') {
    diagram = (
      <svg viewBox="0 0 300 130" aria-hidden="true">
        <path className="diagram-node" d="M31 75c0-10 8-18 18-18 4-15 19-24 34-19 10 3 16 11 18 20 12 0 21 8 21 18s-9 17-21 17H51c-12 0-20-7-20-18Z" />
        <text className="diagram-label" x="76" y="111" textAnchor="middle">Public service</text>
        <path className="diagram-flow" d="M128 69h51" />
        <circle className="diagram-traveler" cx="130" cy="69" r="3.5" />
        <rect className="diagram-node" x="190" y="38" width="67" height="22" rx="4" />
        <rect className="diagram-node" x="190" y="66" width="67" height="22" rx="4" />
        <path className="diagram-node-detail" d="M201 49h17m-17 28h17" />
        <circle className="diagram-node-detail" cx="244" cy="49" r="2" />
        <circle className="diagram-node-detail" cx="244" cy="77" r="2" />
        <text className="diagram-label" x="223" y="111" textAnchor="middle">Shared service</text>
      </svg>
    )
  } else if (incidentId === 'okta-2023') {
    diagram = (
      <svg viewBox="0 0 300 130" aria-hidden="true">
        <rect className="diagram-node" x="25" y="35" width="69" height="59" rx="8" />
        <circle className="diagram-node-detail" cx="59" cy="54" r="8" />
        <path className="diagram-node-detail" d="M43 79c3-10 29-10 32 0" />
        <text className="diagram-label" x="59" y="111" textAnchor="middle">Support user</text>
        <path className="diagram-flow" d="M101 65h56" />
        <circle className="diagram-traveler" cx="104" cy="65" r="3.5" />
        <rect className="diagram-node" x="165" y="41" width="70" height="47" rx="8" />
        <path className="diagram-node-detail" d="M178 56h44m-44 12h29" />
        <text className="diagram-label" x="200" y="106" textAnchor="middle">Support files</text>
        <path className="diagram-alert" d="m258 38 14 25h-28l14-25Z" />
        <path className="diagram-alert-detail" d="M258 47v7m0 4h.1" />
      </svg>
    )
  } else if (incidentId === 'brevo-2026') {
    diagram = (
      <svg viewBox="0 0 300 130" aria-hidden="true">
        <rect className="diagram-node" x="15" y="46" width="70" height="42" rx="8" />
        <text className="diagram-label" x="50" y="71" textAnchor="middle">Site</text>
        <path className="diagram-flow diagram-flow-compromised" d="M90 67h49" />
        <circle className="diagram-traveler diagram-traveler-alert" cx="93" cy="67" r="3.5" />
        <rect className="diagram-node diagram-node-compromised" x="145" y="38" width="67" height="58" rx="8" />
        <path className="diagram-node-detail" d="M159 54h39m-39 13h39m-39 13h25" />
        <path className="diagram-flow" d="M217 67h43" />
        <circle className="diagram-traveler" cx="220" cy="67" r="3.5" />
        <rect className="diagram-node" x="266" y="46" width="26" height="42" rx="7" />
        <text className="diagram-label" x="178" y="116" textAnchor="middle">CDN edge</text>
      </svg>
    )
  } else {
    diagram = (
      <svg viewBox="0 0 300 130" aria-hidden="true">
        <rect className="diagram-node" x="37" y="31" width="82" height="23" rx="5" />
        <rect className="diagram-node" x="37" y="60" width="82" height="23" rx="5" />
        <rect className="diagram-node" x="37" y="89" width="82" height="23" rx="5" />
        <path className="diagram-node-detail" d="M50 42h25m-25 29h25m-25 29h25" />
        <text className="diagram-label" x="78" y="125" textAnchor="middle">Cloud servers</text>
        <path className="diagram-flow diagram-flow-alert" d="M128 72h56" />
        <circle className="diagram-traveler diagram-traveler-alert" cx="131" cy="72" r="3.5" />
        <path className="diagram-alert" d="m221 39 34 18v27c0 19-12 32-34 45-22-13-34-26-34-45V57l34-18Z" />
        <path className="diagram-alert-detail" d="M221 58v18m0 9h.1" />
        <text className="diagram-label" x="221" y="120" textAnchor="middle">Security alert</text>
      </svg>
    )
  }

  return (
    <figure className={`attack-diagram attack-diagram-${incidentId}`} aria-label={`${incidentName}: educational attack-path illustration`}>
      {diagram}
      <figcaption>Illustrative attack path · not live monitoring</figcaption>
    </figure>
  )
}

function IncidentCard({ incident, onOpen }) {
  return (
    <article className="incident-card" data-incident={incident.id}>
      <AttackDiagram incidentId={incident.id} incidentName={incident.name} />
      <div className="incident-card-content">
        <div className="tag-row">
          <span className="tag blue">{incident.category}</span>
          <span className="tag neutral">{incident.eventType}</span>
        </div>
        <h3>{incident.name}</h3>
        <p>{incident.summary}</p>
        <div className="incident-footer">
          <span>{incident.date} · {incident.status}</span>
          <button className="text-button" onClick={() => onOpen(incident)}>
            Read investigation →
          </button>
        </div>
      </div>
    </article>
  )
}

function IncidentLibrary({
  incidents: visibleIncidents,
  searchTerm,
  onSearchChange,
  categoryFilter,
  onCategoryChange,
  categories,
  onOpen,
}) {
  return (
    <>
      <div className="library-toolbar">
        <label className="search-field">
          <span className="sr-only">Search investigations</span>
          <span aria-hidden="true" className="search-icon">⌕</span>
          <input
            type="search"
            value={searchTerm}
            onChange={event => onSearchChange(event.target.value)}
            placeholder="Search investigations, assets, methods..."
            aria-label="Search investigations"
          />
        </label>
        <label className="filter-field">
          <span>Category</span>
          <select
            id="incident-category-filter"
            value={categoryFilter}
            onChange={event => onCategoryChange(event.target.value)}
            aria-label="Filter by category"
          >
            <option value="All categories">All categories</option>
            {categories.map(category => <option key={category} value={category}>{category}</option>)}
          </select>
        </label>
      </div>
      <p className="results-count" aria-live="polite">
        Showing {visibleIncidents.length} of {incidents.length} investigations
      </p>
      {visibleIncidents.length > 0 ? (
        <div className="incident-grid">
          {visibleIncidents.map(incident => (
            <IncidentCard key={incident.id} incident={incident} onOpen={onOpen} />
          ))}
        </div>
      ) : (
        <div className="empty-state">
          <strong>No matching investigations</strong>
          <p>Try a different search term or category.</p>
        </div>
      )}
    </>
  )
}

function DetailList({ items }) {
  return (
    <ul className="detail-list">
      {items.map(item => <li key={item}>{item}</li>)}
    </ul>
  )
}

function IncidentDetail({ incident, onBack }) {
  return (
    <section className="section incident-detail">
      <button className="text-button back-button" onClick={onBack}>
        ← All investigations
      </button>
      <article className="detail-card">
        <div className="detail-heading">
          <div className="tag-row">
            <span className="tag blue">{incident.category}</span>
            <span className="tag neutral">{incident.eventType}</span>
          </div>
          <span className="detail-date">{incident.date} · {incident.status}</span>
        </div>
        <h2>{incident.name}</h2>
        <p className="detail-summary">{incident.summary}</p>
        <AttackDiagram incidentId={incident.id} incidentName={incident.name} />

        <section
          id="incident-timeline-section"
          className="detail-section"
          aria-labelledby="timeline-heading"
          tabIndex={-1}
        >
          <span className="eyebrow">WHAT HAPPENED</span>
          <h3 id="timeline-heading">Incident timeline</h3>
          <ol className="timeline">
            {incident.timeline.map((item, index) => (
              <li className="timeline-item" key={`${item.date}-${item.title}`}>
                <span className="timeline-marker" aria-hidden="true">{String(index + 1).padStart(2, '0')}</span>
                <div>
                  <span className="timeline-date">{item.date}</span>
                  <h4>{item.title}</h4>
                  <p>{item.detail}</p>
                </div>
              </li>
            ))}
          </ol>
        </section>

        <div className="detail-grid">
          <section className="detail-section" aria-labelledby="methodology-heading">
            <span className="eyebrow">ATTACK ANALYSIS</span>
            <h3 id="methodology-heading">Attack methodology</h3>
            <DetailList items={incident.methodology} />
          </section>
          <section className="detail-section" aria-labelledby="assets-heading">
            <span className="eyebrow">SCOPE</span>
            <h3 id="assets-heading">Affected assets</h3>
            <DetailList items={incident.affectedAssets} />
          </section>
          <section className="detail-section" aria-labelledby="root-cause-heading">
            <span className="eyebrow">WHY IT HAPPENED</span>
            <h3 id="root-cause-heading">Root cause</h3>
            <p>{incident.rootCause}</p>
          </section>
          <section className="detail-section" aria-labelledby="impact-heading">
            <span className="eyebrow">BUSINESS IMPACT</span>
            <h3 id="impact-heading">Confirmed and potential impact</h3>
            <DetailList items={incident.businessImpact} />
          </section>
        </div>

        <section className="detail-section recommendations" aria-labelledby="recommendations-heading">
          <span className="eyebrow">DEFENSIVE TAKEAWAYS</span>
          <h3 id="recommendations-heading">Remediation & security recommendations</h3>
          <DetailList items={incident.recommendations} />
        </section>

        <section
          id="incident-references-section"
          className="detail-section references"
          aria-labelledby="references-heading"
          tabIndex={-1}
        >
          <span className="eyebrow">SOURCE MATERIAL</span>
          <h3 id="references-heading">Primary references</h3>
          <ul className="reference-list">
            {incident.references.map(reference => (
              <li key={reference.url}>
                <a href={reference.url} target="_blank" rel="noreferrer">
                  {reference.title}<span aria-hidden="true"> ↗</span>
                </a>
                <span>{reference.publisher}</span>
              </li>
            ))}
          </ul>
          <p className="disclosure-note">
            Incident facts are limited to what the cited sources disclose. Undisclosed details are identified in the relevant sections.
          </p>
        </section>
      </article>
    </section>
  )
}

function RemediationCentre({ selectedReportId, onSelectReport }) {
  const report = remediationReports.find(item => item.incidentId === selectedReportId)
  const incident = incidents.find(item => item.id === selectedReportId)

  if (!report || !incident) {
    return <p role="alert">The selected remediation report is unavailable.</p>
  }

  const sources = incident.references.filter(reference => report.sourceUrls.includes(reference.url))
  const comparison = [
    { label: 'Vulnerability', value: report.attackVsDefence.vulnerability },
    { label: 'Attack behaviour', value: report.attackVsDefence.attackBehavior },
    { label: 'Security control', value: report.attackVsDefence.securityControl },
    { label: 'Expected defensive outcome', value: report.attackVsDefence.expectedOutcome },
  ]

  return (
    <section className="section remediation-centre" aria-labelledby="remediation-heading">
      <div className="section-heading remediation-page-heading">
        <div>
          <span className="eyebrow">SECURITY IMPROVEMENT</span>
          <h3 id="remediation-heading">Incident Remediation Centre</h3>
        </div>
        <span className="remediation-record-count">5 sourced reports</span>
      </div>
      <p className="section-description">
        Confirmed organisational actions are separated from recommendations and unperformed validation.
      </p>

      <div className="remediation-selector" role="group" aria-label="Select an incident remediation report">
        {remediationReports.map(item => {
          const selected = item.incidentId === selectedReportId

          return (
            <button
              className={`remediation-selector-button ${selected ? 'selected' : ''}`}
              key={item.incidentId}
              type="button"
              aria-pressed={selected}
              onClick={() => onSelectReport(item.incidentId)}
            >
              <span>{item.label}</span>
              <small>{item.category}</small>
            </button>
          )
        })}
      </div>

      <article className="remediation-report">
        <header className="remediation-report-header">
          <div>
            <span className="eyebrow">INCIDENT-SPECIFIC REPORT</span>
            <h4>{report.title}</h4>
          </div>
          <span className="remediation-tag">{incident.eventType}</span>
        </header>

        <section className="remediation-weakness" aria-labelledby="remediation-weakness-heading">
          <span className="eyebrow">WHAT HAPPENED & SECURITY WEAKNESS</span>
          <h5 id="remediation-weakness-heading">Incident and weakness</h5>
          <p>{report.weakness}</p>
        </section>

        <div className="remediation-facts-grid">
          <section className="remediation-fact-card confirmed" aria-labelledby="confirmed-actions-heading">
            <span className="eyebrow">SOURCE-CONFIRMED</span>
            <h5 id="confirmed-actions-heading">Organisation response</h5>
            <DetailList items={report.confirmedActions} />
          </section>
          <section className="remediation-fact-card ongoing" aria-labelledby="ongoing-actions-heading">
            <span className="eyebrow">STATUS AS REPORTED</span>
            <h5 id="ongoing-actions-heading">Announced or ongoing work</h5>
            <DetailList items={report.ongoingOrgWork} />
          </section>
        </div>
        <p className="remediation-disclosure">
          Confirmed actions above are attributed to the organisation's cited publications. Announced or ongoing work is not presented as completed.
        </p>

        <div className="remediation-advice-grid">
          <section className="remediation-advice-card" aria-labelledby="containment-heading">
            <span className="eyebrow">RECOMMENDATIONS</span>
            <h5 id="containment-heading">Immediate containment</h5>
            <DetailList items={report.immediateContainment} />
          </section>
          <section className="remediation-advice-card" aria-labelledby="permanent-heading">
            <span className="eyebrow">RECOMMENDATIONS</span>
            <h5 id="permanent-heading">Permanent remediation</h5>
            <DetailList items={report.permanentRemediation} />
          </section>
        </div>

        <section className="remediation-controls" aria-labelledby="preventive-controls-heading">
          <span className="eyebrow">DEFENCE-IN-DEPTH</span>
          <h5 id="preventive-controls-heading">Preventive security controls</h5>
          <DetailList items={report.preventiveControls} />
          <div className="remediation-control-grid">
            <section className="remediation-control-card">
              <h6>Application security</h6>
              <DetailList items={report.controls.applicationSecurity} />
            </section>
            <section className="remediation-control-card">
              <h6>Network security</h6>
              <DetailList items={report.controls.networkSecurity} />
            </section>
            <section className="remediation-control-card">
              <h6>WAF / edge controls</h6>
              <DetailList items={report.controls.waf} />
            </section>
          </div>
        </section>

        <section className="remediation-comparison" aria-labelledby="attack-defence-heading">
          <span className="eyebrow">ATTACK VS DEFENCE</span>
          <h5 id="attack-defence-heading">From weakness to defensive outcome</h5>
          <div className="attack-defence-grid">
            {comparison.map((item, index) => (
              <article className={`attack-defence-card step-${index + 1}`} key={item.label}>
                <span>{String(index + 1).padStart(2, '0')}</span>
                <h6>{item.label}</h6>
                <p>{item.value}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="remediation-validation" aria-labelledby="validation-heading">
          <span className="eyebrow">EVIDENCE & RETESTING</span>
          <h5 id="validation-heading">Lab validation status</h5>
          <p className="validation-disclosure">
            No incident-specific security tests were executed or recorded for this report during this task. Frontend lint, build, and browser interaction checks are not security retest evidence.
          </p>
          <div className="remediation-validation-grid">
            <section className="validation-card performed" aria-labelledby="performed-tests-heading">
              <h6 id="performed-tests-heading">Performed in this Hub lab</h6>
              {report.labEvidence.performed.length > 0
                ? <DetailList items={report.labEvidence.performed} />
                : <p>No incident-specific tests are documented as performed.</p>}
            </section>
            <section className="validation-card pending" aria-labelledby="pending-tests-heading">
              <h6 id="pending-tests-heading">Pending tests</h6>
              <DetailList items={report.labEvidence.pending} />
            </section>
          </div>
        </section>

        <section className="remediation-sources" aria-labelledby="remediation-sources-heading">
          <span className="eyebrow">SOURCE MATERIAL</span>
          <h5 id="remediation-sources-heading">References</h5>
          <ul className="reference-list">
            {sources.map(reference => (
              <li key={reference.url}>
                <a href={reference.url} target="_blank" rel="noreferrer">
                  {reference.title}<span aria-hidden="true"> ↗</span>
                </a>
                <span>{reference.publisher}</span>
              </li>
            ))}
          </ul>
        </section>
      </article>
    </section>
  )
}

function getStepStatus(step) {
  if (!step) return { label: 'Unavailable', tone: 'unknown' }
  if (step.status !== 'completed') {
    return { label: step.status === 'in_progress' ? 'In progress' : step.status, tone: 'pending' }
  }

  if (step.conclusion === 'success') return { label: 'Completed', tone: 'success' }
  if (step.conclusion === 'failure') return { label: 'Failed', tone: 'failure' }
  if (step.conclusion === 'cancelled') return { label: 'Cancelled', tone: 'neutral' }
  if (step.conclusion === 'skipped') return { label: 'Skipped', tone: 'neutral' }
  return { label: step.conclusion || 'Unavailable', tone: 'unknown' }
}

function formatScanTimestamp(value) {
  if (!value || Number.isNaN(Date.parse(value))) return 'Unavailable'
  return new Date(value).toLocaleString()
}

function SecurityTestingDashboard() {
  const [scanSnapshot, setScanSnapshot] = useState({ kind: 'loading' })
  const [refreshKey, setRefreshKey] = useState(0)

  useEffect(() => {
    const controller = new AbortController()
    let active = true

    async function loadLatestRun() {
      setScanSnapshot({ kind: 'loading' })

      try {
        const headers = { Accept: 'application/vnd.github+json' }
        const runsResponse = await fetch(
          `${securityWorkflow.apiBaseUrl}/actions/workflows/security-scan.yml/runs?per_page=1`,
          { headers, signal: controller.signal },
        )
        if (!runsResponse.ok) {
          throw new Error(`GitHub Actions returned HTTP ${runsResponse.status} while loading workflow runs.`)
        }

        const runsData = await runsResponse.json()
        const latestRun = runsData.workflow_runs?.[0]
        if (!latestRun) {
          if (active) setScanSnapshot({ kind: 'empty' })
          return
        }

        const jobsResponse = await fetch(
          `${securityWorkflow.apiBaseUrl}/actions/runs/${latestRun.id}/jobs?per_page=100`,
          { headers, signal: controller.signal },
        )
        if (!jobsResponse.ok) {
          throw new Error(`GitHub Actions returned HTTP ${jobsResponse.status} while loading scan job statuses.`)
        }

        const jobsData = await jobsResponse.json()
        if (active) {
          setScanSnapshot({
            kind: 'loaded',
            run: latestRun,
            jobs: jobsData.jobs ?? [],
          })
        }
      } catch (error) {
        if (controller.signal.aborted) return
        if (active) {
          setScanSnapshot({
            kind: 'error',
            message: error instanceof Error ? error.message : 'An unexpected error prevented loading scan metadata.',
          })
        }
      }
    }

    loadLatestRun()

    return () => {
      active = false
      controller.abort()
    }
  }, [refreshKey])

  const latestRun = scanSnapshot.kind === 'loaded' ? scanSnapshot.run : null
  const jobs = scanSnapshot.kind === 'loaded' ? scanSnapshot.jobs : []
  const runStatus = latestRun ? getStepStatus(latestRun) : null

  function renderScannerCard(scanner, group) {
    const job = jobs.find(item => item.name === scanner.jobName)
    const step = job?.steps?.find(item => item.name === scanner.stepName)
    const status = scanSnapshot.kind === 'loading'
      ? { label: 'Loading', tone: 'pending' }
      : getStepStatus(step)

    return (
      <article className="scan-check-card" key={scanner.id}>
        <div className="scan-check-card-heading">
          <div>
            <span className="scan-check-group">{group}</span>
            <h5>{scanner.name}</h5>
          </div>
          <span className={`scan-status-pill ${status.tone}`}>{status.label}</span>
        </div>
        <p>{scanner.description}</p>
        <small>{scanner.scope}</small>
        <a href={job?.html_url ?? latestRun?.html_url ?? securityWorkflow.workflowUrl} target="_blank" rel="noreferrer">
          {job ? 'View job in GitHub' : 'View workflow in GitHub'} ↗
        </a>
      </article>
    )
  }

  return (
    <section className="section security-testing-page" aria-labelledby="security-testing-heading">
      <div className="section-heading security-testing-heading">
        <div>
          <span className="eyebrow">APPLICATION SECURITY</span>
          <h3 id="security-testing-heading">Security testing · SAST</h3>
          <p className="section-description">
            Live workflow status from GitHub Actions. Scan findings are shown only when the workflow makes structured results available.
          </p>
        </div>
        <button className="text-button scan-refresh-button" type="button" onClick={() => setRefreshKey(value => value + 1)}>
          Refresh status
        </button>
      </div>

      {scanSnapshot.kind === 'loading' && (
        <p className="scan-api-message" role="status">Loading latest GitHub Actions run…</p>
      )}

      {scanSnapshot.kind === 'error' && (
        <div className="scan-api-message error" role="alert">
          <strong>Could not load live scan status.</strong>
          <span>{scanSnapshot.message}</span>
          <button className="text-button" type="button" onClick={() => setRefreshKey(value => value + 1)}>
            Try again
          </button>
        </div>
      )}

      {scanSnapshot.kind === 'empty' && (
        <p className="scan-api-message" role="status">No scan data available: GitHub Actions returned no runs for this workflow.</p>
      )}

      {latestRun && (
        <article className="scan-run-card">
          <div className="scan-run-title">
            <div>
              <span className="eyebrow">LATEST WORKFLOW RUN</span>
              <h4>Security Pipeline · Run #{latestRun.run_number}</h4>
            </div>
            <span className={`scan-status-pill ${runStatus.tone}`}>{runStatus.label}</span>
          </div>
          <dl className="scan-run-metadata">
            <div><dt>Branch</dt><dd>{latestRun.head_branch || 'Unavailable'}</dd></div>
            <div><dt>Commit</dt><dd>{latestRun.head_sha?.slice(0, 7) || 'Unavailable'}</dd></div>
            <div><dt>Event</dt><dd>{latestRun.event || 'Unavailable'}</dd></div>
            <div><dt>Started</dt><dd>{formatScanTimestamp(latestRun.created_at)}</dd></div>
            <div><dt>Updated</dt><dd>{formatScanTimestamp(latestRun.updated_at)}</dd></div>
          </dl>
          <a className="text-button" href={latestRun.html_url} target="_blank" rel="noreferrer">
            Open workflow run ↗
          </a>
        </article>
      )}

      <section className="scan-explainer" aria-labelledby="sast-explainer-heading">
        <div className="scan-explainer-mark"><LineIcon name="references" /></div>
        <div>
          <h4 id="sast-explainer-heading">What SAST checks</h4>
          <p>
            Static Application Security Testing analyzes source code without running the application. This workflow uses Semgrep for frontend JavaScript and a custom SQL injection rule, plus Bandit for the Python backend. Dependency audits are reported separately as Software Composition Analysis (SCA).
          </p>
        </div>
      </section>

      <section className="scan-results-section" aria-labelledby="sast-checks-heading">
        <div className="section-heading">
          <div>
            <span className="eyebrow">SOURCE CODE ANALYSIS</span>
            <h4 id="sast-checks-heading">SAST checks</h4>
          </div>
        </div>
        <div className="scan-check-grid">
          {sastScanners.map(scanner => renderScannerCard(scanner, 'SAST'))}
        </div>
      </section>

      <section className="scan-findings-card" aria-labelledby="scan-findings-heading">
        <div className="section-heading">
          <div>
            <span className="eyebrow">FINDINGS</span>
            <h4 id="scan-findings-heading">Finding details</h4>
          </div>
        </div>
        <div className="scan-empty-state">
          <strong>No scan data available</strong>
          <p>
            The current workflow prints human-readable scanner output but does not publish SARIF or report artifacts. GitHub&apos;s public API provides run and step status, but restricts job-log downloads, so this page cannot verify finding severity, descriptions, file locations, line numbers, or remediation guidance.
          </p>
          {latestRun && (
            <a href={latestRun.html_url} target="_blank" rel="noreferrer">
              Review the run and its logs in GitHub ↗
            </a>
          )}
        </div>
        <p className="scan-status-caveat">
          A completed command reports its workflow step outcome; it is not represented here as proof that a scan found zero issues.
        </p>
      </section>

      <section className="scan-results-section" aria-labelledby="sca-checks-heading">
        <div className="section-heading">
          <div>
            <span className="eyebrow">DEPENDENCY SECURITY</span>
            <h4 id="sca-checks-heading">Dependency scanning · SCA</h4>
          </div>
        </div>
        <div className="scan-check-grid sca">
          {dependencyScanners.map(scanner => renderScannerCard(scanner, 'SCA'))}
        </div>
      </section>

      <section className="scan-results-section" aria-labelledby="future-integrations-heading">
        <div className="section-heading">
          <div>
            <span className="eyebrow">ROADMAP</span>
            <h4 id="future-integrations-heading">Future integrations</h4>
          </div>
        </div>
        <div className="scan-check-grid future">
          {futureSecurityIntegrations.map(integration => (
            <article className="scan-check-card future" key={integration.id}>
              <div className="scan-check-card-heading">
                <h5>{integration.name}</h5>
                <span className="scan-status-pill neutral">Future integration</span>
              </div>
              <p>{integration.description}</p>
              <small>{integration.tool}</small>
            </article>
          ))}
        </div>
      </section>

      <a className="scan-workflow-source" href={securityWorkflow.workflowUrl} target="_blank" rel="noreferrer">
        View security workflow configuration ↗
      </a>
    </section>
  )
}

function App() {
  const [activePage, setActivePage] = useState('Overview')
  const [selectedIncident, setSelectedIncident] = useState(null)
  const [selectedRemediationId, setSelectedRemediationId] = useState(remediationReports[0].incidentId)
  const [searchTerm, setSearchTerm] = useState('')
  const [categoryFilter, setCategoryFilter] = useState('All categories')
  const navigationTarget = useRef(null)

  useEffect(() => {
    if (activePage !== 'Incidents' || !navigationTarget.current) return

    const target = document.getElementById(navigationTarget.current)
    if (!target) return

    navigationTarget.current = null
    target.scrollIntoView({ behavior: 'auto', block: 'start' })
    target.focus({ preventScroll: true })
  }, [activePage, selectedIncident])

  const categories = useMemo(
    () => [...new Set(incidents.map(incident => incident.category))].sort(),
    [],
  )

  const filteredIncidents = useMemo(() => {
    const query = searchTerm.trim().toLowerCase()

    return incidents.filter(incident => {
      if (categoryFilter !== 'All categories' && incident.category !== categoryFilter) {
        return false
      }

      if (!query) return true

      const searchableContent = [
        incident.name,
        incident.category,
        incident.eventType,
        incident.date,
        incident.status,
        incident.summary,
        incident.rootCause,
        ...incident.methodology,
        ...incident.affectedAssets,
        ...incident.businessImpact,
        ...incident.recommendations,
        ...incident.timeline.flatMap(item => [item.date, item.title, item.detail]),
        ...incident.references.flatMap(reference => [reference.title, reference.publisher]),
      ].join(' ').toLowerCase()

      return searchableContent.includes(query)
    })
  }, [categoryFilter, searchTerm])

  const stats = [
    { label: 'Investigations', value: incidents.length, note: 'Across five incident areas', icon: 'investigations', destination: 'incidents' },
    { label: 'Categories', value: categories.length, note: 'Searchable research areas', icon: 'categories', destination: 'categories' },
    {
      label: 'Primary references',
      value: incidents.reduce((total, incident) => total + incident.references.length, 0),
      note: 'Vendor and authoritative sources',
      icon: 'references',
      destination: 'references',
    },
    { label: 'Documented timelines', value: incidents.filter(incident => incident.timeline.length > 0).length, note: 'Source-attributed milestones', icon: 'timeline', destination: 'timelines' },
  ]

  const openIncident = incident => {
    setSelectedIncident(incident)
    setActivePage('Incidents')
  }

  const openPage = page => {
    setActivePage(page)
    setSelectedIncident(null)
  }

  const openStatDestination = destination => {
    if (destination === 'incidents') {
      openPage('Incidents')
      return
    }

    if (destination === 'categories') {
      setSelectedIncident(null)
      setSearchTerm('')
      setCategoryFilter('All categories')
      navigationTarget.current = 'incident-category-filter'
      setActivePage('Incidents')
      return
    }

    const incident = incidents.find(item => (
      destination === 'references'
        ? item.references.length > 0
        : item.timeline.length > 0
    ))
    if (!incident) return

    setSelectedIncident(incident)
    navigationTarget.current = (
      destination === 'references'
        ? 'incident-references-section'
        : 'incident-timeline-section'
    )
    setActivePage('Incidents')
  }

  return (
    <div className="app-shell">
      <aside className="sidebar">
        <div className="brand">
          <div className="brand-icon">
            <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
              <path d="M12 2.8 20 5.7v6.2c0 4.7-3 7.7-8 9.3-5-1.6-8-4.6-8-9.3V5.7l8-2.9Z" />
              <path d="m8.5 12.1 2.2 2.2 4.8-5" />
            </svg>
          </div>
          <div>
            <h1>CyberIncident</h1>
            <span>HUB / SECURITY LAB</span>
          </div>
        </div>

        <nav className="sidebar-nav" aria-label="Primary navigation">
          <div className="nav-label">WORKSPACE</div>
          {navigationItems.map(item => (
            <button
              key={item}
              className={`nav-item ${activePage === item ? 'active' : ''}`}
              onClick={() => openPage(item)}
            >
              <LineIcon name={item} className="nav-icon" />
              {item}
            </button>
          ))}
        </nav>

        <div className="sidebar-bottom">
          <div className="secure-indicator"><span /> Security workspace</div>
          <small>CyberIncident Hub · 2026</small>
          <div className="owner-branding">
            <strong>Prasanna</strong>
            <span>Creator | CyberIncident Hub</span>
          </div>
        </div>
      </aside>

      <main className="main-area">
        <header className="topbar">
          <div>
            <span className="breadcrumb">CYBERINCIDENT HUB / {activePage.toUpperCase()}</span>
            <h2>{selectedIncident ? selectedIncident.name : activePage}</h2>
          </div>
          <div className="topbar-right">
            <span className="live-dot" /> Research workspace
          </div>
        </header>

        <div className="content">
          {activePage === 'Overview' && (
            <>
              <section className="hero">
                <div>
                  <span className="eyebrow">SECURITY RESEARCH & INCIDENT ANALYSIS</span>
                  <h2>Understand attacks.<br />Strengthen applications.</h2>
                  <p>
                    Explore sourced incident research, understand affected systems,
                    and turn confirmed lessons into practical defensive actions.
                  </p>
                  <button className="primary-button" onClick={() => openPage('Incidents')}>
                    Explore investigations →
                  </button>
                </div>
                <div className="hero-visual">
                  <HeroNetwork />
                  <div className="hero-visual-caption">
                    <span>APPLICATION SECURITY</span>
                    <strong>DETECT · DEFEND · VERIFY</strong>
                  </div>
                </div>
              </section>

              <section className="stats-grid">
                {stats.map(stat => (
                  <button
                    className="stat-card stat-card-action"
                    key={stat.label}
                    type="button"
                    onClick={() => openStatDestination(stat.destination)}
                  >
                    <span className="stat-card-heading">
                      <span className="stat-icon"><LineIcon name={stat.icon} /></span>
                      <span>{stat.label}</span>
                    </span>
                    <strong>{String(stat.value).padStart(2, '0')}</strong>
                    <small>{stat.note}</small>
                  </button>
                ))}
              </section>

              <section className="section">
                <div className="section-heading">
                  <div>
                    <span className="eyebrow">FEATURED INVESTIGATION</span>
                    <h3>Application security</h3>
                  </div>
                  <button className="text-button" onClick={() => openPage('Incidents')}>
                    View all →
                  </button>
                </div>
                <article className="featured-card">
                  <AttackDiagram incidentId={incidents[0].id} incidentName={incidents[0].name} />
                  <div className="featured-info">
                    <div className="tag-row">
                      <span className="tag blue">{incidents[0].category}</span>
                      <span className="tag neutral">{incidents[0].eventType}</span>
                    </div>
                    <h3>{incidents[0].name}</h3>
                    <p>{incidents[0].summary}</p>
                    <button className="primary-button" onClick={() => openIncident(incidents[0])}>
                      Open investigation →
                    </button>
                  </div>
                </article>
              </section>

              <section className="section">
                <div className="section-heading">
                  <div>
                    <span className="eyebrow">INCIDENT RESEARCH</span>
                    <h3>Five investigations</h3>
                  </div>
                  <button className="text-button" onClick={() => openPage('Incidents')}>
                    Open incident library →
                  </button>
                </div>
                <IncidentLibrary
                  incidents={filteredIncidents}
                  searchTerm={searchTerm}
                  onSearchChange={setSearchTerm}
                  categoryFilter={categoryFilter}
                  onCategoryChange={setCategoryFilter}
                  categories={categories}
                  onOpen={openIncident}
                />
              </section>

              <section className="section">
                <div className="section-heading">
                  <div>
                    <span className="eyebrow">SECURITY TOOLKIT</span>
                    <h3>Testing capabilities</h3>
                  </div>
                </div>
                <div className="capability-grid">
                  {capabilities.map(capability => (
                    <article className="capability-card" key={capability.name}>
                      <div className="capability-icon">{capability.icon}</div>
                      <h4>{capability.name}</h4>
                      <p>{capability.description}</p>
                      <span>{capability.tool}</span>
                    </article>
                  ))}
                </div>
              </section>
            </>
          )}

          {activePage === 'Incidents' && (
            selectedIncident ? (
              <IncidentDetail incident={selectedIncident} onBack={() => setSelectedIncident(null)} />
            ) : (
              <section className="section">
                <span className="eyebrow">INCIDENT LIBRARY</span>
                <h3>Security investigations</h3>
                <p className="section-description">
                  Search the five documented cases or narrow the list by research category.
                </p>
                <IncidentLibrary
                  incidents={filteredIncidents}
                  searchTerm={searchTerm}
                  onSearchChange={setSearchTerm}
                  categoryFilter={categoryFilter}
                  onCategoryChange={setCategoryFilter}
                  categories={categories}
                  onOpen={openIncident}
                />
              </section>
            )
          )}

          {activePage === 'Security Testing' && (
            <SecurityTestingDashboard />
          )}

          {activePage === 'Remediation' && (
            <RemediationCentre
              selectedReportId={selectedRemediationId}
              onSelectReport={setSelectedRemediationId}
            />
          )}

          {activePage === 'About' && (
            <section className="section about-section" aria-labelledby="about-heading">
              <span className="eyebrow">ABOUT THIS PROJECT</span>
              <h3 id="about-heading">About CyberIncident Hub</h3>
              <article className="about-card">
                <h4>Independent cybersecurity learning and incident research</h4>
                <p>
                  CyberIncident Hub is an independent cybersecurity learning and incident research platform created by Prasanna.
                  It brings together source-backed incident analysis, application security learning, and practical defensive guidance.
                </p>
                <p>
                  Public incident facts are linked to their sources, while recommendations and lab validation status are identified separately.
                </p>
              </article>
            </section>
          )}

          <footer className="footer">
            CyberIncident Hub · Security research and practical learning
            <span>Built and maintained by Prasanna</span>
          </footer>
        </div>
      </main>
    </div>
  )
}

export default App
