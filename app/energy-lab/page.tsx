export default function EnergyLabPage() {
  return (
    <main className="container">

      <section className="hero">

        <h1>Energy Lab</h1>

        <p>
          Research and development focused
          on solar production forecasting,
          battery optimisation and EV charging.
        </p>

      </section>

      <section className="metrics">

        <div className="metric">
          <h3>13.5kW</h3>
          <p>Solar Array</p>
        </div>

        <div className="metric">
          <h3>42kWh</h3>
          <p>Battery Capacity</p>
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

      <div className="cards">

        <div className="card">
          <h3>Battery Optimisation</h3>

          <p>
            AI-assisted strategies for
            overnight battery discharge.
          </p>
        </div>

        <div className="card">
          <h3>Solar Forecasting</h3>

          <p>
            Production estimates using
            weather conditions and
            historical performance.
          </p>
        </div>

        <div className="card">
          <h3>EV Charging</h3>

          <p>
            Maximising solar utilisation
            while reducing grid imports.
          </p>
        </div>

      </div>

    </main>
  )
}
