/* Renders the page from CONTENT (js/content.js) and handles the language switch. */
(function () {
  "use strict";

  const C = CONTENT;
  let lang = "en";
  let openDetailId = null;

  /* ---------- helpers ---------- */
  const $ = (sel) => document.querySelector(sel);
  const t = (v) => (v && typeof v === "object" && !Array.isArray(v) ? (v[lang] ?? v.en) : v);
  const get = (path) => path.split(".").reduce((o, k) => (o ? o[k] : undefined), C.ui);
  const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  // Lets code-like words such as task_delay() show in the mono face
  const rich = (s) => esc(s).replace(/\b([a-z_]+\(\))/g, "<code>$1</code>");
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  function storeLang(l) { try { localStorage.setItem("lang", l); } catch (e) { /* storage unavailable */ } }
  function readLang() {
    const q = new URLSearchParams(location.search).get("lang");
    if (q === "de" || q === "en") return q;
    try { const s = localStorage.getItem("lang"); if (s === "de" || s === "en") return s; } catch (e) { /* ignore */ }
    return "en";
  }

  /* ---------- static UI strings ---------- */
  function renderUI() {
    document.documentElement.lang = lang;
    document.querySelectorAll("[data-ui]").forEach((el) => {
      const v = get(el.dataset.ui);
      if (v !== undefined) el.textContent = t(v);
    });
    document.querySelectorAll("[data-lang]").forEach((b) => b.setAttribute("aria-pressed", String(b.dataset.lang === lang)));
    $(".skip").textContent = lang === "de" ? "Zum Inhalt springen" : "Skip to content";
  }

  /* ---------- sections ---------- */
  function renderHero() {
    $("#hero-intro").textContent = t(C.hero.intro);
    $("#email-btn").href = "mailto:" + C.meta.email;
    $("#linkedin-btn").href = C.meta.links.linkedin;
  }

  function renderAbout() {
    $("#about-body").innerHTML = C.about.map((p) => `<p>${esc(t(p))}</p>`).join("");
  }

  const VISIBLE_POINTS = 4;
  function renderExperience() {
    $("#timeline").innerHTML = C.experience.map((job, i) => {
      const pts = job.points.map((p, j) =>
        `<li${j >= VISIBLE_POINTS ? ' class="extra"' : ""}>${esc(t(p))}</li>`).join("");
      const more = job.points.length > VISIBLE_POINTS
        ? `<button type="button" class="more" aria-expanded="false" aria-controls="pts-${i}" data-n="${job.points.length}">${esc(t(C.ui.showAll).replace("{n}", job.points.length))}</button>`
        : "";
      return `
        <li class="job">
          <p class="job-dates">${esc(t(job.dates))}</p>
          <div class="job-body">
            <h3 class="job-role">${esc(t(job.role))}</h3>
            <p class="job-company">${esc(job.company)}, ${esc(job.place)}</p>
            ${job.context ? `<p class="job-context">${esc(t(job.context))}</p>` : ""}
            <ul class="points collapsed" id="pts-${i}">${pts}</ul>
            ${more}
          </div>
        </li>`;
    }).join("");
  }

  function renderProjects() {
    $("#featured").innerHTML = C.featured.map((p) => `
      <article class="project ch-${p.channel}">
        <p class="project-platform">${esc(t(p.platform))}</p>
        <h4 class="project-title">${esc(t(p.title))}</h4>
        <p class="project-summary">${esc(t(p.summary))}</p>
        <p class="project-tags">${p.tags.map(esc).join(", ")}</p>
        <button type="button" class="link-btn" data-open="${p.id}">${esc(t(C.ui.readMore))}</button>
      </article>`).join("");

    $("#builds").innerHTML = C.builds.map((b) => `
      <li>
        <a href="${b.url}" target="_blank" rel="noopener">${esc(t(b.title))}</a>
        <p>${esc(t(b.text))}</p>
      </li>`).join("");
  }

  function renderSkills() {
    $("#skills-list").innerHTML = C.skills.map((s) =>
      `<div class="skill-row"><dt>${esc(t(s.group))}</dt><dd>${esc(t(s.items))}</dd></div>`).join("");
  }

  function renderEducation() {
    $("#education-list").innerHTML = C.education.map((e) => {
      const ref = C.featured.find((f) => f.id === e.thesisRef);
      const thesis = ref ? `
        <p class="edu-thesis">${esc(t(e.thesisLabel || C.ui.thesis))}:
          <button type="button" class="link-btn inline" data-open="${ref.id}">${esc(t(ref.thesisTitle || ref.title))}</button>
        </p>` : "";
      return `
        <article class="edu">
          <p class="edu-dates">${esc(t(e.dates))}</p>
          <div>
            <h3 class="edu-degree">${esc(t(e.degree))}</h3>
            <p class="edu-school">${esc(t(e.school))}</p>
            ${thesis}
          </div>
        </article>`;
    }).join("");

    $("#cert-list").innerHTML = C.certifications.map((c) => `<li>${esc(t(c))}</li>`).join("");
    $("#lang-list").innerHTML = C.languages.map((l) =>
      `<li><span>${esc(t(l.name))}</span> <span class="level">${esc(t(l.level))}</span></li>`).join("");
    $("#activity-list").innerHTML = C.activities.map((a) => `<li>${esc(t(a))}</li>`).join("");
  }

  function renderContact() {
    $("#contact-text").textContent = t(C.contact.text);
    const mail = $("#contact-email");
    mail.href = "mailto:" + C.meta.email;
    mail.textContent = C.meta.email;
    const L = C.meta.links;
    $("#contact-links").innerHTML = [
      ["LinkedIn", L.linkedin],
      ["Hackaday", L.hackaday],
      ["YouTube", L.youtube]
    ].map(([n, u]) => `<li><a href="${u}" target="_blank" rel="noopener">${n}</a></li>`).join("")
      + `<li>${esc(t(C.meta.location))}</li>`;
    $("#year").textContent = new Date().getFullYear();
  }

  /* ---------- project detail dialog ---------- */
  const dialog = $("#detail");

  function detailHTML(p) {
    const video = p.video ? `
      <div class="video">
        <iframe src="https://www.youtube-nocookie.com/embed/${p.video}" title="${esc(t(C.ui.watchVideo))}: ${esc(t(p.title))}"
          loading="lazy" allow="accelerometer; encrypted-media; gyroscope; picture-in-picture; fullscreen" referrerpolicy="strict-origin-when-cross-origin"></iframe>
      </div>` : "";
    const thesis = p.thesisTitle ? `<p class="detail-thesis">${esc(t(C.ui.thesis))}: <em>${esc(t(p.thesisTitle))}</em></p>` : "";
    const links = p.hackaday ? `<p class="detail-links"><a href="${p.hackaday}" target="_blank" rel="noopener">${esc(t(C.ui.onHackaday))}</a></p>` : "";
    return `
      <p class="project-platform">${esc(t(p.platform))}</p>
      <h2 id="detail-title" class="detail-title">${esc(t(p.title))}</h2>
      <p class="detail-summary">${esc(t(p.summary))}</p>
      ${thesis}
      <ul class="points">${p.details.map((d) => `<li>${rich(t(d))}</li>`).join("")}</ul>
      <p class="project-tags">${p.tags.map(esc).join(", ")}</p>
      ${video}
      ${links}`;
  }

  function openDetail(id) {
    const p = C.featured.find((f) => f.id === id);
    if (!p) return;
    openDetailId = id;
    dialog.className = "detail ch-" + p.channel;
    $("#detail-body").innerHTML = detailHTML(p);
    if (!dialog.open) dialog.showModal();
    dialog.querySelector(".detail-inner").scrollTop = 0;
  }

  function closeDetail() { dialog.close(); }
  dialog.addEventListener("close", () => { openDetailId = null; $("#detail-body").innerHTML = ""; });
  dialog.addEventListener("click", (e) => { if (e.target === dialog) closeDetail(); });
  $("#detail-close").addEventListener("click", closeDetail);

  /* ---------- logic analyzer trace (hero) ---------- */
  const SVGNS = "http://www.w3.org/2000/svg";
  let traceAnim = null;

  // Small deterministic pseudo-random generator so the trace looks the same on every visit
  function lfsr(seed) {
    let s = seed;
    return () => { s ^= s << 13; s ^= s >>> 17; s ^= s << 5; return (s >>> 0) & 1; };
  }

  // Turns a list of [t0, t1, level] segments into an SVG path
  function segsToPath(segs, x, yHi, yLo) {
    let d = "";
    segs.forEach(([t0, t1, lv], i) => {
      const y = lv ? yHi : yLo;
      d += i === 0 ? `M${x(t0)},${y}` : `V${y}`;
      d += `H${x(t1)}`;
    });
    return d;
  }

  function buildTrace(animate) {
    const host = $("#analyzer");
    const W = host.clientWidth;
    if (!W) return;
    const narrow = W < 560;
    const labelW = narrow ? 40 : 64;
    const text = t(C.ui.uartGreeting);
    const chars = [...text];

    // Time axis in "bit units"
    const lead = 3, gap = 1, tail = 3;
    const T = lead + chars.length * (10 + gap) + tail;
    const plotW = W - labelW - 12;
    const bw = plotW / T;
    const x = (u) => labelW + u * bw;

    const rowH = narrow ? 38 : 44;
    const annoH = narrow ? 15 : 17;
    const trH = narrow ? 14 : 16;
    const H = rowH * 4 + 10;

    const svg = document.createElementNS(SVGNS, "svg");
    svg.setAttribute("viewBox", `0 0 ${W} ${H}`);
    svg.setAttribute("width", W);
    svg.setAttribute("height", H);
    svg.setAttribute("role", "img");
    svg.setAttribute("aria-label", (lang === "de" ? "Logikanalysator, UART dekodiert: " : "Logic analyzer, UART decoded: ") + text);

    let html = `<defs><clipPath id="reveal"><rect id="reveal-rect" x="0" y="0" width="${animate ? labelW : W}" height="${H}"/></clipPath></defs>`;

    // Grid
    for (let u = 0; u <= T; u += 5) {
      html += `<line class="grid${u % 10 === 0 ? " major" : ""}" x1="${x(u)}" x2="${x(u)}" y1="4" y2="${H - 4}"/>`;
    }

    const rows = [
      { name: "UART", cls: "ch-1" },
      { name: "SPI", cls: "ch-2" },
      { name: "CAN", cls: "ch-3" },
      { name: "I²C", cls: "ch-4" }
    ];

    let body = "";
    rows.forEach((r, i) => {
      const top = 6 + i * rowH;
      const yHi = top + annoH + 2;
      const yLo = yHi + trH;
      html += `<text class="ch-label ${r.cls}" x="${narrow ? 4 : 10}" y="${yLo - 2}">${r.name}</text>`;
      r.yHi = yHi; r.yLo = yLo; r.top = top;
    });

    // UART: idle high, start bit, 8 data bits LSB first, stop bit
    {
      const r = rows[0];
      const segs = [[0, lead, 1]];
      let u = lead;
      const decode = [];
      chars.forEach((ch) => {
        const code = ch.charCodeAt(0) & 0xff;
        decode.push([u, u + 10, ch]);
        segs.push([u, u + 1, 0]);
        for (let b = 0; b < 8; b++) segs.push([u + 1 + b, u + 2 + b, (code >> b) & 1]);
        segs.push([u + 9, u + 10 + gap, 1]);
        u += 10 + gap;
      });
      segs.push([u, T, 1]);
      body += `<path class="wave ch-1" d="${segsToPath(segs, x, r.yHi, r.yLo)}"/>`;
      decode.forEach(([u0, u1, ch], k) => {
        const bx = x(u0) + 1, bwid = x(u1) - x(u0) - 2;
        const label = ch === " " ? "␣" : ch;
        body += `<g class="dec ch-1" data-x="${x(u0)}" style="--k:${k}">
          <rect x="${bx}" y="${r.top}" width="${bwid}" height="${annoH}" rx="3"/>
          <text x="${bx + bwid / 2}" y="${r.top + annoH - (narrow ? 4 : 4.5)}">${esc(label)}</text></g>`;
      });
    }

    // SPI clock: idle low, bursts of 8 clocks
    {
      const r = rows[1];
      const segs = [];
      let u = 0;
      const burstLen = 8;
      const starts = [];
      for (let s = lead + 2; s + burstLen < T - 2; s += 22) starts.push(s);
      starts.forEach((s) => {
        if (s > u) segs.push([u, s, 0]);
        for (let c = 0; c < burstLen; c++) { segs.push([s + c, s + c + 0.5, 1]); segs.push([s + c + 0.5, s + c + 1, 0]); }
        u = s + burstLen;
      });
      segs.push([u, T, 0]);
      body += `<path class="wave ch-2" d="${segsToPath(segs, x, r.yHi, r.yLo)}"/>`;
    }

    // CAN: one extended frame, recessive (high) when idle
    {
      const r = rows[2];
      const rnd = lfsr(0x1f2e3d);
      const f0 = lead + 6, idEnd = f0 + 1 + 32, dlcEnd = idEnd + 6, f1 = Math.min(T - 6, dlcEnd + 64);
      const segs = [[0, f0, 1], [f0, f0 + 1, 0]];
      // ID 0x18FEF100 bits (29-bit J1939 ID), then filler bits
      const id = 0x18fef100;
      for (let b = 0; b < 29; b++) segs.push([f0 + 1 + b, f0 + 2 + b, (id >>> (28 - b)) & 1]);
      for (let u = f0 + 30; u < f1; u++) segs.push([u, u + 1, rnd()]);
      segs.push([f1, T, 1]);
      body += `<path class="wave ch-3" d="${segsToPath(segs, x, r.yHi, r.yLo)}"/>`;
      const boxes = [
        [f0 + 1, idEnd, "ID 0x18FEF100", "ID"],
        [idEnd, dlcEnd, "DLC 8", "8"],
        [dlcEnd, f1, "DATA 8 bytes", "DATA"]
      ];
      boxes.forEach(([a, b, long, short], k) => {
        const bx = x(a) + 1, bwid = x(b) - x(a) - 2;
        const charW = narrow ? 6.2 : 7;
        const label = long.length * charW + 8 < bwid ? long : (short.length * charW + 6 < bwid ? short : "");
        body += `<g class="dec ch-3" data-x="${x(a)}" style="--k:${k}">
          <rect x="${bx}" y="${r.top}" width="${bwid}" height="${annoH}" rx="3"/>
          ${label ? `<text x="${bx + bwid / 2}" y="${r.top + annoH - (narrow ? 4 : 4.5)}">${label}</text>` : ""}</g>`;
      });
    }

    // I2C SDA: two short transactions
    {
      const r = rows[3];
      const rnd = lfsr(0x77aa11);
      const segs = [];
      let u = 0;
      const txs = [[lead + 12, 36], [Math.round(T * 0.6), 30]];
      txs.forEach(([s, len]) => {
        if (s + len > T - 1) return;
        segs.push([u, s, 1]);
        for (let k = 0; k < len; k += 2) segs.push([s + k, s + k + 2, k === 0 ? 0 : rnd()]);
        u = s + len;
      });
      segs.push([u, T, 1]);
      body += `<path class="wave ch-4" d="${segsToPath(segs, x, r.yHi, r.yLo)}"/>`;
    }

    html += `<g clip-path="url(#reveal)">${body}</g>`;
    html += `<line id="cursor" class="cursor" x1="${labelW}" x2="${labelW}" y1="2" y2="${H - 2}" style="opacity:${animate ? 1 : 0}"/>`;
    svg.innerHTML = html;
    host.replaceChildren(svg);

    if (traceAnim) cancelAnimationFrame(traceAnim);
    if (!animate) return;

    // One capture sweep from left to right
    const rect = svg.querySelector("#reveal-rect");
    const cursor = svg.querySelector("#cursor");
    const decs = [...svg.querySelectorAll(".dec")];
    decs.forEach((d) => d.classList.add("pending"));
    const dur = 1900;
    let start = null;
    const step = (ts) => {
      if (start === null) start = ts;
      const p = Math.min(1, (ts - start) / dur);
      const e = 1 - Math.pow(1 - p, 2);
      const cx = labelW + (W - labelW) * e;
      rect.setAttribute("width", cx);
      cursor.setAttribute("x1", cx); cursor.setAttribute("x2", cx);
      decs.forEach((d) => { if (+d.dataset.x < cx - 4) d.classList.remove("pending"); });
      if (p < 1) traceAnim = requestAnimationFrame(step);
      else cursor.style.opacity = 0;
    };
    traceAnim = requestAnimationFrame(step);
  }

  /* ---------- render all ---------- */
  function renderAll(animateTrace) {
    renderUI();
    renderHero();
    renderAbout();
    renderExperience();
    renderProjects();
    renderSkills();
    renderEducation();
    renderContact();
    buildTrace(animateTrace);
    if (openDetailId) openDetail(openDetailId);
  }

  /* ---------- events ---------- */
  document.addEventListener("click", (e) => {
    const langBtn = e.target.closest("[data-lang]");
    if (langBtn && langBtn.dataset.lang !== lang) {
      lang = langBtn.dataset.lang;
      storeLang(lang);
      renderAll(false);
      return;
    }
    const opener = e.target.closest("[data-open]");
    if (opener) { openDetail(opener.dataset.open); return; }
    const more = e.target.closest(".more");
    if (more) {
      const list = document.getElementById(more.getAttribute("aria-controls"));
      const expanded = more.getAttribute("aria-expanded") === "true";
      list.classList.toggle("collapsed", expanded);
      more.setAttribute("aria-expanded", String(!expanded));
      more.textContent = expanded ? t(C.ui.showAll).replace("{n}", more.dataset.n) : t(C.ui.showLess);
    }
  });

  let resizeTimer;
  let lastW = 0;
  window.addEventListener("resize", () => {
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(() => {
      const w = $("#analyzer").clientWidth;
      if (w !== lastW) { lastW = w; buildTrace(false); }
    }, 150);
  });

  lang = readLang();
  renderAll(!reducedMotion);
  lastW = $("#analyzer").clientWidth;
})();
