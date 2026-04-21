export default function Hero({ title, subtitle }){
  return (
    <section className="hero bg-earth-gradient p-4 p-lg-5 mb-4">
      <div className="d-flex flex-column flex-lg-row gap-4 align-items-lg-center justify-content-between">
        <div>
          <h1 className="display-6 fw-bold mb-2">{title}</h1>
          <p className="lead mb-0">{subtitle}</p>
        </div>
        <div className="d-none d-lg-block">
          <img
            src="/images/pexels-akilmazumder-1072824.jpg"
            alt="Human holding a plant"
            style={{ width: 340, height: "auto", borderRadius: "1.25rem", border: "1px solid rgba(255,255,255,.18)" }}
          />
        </div>
      </div>
    </section>
  );
}
