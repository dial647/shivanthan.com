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
            Exploring cybersecurity,
            AI automation,
            Home Assistant,
            Docker,
            Cloudflare Zero Trust,
            renewable energy optimisation
            and self-hosted infrastructure.
          </p>

          <div className="cards">

            <div className="card">
              <h3>
                AI Energy Advisor
              </h3>

              <p>
                AI-assisted battery optimisation
                using Home Assistant,
                Node-RED and OpenRouter.
              </p>
            </div>

            <div className="card">
              <h3>
                FoxESS Energy Lab
              </h3>

              <p>
                Monitoring solar production,
                battery state and EV charging.
              </p>
            </div>

            <div className="card">
              <h3>
                Cloudflare Zero Trust
              </h3>

              <p>
                Secure remote access
                to self-hosted services.
              </p>
            </div>

          </div>

        </section>

      </div>

    </main>
  )
}
