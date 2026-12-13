/* Temporary design switcher bar shown on every page while choosing a design.
   Remove this file and its <script> tags once a design is picked. */
(function () {
  const me = document.currentScript;
  const root = new URL("..", me.src); // website root (this file lives in /designs/)
  const designs = [
    ["1", "Logic analyzer", "index.html"],
    ["2", "Datasheet", "designs/datasheet/index.html"],
    ["3", "Boot console", "designs/console/index.html"],
    ["4", "Circuit board", "designs/pcb/index.html"],
    ["5", "Lab notebook", "designs/notebook/index.html"]
  ];
  const here = location.pathname.replace(/index\.html$/, "");
  const isCurrent = (path) => new URL(path, root).pathname.replace(/index\.html$/, "") === here;

  const css = `
    .dsw { position: fixed; left: 50%; bottom: 14px; transform: translateX(-50%); z-index: 9999;
      display: flex; align-items: center; gap: 4px; padding: 5px 6px 5px 14px;
      background: rgba(20, 24, 30, .92); color: #fff; border-radius: 999px;
      font: 500 13px/1 system-ui, -apple-system, "Segoe UI", sans-serif;
      box-shadow: 0 6px 24px rgba(0,0,0,.28); backdrop-filter: blur(6px); max-width: calc(100% - 20px); }
    .dsw span { margin-right: 6px; opacity: .75; white-space: nowrap; }
    .dsw a { color: #fff; text-decoration: none; min-width: 30px; height: 30px; display: inline-grid; place-items: center;
      border-radius: 999px; font-weight: 600; padding: 0 9px; }
    .dsw a:hover { background: rgba(255,255,255,.14); color: #fff; }
    .dsw a[aria-current="page"] { background: #fff; color: #14181E; }
    .dsw a.all { font-weight: 500; opacity: .85; white-space: nowrap; }
    .dsw a:focus-visible { outline: 2px solid #7FD1C7; outline-offset: 1px; }
    body { padding-bottom: 64px !important; }
    @media print { .dsw { display: none; } }`;
  const style = document.createElement("style");
  style.textContent = css;
  document.head.appendChild(style);

  const bar = document.createElement("nav");
  bar.className = "dsw";
  bar.setAttribute("aria-label", "Switch design");
  bar.innerHTML = `<span>Design</span>` +
    designs.map(([n, name, path]) =>
      `<a href="${new URL(path, root).href}" title="${name}"${isCurrent(path) ? ' aria-current="page"' : ""}>${n}</a>`).join("") +
    `<a class="all" href="${new URL("designs/index.html", root).href}"${isCurrent("designs/index.html") ? ' aria-current="page"' : ""}>All</a>`;

  const add = () => document.body.appendChild(bar);
  if (document.body) add(); else document.addEventListener("DOMContentLoaded", add);
})();
