import Navbar from "../../components/Navbar";
import Footer from "../../components/Footer";

export default function ProjectsPage() {
  return (
    <main>

      <div className="container">

        <Navbar />

        <section className="hero">

          <h1>
            Projects
          </h1>

          <p>
            Infrastructure, automation,
            artificial intelligence and
            renewable energy optimisation
            projects developed using
            modern cloud and self-hosted
            technologies.
          </p>

        </section>

        <section className="section">

          <h2 className="sectionTitle">
            Featured Projects
          </h2>

          <div className="cards">

            <div className="card">

              <h3>
                AI Energy Advisor
              </h3>

              <p>
                Uses AI models through
                OpenRouter to evaluate
                solar forecasts,
                battery state of charge,
                household consumption
                and electricity tariffs.
              </p>

              <br />

              <strong>
                Technologies
              </strong>

              <p>
                Home Assistant • Node-RED • OpenRouter
              </p>

            </div>

            <div className="card">

              <h3>
                FoxESS Energy Lab
              </h3>

              <p>
                Real-world monitoring
                of a 13.5kW solar array,
                42kWh battery system
                and household energy usage.
              </p>

              <br />

              <strong>
                Technologies
              </strong>

              <p>
                FoxESS • Home Assistant • AI Analytics
              </p>

            </div>

            <div className="card">

              <h3>
                Docker Homelab
              </h3>

              <p>
                Self-hosted infrastructure
                running Ubuntu Server,
                Home Assistant,
                Node-RED and other services.
              </p>

              <br />

              <strong>
                Technologies
              </strong>

              <p>
                Ubuntu • Docker • Portainer
              </p>

            </div>

            <div className="card">

              <h3>
                Cloudflare Zero Trust
              </h3>

              <p>
                Secure remote access
                architecture exposing
                internal services without
                opening inbound firewall ports.
              </p>

              <br />

              <strong>
                Technologies
              </strong>

              <p>
                Cloudflare Tunnel • Zero Trust
              </p>

            </div>

            <div className="card">

              <h3>
                Home Automation Platform
              </h3>

              <p>
                Automation platform
                controlling hot water,
                climate systems,
                battery optimisation
                and energy management.
              </p>

              <br />

              <strong>
                Technologies
              </strong>

              <p>
                Home Assistant • Node-RED
              </p>

            </div>

            <div className="card">

              <h3>
                EV Charging Optimisation
              </h3>

              <p>
                Smart charging strategies
                for electric vehicles
                using excess solar generation.
              </p>

              <br />

              <strong>
                Technologies
              </strong>

              <p>
                BYD • FoxESS • Home Assistant
              </p>

            </div>

          </div>

        </section>

        <section className="section">

          <h2 className="sectionTitle">
            Current Focus Areas
          </h2>

          <div className="stack">

            <span>Artificial Intelligence</span>
            <span>Energy Optimisation</span>
            <span>Home Assistant</span>
            <span>Docker</span>
            <span>Cybersecurity</span>
            <span>Cloudflare</span>
            <span>Automation</span>
            <span>Infrastructure</span>

          </div>

        </section>

        <Footer />

      </div>

    </main>
  )
}
