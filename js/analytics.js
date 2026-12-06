/* Fruta Puta — visit counting.
   Plausible: cookie-free, counts every visit (no consent needed), loads for everyone except Niv's own devices.
   Google Analytics: uses cookies, loaded only after the visitor says yes (EU cookie rules). */
(function () {
  const PLAUSIBLE_DOMAIN = "frutaputa.com";
  const GA_ID = "G-QQQL0DKLNP";
  const KEY = "fp-consent"; // "yes" | "no"
  let choice = null;
  try {
    // Niv's own devices: open any page once with ?notrack to stop counting this browser (?track undoes it)
    const q = new URLSearchParams(location.search);
    if (q.has("notrack")) { localStorage.setItem(KEY, "owner"); localStorage.setItem("plausible_ignore", "true"); }
    if (q.has("track")) { localStorage.removeItem(KEY); localStorage.removeItem("plausible_ignore"); }
    choice = localStorage.getItem(KEY);
  } catch (e) {}

  // Plausible (cookie-free)
  window.plausible = window.plausible || function () { (window.plausible.q = window.plausible.q || []).push(arguments); };
  if (choice !== "owner") {
    const p = document.createElement("script");
    p.defer = true;
    p.setAttribute("data-domain", PLAUSIBLE_DOMAIN);
    p.src = "https://plausible.io/js/script.outbound-links.js";
    document.head.appendChild(p);
  }

  window.dataLayer = window.dataLayer || [];
  window.gtag = function () { dataLayer.push(arguments); };
  let loaded = false;

  function load() {
    if (loaded) return;
    loaded = true;
    const s = document.createElement("script");
    s.async = true;
    s.src = "https://www.googletagmanager.com/gtag/js?id=" + GA_ID;
    document.head.appendChild(s);
    gtag("js", new Date());
    gtag("config", GA_ID, { anonymize_ip: true });
  }
  // send an event (only if the visitor agreed)
  window.fpTrack = function (name, params) {
    if (choice !== "owner") plausible(name, { props: params || {} });
    if (loaded) gtag("event", name, params || {});
  };

  function banner() {
    const b = document.createElement("div");
    b.className = "consent micro";
    b.setAttribute("role", "dialog");
    b.setAttribute("aria-label", "Cookies");
    b.innerHTML =
      '<span>This site uses cookies to count visits. Nothing else.</span>' +
      '<span class="consent-actions"><button data-c="yes">Okay</button><button data-c="no">No thanks</button></span>';
    b.addEventListener("click", (e) => {
      const c = e.target.getAttribute("data-c");
      if (!c) return;
      try { localStorage.setItem(KEY, c); } catch (err) {}
      if (c === "yes") load();
      b.remove();
    });
    document.body.appendChild(b);
  }

  if (choice === "yes") load();
  else if (choice !== "no" && choice !== "owner") document.addEventListener("DOMContentLoaded", banner);

  // the clicks that matter for commissions
  document.addEventListener("click", (e) => {
    const a = e.target.closest && e.target.closest("a");
    if (!a) return;
    const href = a.getAttribute("href") || "";
    if (href.startsWith("mailto:")) fpTrack("click_email", { link_url: href });
    else if (href.includes("instagram.com")) fpTrack("click_instagram", { link_url: href });
    else if (/youtube\.com|reddit\.com|tiktok\.com|pinterest\./.test(href)) fpTrack("click_social", { link_url: href, network: (href.match(/(youtube|reddit|tiktok|pinterest)/) || [])[1] });
    else if (href.includes("work-together")) fpTrack("click_work_together");
  });
})();
