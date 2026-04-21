import { useEffect } from "react";
import { setupReveal, animateCounters } from "../utils/scroll";
import { updateState } from "../utils/storage";

export default function PageShell({ routeKey, title, children }){
  useEffect(() => {
    // mark visit as completion-friendly (you can require quiz completion instead)
    updateState(s => ({ ...s, pageCompletions: { ...s.pageCompletions, [routeKey]: true }}));

    const cleanupReveal = setupReveal();
    const cleanupCounters = animateCounters();
    return () => { cleanupReveal(); cleanupCounters(); };
  }, [routeKey]);

  return (
    <div className="container">
      <div className="page-header d-flex flex-column flex-lg-row align-items-lg-center justify-content-between gap-2">
        <h2 className="fw-bold mb-0">{title}</h2>
        <span className="progress-pill">
          <span aria-hidden="true">🌿</span>
          Progress saved locally
        </span>
      </div>
      {children}
    </div>
  );
}
