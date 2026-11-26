export default function Home() {
  return (
    <main>

      <div className="container">

        <div className="navbar">

          <div className="logo">
            Shivanthan
          </div>

          <div className="links">
            <a href="/projects">Projects</a>
            <a href="/energy-lab">Energy</a>
            <a href="/homelab">Homelab</a>
            <a href="/blog">Blog</a>
          </div>

        </div>

        <section className="hero">

          <h1>
            Building Intelligent Infrastructure
          </h1>

          <p>
            Cybersecurity, AI Automation,
            Home Assistant, Docker,
            Cloudflare Zero Trust,
            Renewable Energy Optimisation
            and Self-Hosted Infrastructure.
          </p>

        </section>

        <section className="metrics">

          <div className="metric">
            <h3>13.5kW</h3>
            <p>Solar Capacity</p>
          </div>

          <div className="metric">
            <h3>42kWh</h3>
            <p>Battery Storage</p>
          </div>

          <div className="metric">
            <h3>24/7</h3>
            <p>Infrastructure</p>
          </div>

          <div className="metric">
            <h3>AI</h3>
            <p>Decision Engine</p>
          </div>

        </section>

        <section className="section">

          <h2 className="sectionTitle">
            Featured Projects
          </h2>

          <div className="cards">

            <div className="card">
              <h3>AI Energy Advisor</h3>
              <p>
                OpenRouter powered recommendations
                for overnight battery discharge.
              </p>
            </div>

            <div className="card">
              <h3>FoxESS Energy Lab</h3>
              <p>
                Monitoring production,
                battery behaviour and energy savings.
              </p>
            </div>

            <div className="card">
              <h3>Cloudflare Zero Trust</h3>
              <p>
                Secure access to services
                hosted inside Docker.
              </p>
            </div>

          </div>

        </section>

        <section className="section">

          <h2 className="sectionTitle">
            Technology Stack
          </h2>

          <div className="stack">

            <span>Home Assistant</span>
            <span>Node-RED</span>
            <span>Docker</span>
            <span>Ubuntu</span>
            <span>Cloudflare</span>
            <span>FoxESS</span>
            <span>AI Automation</span>
            <span>Cybersecurity</span>
            <span>Networking</span>
            <span>BYD EV</span>

          </div>

        </section>

        <section className="section">

          <h2 className="sectionTitle">
            Latest Research
          </h2>

          <div className="cards">

            <div className="card">
              <h3>
                AI Energy Advisor
              </h3>

              <p>
                Building AI-assisted solar
                and battery optimisation.
              </p>
            </div>

            <div className="card">
              <h3>
                Docker Homelab
              </h3>

              <p>
                Running Home Assistant,
                Node-RED and web services
                on Ubuntu.
              </p>
            </div>

            <div className="card">
              <h3>
                Cloudflare Tunnel
              </h3>

              <p>
                Secure public access to
                self-hosted applications.
              </p>
            </div>

          </div>

        </section>

        <footer className="footer">

          Cybersecurity • AI Automation • Energy Optimisation

          <br />

          Sydney, NSW Australia

        </footer>

      </div>

    </main>
  )
}
