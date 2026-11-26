import Navbar from "../../components/Navbar";
import Footer from "../../components/Footer";

export default function EnergyLabPage() {
  return (
    <main>

      <div className="container">

        <Navbar />

        <section className="hero">

          <h1>
            Energy Lab
          </h1>

          <p>
            Research and experimentation
            focused on renewable energy,
            battery optimisation,
            EV charging strategies and
            AI-assisted decision making.
          </p>

        </section>

        <section className="metrics">

          <div className="metric">
            <h3>13.5kW</h3>
            <p>Solar Array</p>
          </div>

          <div className="metric">
            <h3>42kWh</h3>
            <p>Battery Storage</p>
          </div>

          <div className="metric">
            <h3>KH10</h3>
            <p>FoxESS Inverter</p>
          </div>

          <div className="metric">
            <h3>BYD</h3>
            <p>Sealion 7</p>
          </div>

        </section>

        <section className="section">

          <h2 className="sectionTitle">
            Energy Architecture
          </h2>

          <div className="topology">

            <div className="node primary">
              Solar Array
            </div>

            <div className="connector"></div>

            <div className="node">
              FoxESS KH10
            </div>

            <div className="connector"></div>

            <div className="serviceGrid">

              <div className="node">
                42kWh Battery
              </div>

              <div className="node">
                Home Loads
              </div>

              <div className="node">
                Grid
              </div>

              <div className="node">
                BYD EV
              </div>

            </div>

          </div>

        </section>

        <section className="section">

          <h2 className="sectionTitle">
            AI Energy Advisor
          </h2>

          <div className="cards">

            <div className="card">

              <h3>
                Production Forecasting
              </h3>

              <p>
                Forecasting solar production
                based on expected weather
                conditions and historical
                performance data.
              </p>

            </div>

            <div className="card">

              <h3>
                Battery Strategy
              </h3>

              <p>
                Determining overnight
                battery discharge duration
                using AI-generated
                recommendations.
              </p>

            </div>

            <div className="card">

              <h3>
                EV Optimisation
              </h3>

              <p>
                Maximising solar utilisation
                when charging electric
                vehicles at home.
              </p>

            </div>

          </div>

        </section>

        <section className="section">

          <h2 className="sectionTitle">
            Platform Components
          </h2>

          <div className="cards">

            <div className="card">

              <h3>
                Home Assistant
              </h3>

              <p>
                Central platform collecting
                energy data and exposing
                sensors to automation systems.
              </p>

            </div>

            <div className="card">

              <h3>
                Node-RED
              </h3>

              <p>
                Orchestrates workflows,
                automations and AI
                decision pipelines.
              </p>

            </div>

            <div className="card">

              <h3>
                OpenRouter
              </h3>

              <p>
                Provides LLM-based
                battery and energy
                optimisation insights.
              </p>

            </div>

          </div>

        </section>

        <section className="section">

          <h2 className="sectionTitle">
            Current Objectives
          </h2>

          <div className="stack">

            <span>Battery Optimisation</span>
            <span>Energy Forecasting</span>
            <span>Solar Analytics</span>
            <span>AI Automation</span>
            <span>Grid Independence</span>
            <span>EV Charging</span>
            <span>Node-RED</span>
            <span>Home Assistant</span>

          </div>

        </section>

        <Footer />

      </div>

    </main>
  );
}
