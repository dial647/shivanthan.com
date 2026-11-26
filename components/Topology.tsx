export default function Topology() {
  return (
    <div className="topology">

      <div className="node primary">
        Cloudflare
      </div>

      <div className="connector" />

      <div className="node">
        Ubuntu Server
      </div>

      <div className="connector" />

      <div className="serviceGrid">

        <div className="node">
          Home Assistant
        </div>

        <div className="node">
          Node-RED
        </div>

        <div className="node">
          Docker
        </div>

        <div className="node">
          Next.js
        </div>

      </div>

    </div>
  )
}
