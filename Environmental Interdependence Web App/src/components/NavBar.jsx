import { NavLink, Link } from "react-router-dom";

const navItems = [
  { to: "/", label: "Home", end: true },
  { to: "/climate-connections", label: "Climate Connections" },
  { to: "/oceans-plastics", label: "Oceans & Plastics" },
  { to: "/biodiversity-supplychains", label: "Biodiversity & Supply Chains" },
  { to: "/food-water-systems", label: "Food & Water Systems" },
  { to: "/energy-air-quality", label: "Energy & Air Quality" },
  { to: "/case-studies", label: "Case Studies" },
  { to: "/take-action", label: "Take Action" },
];

export default function NavBar(){
  return (
    <nav className="navbar navbar-expand-lg navbar-dark navbar-ei py-3">
      <div className="container">
        <Link className="navbar-brand fw-bold" to="/">
          Environmental Interdependence
        </Link>

        <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#eiNav"
          aria-controls="eiNav" aria-expanded="false" aria-label="Toggle navigation">
          <span className="navbar-toggler-icon"></span>
        </button>

        <div className="collapse navbar-collapse" id="eiNav">
          <ul className="navbar-nav ms-auto gap-2">
            {navItems.map(item => (
              <li className="nav-item" key={item.to}>
                <NavLink
                  to={item.to}
                  end={item.end}
                  className={({isActive}) => `nav-link ${isActive ? "active" : ""}`}
                >
                  {item.label}
                </NavLink>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </nav>
  );
}
