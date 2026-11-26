export default function BlogPage() {
  return (
    <main className="container">

      <section className="hero">

        <h1>Research & Blog</h1>

        <p>
          Thoughts, experiments and
          technical writeups covering
          infrastructure, AI and energy.
        </p>

      </section>

      <div className="cards">

        <div className="card">
          <h3>Building an AI Energy Advisor</h3>
          <p>
            Using LLMs to optimise
            battery discharge duration.
          </p>
        </div>

        <div className="card">
          <h3>Cloudflare Tunnel Architecture</h3>
          <p>
            Securely exposing internal
            services to the internet.
          </p>
        </div>

        <div className="card">
          <h3>Docker Networking Explained</h3>
          <p>
            Managing containers and
            cross-network communication.
          </p>
        </div>

      </div>

    </main>
  )
}
