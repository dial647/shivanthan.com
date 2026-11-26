export default function ProjectsPage() {
  return (
    <main className="container">

      <section className="hero">

        <h1>Projects</h1>

        <p>
          A collection of infrastructure,
          automation and energy optimisation
          projects built using modern cloud
          and self-hosted technologies.
        </p>

      </section>

      <div className="cards">

        <div className="card">
          <h3>AI Energy Advisor</h3>

          <p>
            AI-assisted recommendations
            for battery management using
            Home Assistant, Node-RED
            and OpenRouter.
          </p>
        </div>

        <div className="card">
          <h3>FoxESS Energy Optimisation</h3>

          <p>
            Monitoring solar production,
            battery performance and
            electricity costs.
          </p>
        </div>

        <div className="card">
          <h3>Cloudflare Zero Trust</h3>

          <p>
            Secure remote access
            architecture for self-hosted
            services.
          </p>
        </div>

        <div className="card">
          <h3>Ubuntu Homelab</h3>

          <p>
            Docker-based infrastructure
            running Home Assistant,
            Node-RED and web services.
          </p>
        </div>

      </div>

    </main>
  )
}
