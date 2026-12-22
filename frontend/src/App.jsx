
import './App.css'

const incidents = [
  {
    id: 1,
    name: 'Binance Security Incident',
    category: 'Exchange Security',
    severity: 'High',
    status: 'Investigated',
    date: 'December 2026',
  },
  {
    id: 2,
    name: 'Web Application Security Incident',
    category: 'Web Application',
    severity: 'Medium',
    status: 'Under Review',
    date: 'December 2026',
  },
]

function App() {
  return (
    <div className="app">
      <header className="topbar">
        <h1>CyberIncident Hub</h1>
        <span>Security Research & Incident Analysis</span>
      </header>

      <main className="dashboard">
        <section className="welcome">
          <h2>Cybersecurity Incident Dashboard</h2>
          <p>
            Analyse security incidents, understand attack techniques,
            and document remediation strategies.
          </p>
        </section>

        <section className="summary">
          <div className="summary-card">
            <h3>Total Incidents</h3>
            <p>{incidents.length}</p>
          </div>

          <div className="summary-card">
            <h3>High Severity</h3>
            <p>
              {incidents.filter(
                (incident) => incident.severity === 'High'
              ).length}
            </p>
          </div>

          <div className="summary-card">
            <h3>Under Review</h3>
            <p>
              {incidents.filter(
                (incident) => incident.status === 'Under Review'
              ).length}
            </p>
          </div>
        </section>

        <section className="incident-section">
          <h2>Security Incidents</h2>

          <div className="incident-list">
            {incidents.map((incident) => (
              <article className="incident-card" key={incident.id}>
                <div>
                  <h3>{incident.name}</h3>
                  <p>{incident.category}</p>
                  <small>{incident.date}</small>
                </div>

                <div className="incident-status">
                  <span>{incident.severity}</span>
                  <span>{incident.status}</span>
                </div>
              </article>
            ))}
          </div>
        </section>
      </main>
    </div>
  )
}

export default App
