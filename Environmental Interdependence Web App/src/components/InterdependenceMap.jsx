import { useMemo, useState } from "react";

const nodes = [
  { id: "air", label: "Air & Health", desc: "Aerosols, smoke, and pollutants move across borders and affect health, labor, and policy." },
  { id: "water", label: "Water & Watersheds", desc: "Rivers, aquifers, and coastlines connect upstream land use to downstream outcomes." },
  { id: "food", label: "Food & Trade", desc: "Climate + water + soil + transport create a global food network where shocks ripple quickly." },
  { id: "energy", label: "Energy & Industry", desc: "Power generation and transportation influence air quality, emissions, and economic stability." },
  { id: "biodiversity", label: "Biodiversity", desc: "Pollinators, forests, reefs, and soil life support resilience; loss increases risk everywhere." },
  { id: "materials", label: "Materials & Waste", desc: "Plastics and products circulate globally; leakage becomes shared cleanup and ecosystem damage." },
];

const links = [
  ["air","climate"], ["water","food"], ["materials","water"], ["energy","air"], ["biodiversity","food"], ["energy","materials"],
];

export default function InterdependenceMap(){
  const [active, setActive] = useState(nodes[0]);

  const layout = useMemo(() => {
    const center = { x: 260, y: 220 };
    const r = 160;
    return nodes.map((n, i) => {
      const ang = (Math.PI * 2 * i) / nodes.length - Math.PI/2;
      return { ...n, x: center.x + r*Math.cos(ang), y: center.y + r*Math.sin(ang) };
    });
  }, []);

  const get = (id) => layout.find(n => n.id === id);

  return (
    <div className="row g-3 my-4">
      <div className="col-lg-6">
        <div className="card-soft p-3 reveal">
          <h3 className="h5 fw-bold mb-2">Interactive Systems Map</h3>
          <p className="small-muted mb-3">
            Click a node to see how one system connects to others!
          </p>

          <div className="d-flex justify-content-center">
            <svg width="520" height="440" role="img" aria-label="Interdependence map">
              <defs>
                <filter id="shadow" x="-20%" y="-20%" width="140%" height="140%">
                  <feDropShadow dx="0" dy="6" stdDeviation="6" floodColor="rgba(20,32,22,.20)" />
                </filter>
              </defs>

              {/* Links (simple decorative connections) */}
              {links.map(([a,b], idx) => {
                const A = get(a);
                const B = get(b) || { x: 260, y: 220 };
                if(!A) return null;
                return (
                  <line key={idx} x1={A.x} y1={A.y} x2={B.x} y2={B.y} stroke="rgba(36,59,42,.20)" strokeWidth="3" />
                );
              })}

              {/* Center node */}
              <g>
                <circle cx="260" cy="220" r="54" fill="rgba(201,162,39,.22)" stroke="rgba(201,162,39,.35)" strokeWidth="2" filter="url(#shadow)" />
                <text x="260" y="214" textAnchor="middle" fontSize="14" fill="#243b2a" fontWeight="800">Climate</text>
                <text x="260" y="234" textAnchor="middle" fontSize="12" fill="#243b2a">Feedback</text>
              </g>

              {/* Outer nodes */}
              {layout.map(n => (
                <g key={n.id} onClick={() => setActive(n)} style={{ cursor: "pointer" }}>
                  <circle cx={n.x} cy={n.y} r="44"
                    fill={active?.id === n.id ? "rgba(47,95,115,.22)" : "rgba(90,125,78,.18)"}
                    stroke="rgba(36,59,42,.22)" strokeWidth="2" filter="url(#shadow)" />
                  <text x={n.x} y={n.y} textAnchor="middle" fontSize="12" fill="#243b2a" fontWeight="800">{n.label}</text>
                </g>
              ))}
            </svg>
          </div>
        </div>
      </div>

      <div className="col-lg-6">
        <div className="card-soft p-4 reveal h-100">
          <h3 className="h5 fw-bold mb-2">{active.label}</h3>
          <p className="mb-3">{active.desc}</p>
          <img className="img-fluid rounded-4 mt-2" src="/images/pexels-ron-lach-9035237.jpg" alt="childern holding sighs that say love and save the earth" />
        </div>
      </div>
    </div>
  );
}
