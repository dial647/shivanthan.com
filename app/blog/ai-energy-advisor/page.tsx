import Navbar from "../../../components/Navbar";
import Footer from "../../../components/Footer";

export default function Page() {
  return (
    <main>

      <div className="container">

        <Navbar />

        <section className="hero">

          <h1>
            AI Energy Advisor
          </h1>

          <p>
            Using Home Assistant,
            Node-RED and OpenRouter
            to optimise energy management.
          </p>

        </section>

        <div className="card">

          <p>

            This project evaluates:

          </p>

          <ul>

            <li>Solar production forecasts</li>

            <li>Battery state of charge</li>

            <li>Electricity tariffs</li>

            <li>Household consumption</li>

          </ul>

        </div>

        <Footer />

      </div>

    </main>
  );
}
