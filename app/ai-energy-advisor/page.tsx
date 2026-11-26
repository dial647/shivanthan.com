export default function Page() {
  return (
    <main className="container">

      <section className="hero">

        <h1>
          AI Energy Advisor
        </h1>

        <p>
          An AI-powered energy optimisation
          platform that evaluates solar
          forecasts, battery state of charge,
          electricity tariffs and consumption.
        </p>

      </section>

      <div className="cards">

        <div className="card">
          <h3>Home Assistant</h3>

          <p>
            Data collection and
            automation platform.
          </p>
        </div>

        <div className="card">
          <h3>OpenRouter</h3>

          <p>
            Generates discharge
            recommendations.
          </p>
        </div>

        <div className="card">
          <h3>Node-RED</h3>

          <p>
            Workflow orchestration
            and execution.
          </p>
        </div>

      </div>

    </main>
  )
}
