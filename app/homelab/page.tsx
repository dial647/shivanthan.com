export default function HomelabPage() {
  return (
    <main className="container">

      <section className="hero">

        <h1>Homelab</h1>

        <p>
          Self-hosted infrastructure
          built using Ubuntu, Docker,
          Cloudflare and Home Assistant.
        </p>

      </section>

      <div className="cards">

        <div className="card">
          <h3>Cloudflare Tunnel</h3>

          <p>
            Secure external access
            without exposing ports.
          </p>
        </div>

        <div className="card">
          <h3>Docker Platform</h3>

          <p>
            Containerised workloads
            managed on Ubuntu Server.
          </p>
        </div>

        <div className="card">
          <h3>Home Assistant</h3>

          <p>
            Central automation platform
            for energy and home management.
          </p>
        </div>

        <div className="card">
          <h3>Node-RED</h3>

          <p>
            Workflow automation and
            AI integrations.
          </p>
        </div>

      </div>

    </main>
  )
}
