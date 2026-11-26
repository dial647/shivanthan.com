import Navbar from "../../components/Navbar";
import Footer from "../../components/Footer";

export default function BlogPage() {
  return (
    <main>

      <div className="container">

        <Navbar />

        <section className="hero">
          <h1>Research & Blog</h1>

          <p>
            Technical notes, experiments
            and platform documentation.
          </p>
        </section>

        <div className="cards">

          <a
            href="/blog/ai-energy-advisor"
            className="card"
          >
            <h3>AI Energy Advisor</h3>

            <p>
              Optimising battery strategies
              using AI.
            </p>
          </a>

          <a
            href="/blog/cloudflare-tunnel"
            className="card"
          >
            <h3>Cloudflare Tunnel Architecture</h3>

            <p>
              Secure remote access.
            </p>
          </a>

          <a
            href="/blog/docker-networking"
            className="card"
          >
            <h3>Docker Networking</h3>

            <p>
              Managing container communication.
            </p>
          </a>

        </div>

        <Footer />

      </div>

    </main>
  )
}
