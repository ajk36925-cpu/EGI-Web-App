export function setupReveal(){
  const els = Array.from(document.querySelectorAll(".reveal"));
  if(!("IntersectionObserver" in window)){
    els.forEach(el => el.classList.add("is-visible"));
    return () => {};
  }
  const io = new IntersectionObserver((entries) => {
    entries.forEach(e => {
      if(e.isIntersecting) e.target.classList.add("is-visible");
    });
  }, { threshold: 0.12 });

  els.forEach(el => io.observe(el));
  return () => io.disconnect();
}

export function animateCounters(){
  const els = Array.from(document.querySelectorAll("[data-count]"));
  const run = (el) => {
    const target = Number(el.getAttribute("data-count"));
    const isInt = Number.isInteger(target);
    const duration = 900;
    const start = performance.now();

    const tick = (t) => {
      const p = Math.min(1, (t - start) / duration);
      const v = target * p;
      el.textContent = isInt ? Math.round(v).toLocaleString() : v.toFixed(1);
      if(p < 1) requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  };

  if(!("IntersectionObserver" in window)){
    els.forEach(run);
    return () => {};
  }

  const io = new IntersectionObserver((entries) => {
    entries.forEach(e => {
      const el = e.target;
      if(e.isIntersecting && !el.dataset.done){
        el.dataset.done = "1";
        run(el);
      }
    });
  }, { threshold: 0.35 });

  els.forEach(el => io.observe(el));
  return () => io.disconnect();
}
