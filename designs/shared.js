/* Small helpers shared by the design variants. Each variant defines window.render(). */
(function () {
  const C = CONTENT;
  const P = {
    C,
    lang: "en",
    t(v) { return v && typeof v === "object" && !Array.isArray(v) ? (v[P.lang] ?? v.en) : v; },
    esc(s) { return String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c])); },
    T(v) { return P.esc(P.t(v)); },
    reduced: window.matchMedia("(prefers-reduced-motion: reduce)").matches,
    first: true
  };
  try {
    const q = new URLSearchParams(location.search).get("lang");
    const s = localStorage.getItem("lang");
    P.lang = q === "de" || q === "en" ? q : (s === "de" || s === "en" ? s : "en");
  } catch (e) { /* storage unavailable */ }

  P.apply = function () {
    document.documentElement.lang = P.lang;
    document.querySelectorAll("[data-lang]").forEach((b) => b.setAttribute("aria-pressed", String(b.dataset.lang === P.lang)));
    window.render();
    P.first = false;
  };

  document.addEventListener("click", (e) => {
    const b = e.target.closest("[data-lang]");
    if (b && b.dataset.lang !== P.lang) {
      P.lang = b.dataset.lang;
      try { localStorage.setItem("lang", P.lang); } catch (err) { /* ignore */ }
      P.apply();
    }
  });

  window.P = P;
  document.addEventListener("DOMContentLoaded", P.apply);
})();
