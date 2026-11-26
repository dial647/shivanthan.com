import Navbar from "../../components/Navbar";
import Footer from "../../components/Footer";

export default function HomelabPage() {
  return (
    <main>

      <div className="container">

        <Navbar />

        <section className="hero">

          <h1>
            Homelab
          </h1>

          <p>
            Self-hosted infrastructure
            focused on automation,
            observability,
            cybersecurity,
            networking and cloud-native
            technologies.
          </p>

        </section>

        <section className="metrics">

          <div className="metric">
            <h3>Ubuntu</h3>
            <p>Primary Host</p>
          </div>

          <div className="metric">
            <h3>Docker</h3>
            <p>Container Platform</p>
          </div>

          <div className="metric">
            <h3>Cloudflare</h3>
            <p>Remote Access</p>
          </div>

          <div className="metric">
            <h3>24/7</h3>
            <p>Operations</p>
          </div>

        </section>

        <section className="section">

          <h2 className="sectionTitle">
            Infrastructure Architecture
          </h2>

          <div className="topology">

            <div className="node primary">
              Internet
            </div>

            <div className="connector"></div>

            <div className="node">
              Cloudflare Tunnel
            </div>

            <div className="connector"></div>

            <div className="node">
              Ubuntu Server
            </div>

            <div className="connector"></div>

            <div className="serviceGrid">

              <div className="node">
                Home Assistant
              </div>

              <div className="node">
                Node-RED
              </div>

              <div className="node">
                Next.js
              </div>

              <div className="node">
                Portainer
              </div>

            </div>

          </div>

        </section>

        <section className="section">

          <h2 className="sectionTitle">
            Platform Services
          </h2>

          <div className="cards">

            <div className="card">

              <h3>
                Home Assistant
              </h3>

              <p>
                Central home automation
                platform integrating
                energy, security,
                climate and occupancy.
              </p>

            </div>

            <div className="card">

              <h3>
                Node-RED
              </h3>

              <p>
                Visual automation engine
                responsible for workflows,
                intelligence and orchestration.
              </p>

            </div>

            <div className="card">

              <h3>
                Docker
              </h3>

              <p>
                Container hosting platform
                used for application
                management and deployment.
              </p>

            </div>

          </div>

        </section>

        <section className="section">

          <h2 className="sectionTitle">
            Cloudflare Zero Trust
          </h2>

          <div className="cards">

            <div className="card">

              <h3>
                Secure Access
              </h3>

              <p>
                Remote connectivity without
                exposing inbound ports
                to the internet.
              </p>

            </div>

            <div className="card">

              <h3>
                Identity Validation
              </h3>

              <p>
                User authentication and
                policy enforcement before
                services are accessed.
              </p>

            </div>

            <div className="card">

              <h3>
                Service Protection
              </h3>

              <p>
                Public applications are
                protected behind Cloudflare
                access controls.
              </p>

            </div>

          </div>

        </section>

        <section className="section">

          <h2 className="sectionTitle">
            Current Focus
          </h2>

          <div className="stack">

            <span>Docker</span>
            <span>Ubuntu</span>
            <span>Cloudflare</span>
            <span>Home Assistant</span>
            <span>Node-RED</span>
            <span>AI Automation</span>
            <span>Observability</span>
            <span>Cybersecurity</span>
            <span>Networking</span>

          </div>

        </section>

        <Footer />

      </div>

    </main>
  );
}
