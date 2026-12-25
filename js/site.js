/* Fruta Puta — site behaviour */
(function () {
  const P = (window.PROJECTS || []).slice();
  const C = window.FP_CONTACT || {};
  const root = document.documentElement;
  const isVideo = (src) => /\.(mp4|webm|mov)$/i.test(src);
  const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  const media = (src, alt, cls, poster) =>
    isVideo(src)
      ? `<video src="${esc(src)}" autoplay muted loop playsinline preload="metadata" ${poster ? `poster="${esc(poster)}"` : ""} ${cls ? `class="${cls}"` : ""}></video>`
      : `<img src="${esc(src)}" alt="${esc(alt)}" loading="lazy" ${cls ? `class="${cls}"` : ""}/>`;
  const href = (p) => "/projects/" + encodeURIComponent(p.page || p.slug);
  const byDateDesc = (a, b) => b.year - a.year || (b.month || 0) - (a.month || 0);
  P.sort(byDateDesc);

  // colour-on-colour pairs [background, type], one per project unless a project sets `theme`
  const THEMES = [
    ["#2c6a67", "#ecb19f"], // teal / peach
    ["#e7bd44", "#2e2525"], // mustard / ink
    ["#ecb19f", "#2c6a67"], // peach / teal
    ["#2e2525", "#fe7359"], // ink / coral
    ["#beb939", "#2e2525"], // chartreuse / ink
    ["#ce8c90", "#2e2525"], // rose / ink
    ["#d67e37", "#2e2525"], // papaya / ink
  ];
  const setTheme = (bg, fg) => { root.style.setProperty("--bg", bg); root.style.setProperty("--fg", fg); };

  document.querySelectorAll("[data-year]").forEach((el) => (el.textContent = new Date().getFullYear()));
  document.querySelectorAll("[data-email]").forEach((el) => {
    el.href = "/go/email/"; // counted as an email click, then opens the email app
    if (!el.textContent.trim()) el.textContent = C.email;
  });

  // footer socials come from FP_CONTACT.socials in projects.js
  if (C.socials) document.querySelectorAll("[data-socials]").forEach((el) => {
    el.innerHTML = C.socials.map(([name, url]) => `<a href="${esc(url)}" target="_blank" rel="noopener">${esc(name)}</a>`).join(" &nbsp;·&nbsp; ");
  });

  // every page's top bar: the name reads FRUTAPUTA in Sud
  document.querySelectorAll(".nav .brand").forEach((b) => { b.textContent = "FRUTAPUTA"; b.setAttribute("aria-label", "Fruta Puta, home"); });
  // every page's top bar: the Work Together link becomes the "I wanna collaborate" button
  document.querySelectorAll('.nav a[href$="work-together.html"], .nav a[href$="#collab"]').forEach((a) => {
    if (!a.classList.contains("nav-cta")) { a.classList.add("nav-cta"); a.textContent = "I wanna collaborate"; }
    const li = a.closest("li"); if (li && li.parentElement) li.parentElement.appendChild(li); // button goes last
  });

  // "Email me" is counted as an enquiry (/go/enquiry/), then opens an email with the subject filled in
  const collabBtn = document.getElementById("collab-email");
  if (collabBtn) collabBtn.addEventListener("click", () => {
    try { sessionStorage.setItem("fp-mailto", "mailto:" + (C.email || "vivafrutaputa@gmail.com") + "?subject=" + encodeURIComponent("I wanna collaborate")); } catch (e) {}
  });

  const splashWrap = document.querySelector(".splash-wrap");
  const nav = document.querySelector(".nav");
  function navTone() {
    if (!nav) return;
    const over = Array.from(document.querySelectorAll("[data-dark]")).some((z) => {
      const r = z.getBoundingClientRect();
      return r.top <= 30 && r.bottom >= 30;
    });
    nav.classList.toggle("on-dark", over);
    // the four-corner labels only show on the opening screen
    nav.classList.toggle("hide-corners", !(splashWrap && splashWrap.getBoundingClientRect().bottom > window.innerHeight * 1.05));
  }

  /* ---------- homepage ---------- */
  if (splashWrap) {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const heroVid = splashWrap.querySelector(".hero-video");
    const HERO_TRAVEL = 2; // screens of scroll for the video to leave; .hero height = (1 + HERO_TRAVEL) × 100vh
    const ctaLayer = document.querySelector(".cta-layer");
    const work = document.getElementById("work");
    // Scroll 0 → one screen: the video slides down and off the bottom, uncovering the big "Let's collaborate".
    // After that the page scrolls normally and the project tiles pass over and under the words.
    function onScroll() {
      const h = window.innerHeight;
      // the video is "heavy": it takes 2 screens of scrolling to leave, and starts slow (ease-in), like it has weight
      const t = Math.min(1, Math.max(0, window.scrollY / (h * HERO_TRAVEL)));
      const e = reduce ? (t > 0.5 ? 1 : 0) : Math.pow(t, 1.8);
      if (heroVid) heroVid.style.setProperty("--y", e * h * 1.02 + "px");
      if (ctaLayer && work) ctaLayer.classList.toggle("gone", work.getBoundingClientRect().bottom < h * 0.9);
      if (nav) nav.classList.toggle("solid", t >= 1);
    }
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    onScroll();

    // each loop's own shape (width/height), so a tile is sized like its video and nothing jumps on hover.
    // Regenerate with ffprobe when a loop is added: video/loops/<slug>.mp4
    const LOOP_RATIO = {"video/loops/virgen-1.mp4": "540/720", "video/loops/virgen-2.mp4": "540/720", "video/loops/virgen-3.mp4": "540/720", "video/loops/virgen-4.mp4": "540/720", "video/loops/hanukkah-animation.mp4": "800/1000", "video/loops/a-namoradeira.mp4": "1440/1080", "video/loops/alimentacion-mural.mp4": "960/644", "video/loops/alimentacion-screen-print.mp4": "960/720", "video/loops/belen-fernandez.mp4": "864/1080", "video/loops/belen-lopez-mural.mp4": "960/540", "video/loops/eleanor-tiles.mp4": "608/1080", "video/loops/fruta-puta-nightstand.mp4": "960/540", "video/loops/funfun-mural.mp4": "960/540", "video/loops/gallery-event.mp4": "960/720", "video/loops/gift-for-mitch-and-sara.mp4": "960/540", "video/loops/hola-vecinas-hands.mp4": "960/960", "video/loops/hola-vecinas.mp4": "960/540", "video/loops/marta-madrid-stencil.mp4": "608/1080", "video/loops/pinta-malasana-2026.mp4": "720/960", "video/loops/pinta-malasana.mp4": "810/1080", "video/loops/rotating-vase.mp4": "960/1200", "video/loops/san-gines-tiles.mp4": "1080/1080", "video/loops/sao-paulo-mural.mp4": "768/960", "video/loops/shiela.mp4": "720/900", "video/loops/stickers.mp4": "810/1080", "video/loops/tantas.mp4": "960/648", "video/loops/the-dollies.mp4": "960/648", "video/loops/tikva-in-rotation.mp4": "676/1080", "video/loops/tikva-table.mp4": "668/1080", "video/loops/tikva-tiles.mp4": "908/1080"};
    // index: a masonry cascade of covers; hovering a tile plays the project's loop if it has one
    const list = document.getElementById("index");
    const render = (order) => {
      const items = P.filter((p) => !p.noGrid).concat(window.GRID_EXTRAS || []).sort(order === "asc" ? (a, b) => -byDateDesc(a, b) : byDateDesc);
      list.innerHTML = items
        .map((p) => {
          const im = p.thumb || p.cover;
          const pic = im && !isVideo(im)
            ? `<img src="${esc(im)}" alt="${esc(p.title)}" loading="lazy" decoding="async"/>`
            : p.cover ? media(p.cover, p.title) : `<div class="soon-card"><span class="paren">Coming soon</span></div>`;
          const ratio = !p.thumb && p.loop && LOOP_RATIO[p.loop]; // a hand-made thumb keeps its own shape; the loop fills it on hover
          return `<div class="m-item"><a href="${esc(p.link || href(p))}"${p.loop ? ` data-loop="${esc(p.loop)}"` : ""}>
            <span class="m-media${ratio ? " fixed" : ""}"${ratio ? ` style="aspect-ratio:${ratio}"` : ""}>${pic}<span class="m-cap micro"><span class="m-t">${esc(p.title)}${p.soon ? ` <span class="soon-tag">( Soon )</span>` : ""}</span><span class="yr">${p.year}</span></span></span></a></div>`;
        })
        .join("");
      layout();
      const canHover = window.matchMedia("(hover: hover)").matches && !reduce;
      if (!canHover) return;
      list.querySelectorAll("a[data-loop]").forEach((a) => {
        const box = a.querySelector(".m-media");
        let v = null;
        a.addEventListener("mouseenter", () => {
          if (!v) {
            v = document.createElement("video");
            Object.assign(v, { src: a.dataset.loop, muted: true, loop: true, playsInline: true, preload: "auto" });
            v.setAttribute("muted", ""); v.setAttribute("aria-hidden", "true"); v.className = "m-loop";
            box.appendChild(v);
          }
          v.currentTime = 0;
          const go = v.play(); if (go && go.catch) go.catch(() => {});
          a.classList.add("playing");
        });
        a.addEventListener("mouseleave", () => { a.classList.remove("playing"); if (v) v.pause(); });
      });
    };
    // deal tiles into columns left to right, so newest-first reads across the top row
    let cols = 0;
    const colCount = () => { const w = window.innerWidth; return w < 760 ? 1 : w < 1100 ? 2 : 3; };
    function layout() {
      const n = colCount();
      const tiles = [...list.querySelectorAll(".m-item")];
      if (n === cols && list.children.length === n && list.firstElementChild.classList.contains("m-col")) return;
      cols = n;
      const columns = Array.from({ length: n }, () => { const c = document.createElement("div"); c.className = "m-col"; return c; });
      tiles.forEach((t, i) => { t.classList.toggle("over", [0, 2, 3].includes(i % 5)); columns[i % n].appendChild(t); });
      list.replaceChildren(...columns);
    }
    window.addEventListener("resize", () => { if (colCount() !== cols) layout(); });
    document.querySelectorAll(".order button").forEach((b) =>
      b.addEventListener("click", () => {
        document.querySelectorAll(".order button").forEach((x) => x.setAttribute("aria-pressed", x === b));
        cols = 0; render(b.dataset.order);
      })
    );
    render("desc");
  }

  /* ---------- project page ---------- */
  const proj = document.getElementById("project");
  if (proj) {
    const draw = () => {
      // each project has its own page (projects/<page>.html, built by tools/build-pages.js) that names it in data-slug.
      // old links (project.html#<slug> or ?p=<slug>) forward to that page.
      const slug = proj.dataset.slug || new URLSearchParams(location.search).get("p") || decodeURIComponent(location.hash.slice(1));
      const i = P.findIndex((p) => p.slug === slug || p.page === slug);
      if (!proj.dataset.slug && i >= 0 && P[i].page) { location.replace(href(P[i])); return; }
      window.scrollTo(0, 0);
      if (i < 0) {
        setTheme("#2e2525", "#fe7359");
        proj.innerHTML = `<div class="p-head"><h1 class="giant">Lost</h1></div><p class="micro"><a href="index.html#work">( Back to all work )</a></p>`;
        return;
      }
      const p = P[i];
      const th = p.theme || THEMES[i % THEMES.length];
      setTheme(th[0], th[1]);
      document.title = `${p.title} — Fruta Puta`;
      if (window.fpTrack) fpTrack("view_project", { project: p.slug, page_title: document.title });
      const newer = P[i - 1], older = P[i + 1];
      const meta = [["Year", p.year], ["Place", p.place], ["Type", p.type], ["Client", p.client]]
        .filter((m) => m[1])
        .map((m) => `<div class="micro">${m[0]}<div class="v">${esc(m[1])}</div></div>`)
        .join("");
      // order on every project page: video first (the full film if it's on YouTube, else the loop), then the image gallery.
      // the gallery mirrors the static Instagram posts (and feeds Pinterest), so it holds images only.
      const items = (p.media || [p.cover]).filter((m, k, a) => m && !/\.mp4$/i.test(m) && a.indexOf(m) === k);
      const n = items.length;
      const yt = p.youtube
        ? `<div class="film"><iframe src="https://www.youtube-nocookie.com/embed/${encodeURIComponent(p.youtube)}?rel=0" title="${esc(p.title)} — film" loading="lazy" allow="encrypted-media; picture-in-picture; fullscreen" allowfullscreen></iframe><p class="micro">( Full film )</p></div>`
        : p.loop
        ? `<div class="film">${media(p.loop, p.title, "", p.cover)}</div>`
        : "";
      proj.innerHTML = `
        <div class="p-head">
          <p class="micro"><a href="index.html#work">( All work )</a> &nbsp; ${String(P.length - i).padStart(2, "0")} / ${String(P.length).padStart(2, "0")}</p>
          <h1 class="giant">${esc(p.title)}</h1>
          <div class="p-meta">${meta}</div>
        </div>
        ${(p.description || []).length ? `<div class="p-desc just">${p.description.map((d) => `<p>${esc(d)}</p>`).join("")}</div>` : ""}
        ${yt}
        ${(p.films || []).length ? `<div class="films">${p.films.map((f) => `<figure class="film-file"><video src="/${esc(f.src)}" ${f.poster ? `poster="/${esc(f.poster)}"` : ""} controls playsinline preload="none"></video><figcaption class="micro">${esc(f.title)} — film</figcaption></figure>`).join("")}</div>` : ""}
        ${!items.length && !yt && !(p.films || []).length ? `<div class="soon-block"><p class="giant">Coming<br />soon</p><p class="micro">Photos and film from this project are on their way.</p></div>` : ""}
        <div class="gallery">${items
          .map((m, k) => `<figure>${media(m, p.title, "", m === p.loop ? p.cover : "")}<figcaption class="micro"><span>${esc(p.title)}</span><span>${k + 1} / ${n}</span></figcaption></figure>`)
          .join("")}</div>
        <nav class="pager micro">
          ${older ? `<a href="${href(older)}">Earlier · ${older.year}<span class="t">${esc(older.title)}</span></a>` : ""}
          ${newer ? `<a class="next" href="${href(newer)}">Later · ${newer.year}<span class="t">${esc(newer.title)}</span></a>` : ""}
        </nav>`;
      proj.querySelectorAll(".gallery img, .gallery video").forEach((el) => {
        const tag = () => {
          const w = el.naturalWidth || el.videoWidth, h = el.naturalHeight || el.videoHeight;
          if (!w || !h) return;
          el.parentElement.classList.toggle("tall", h > w * 1.15);
          el.parentElement.classList.toggle("wide", w > h * 1.3);
        };
        el.addEventListener("load", tag);
        el.addEventListener("loadedmetadata", tag);
      });
    };
    if (!proj.dataset.slug) window.addEventListener("hashchange", draw);
    draw();
  }

  /* ---------- work together form (opens an email, no server needed) ---------- */
  const form = document.querySelector("form.enquiry");
  if (form) {
    form.addEventListener("submit", (e) => {
      e.preventDefault();
      const f = new FormData(form);
      if (window.fpTrack) fpTrack("generate_lead", { project_type: f.get("type"), budget: f.get("budget") });
      const subject = `Project enquiry: ${f.get("type") || "New project"} — ${f.get("name") || ""}`;
      const body = ["Name: " + f.get("name"), "Email: " + f.get("email"), "Project: " + f.get("type"), "Location: " + f.get("location"),
        "Timing: " + f.get("timing"), "Budget: " + f.get("budget"), "", f.get("message")].join("\n");
      const url = `mailto:${C.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
      try { sessionStorage.setItem("fp-mailto", url); location.href = "/go/enquiry/"; } // counted as an enquiry, then opens the email
      catch (err) { location.href = url; }
    });
  }

  window.addEventListener("scroll", navTone, { passive: true });
  navTone();
})();
