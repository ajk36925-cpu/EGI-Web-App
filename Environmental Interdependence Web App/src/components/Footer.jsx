export default function Footer(){
  return (
    <footer className="footer-ei py-5 mt-5">
      <div className="container">
        <div className="row g-4 align-items-center">
          <div className="col-md-8">
            <h2 className="h5 mb-2">Global interdependence is the mutual reliance of countries on one another for goods, services, resources, and economic stability.</h2>
            <p className="mb-0 small">
              It signifies a deeply connected world where the economic, political, and environmental actions of one nation significantly impact others, fostering cooperation but also spreading risks like economic crises or climate change.
            </p>
          </div>
          <div className="col-md-4 text-md-end">
            <p className="mb-1 small">© {new Date().getFullYear()} Environmental Interdependence</p>
            <p className="mb-0 small">Built by Amanda Konzelman</p>
          </div>
        </div>
      </div>
    </footer>
  );
}
