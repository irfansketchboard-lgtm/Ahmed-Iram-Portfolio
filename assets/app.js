(() => {
  "use strict";
  const S = window.SITE, ALL = window.PROJECTS, FILTERS = window.FILTERS;
  const $ = (s, r = document) => r.querySelector(s);
  const el = (tag, cls, html) => { const e = document.createElement(tag); if (cls) e.className = cls; if (html != null) e.innerHTML = html; return e; };
  const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const pad = (n) => String(n).padStart(2, "0");
  const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
  let motionOff = reduced;
  try { const m = localStorage.getItem("motion"); if (m) motionOff = m === "off"; } catch (e) {}

  /* ---------------- static text ---------------- */
  document.title = `${S.name}: ${S.title}`;
  $(".hero-me").textContent = S.name;
  $(".hero-intro").textContent = S.intro || S.about[0];
  $(".year").textContent = new Date().getFullYear();
  $(".ab-name").textContent = S.name;
  $(".ab-title").textContent = S.title; $(".ab-loc").textContent = S.location;
  $(".about-body").innerHTML = S.about.map((p) => `<p>${esc(p)}</p>`).join("");
  $(".offer").innerHTML = (S.offer || []).map((o, i) => `<li><span class="o-n" aria-hidden="true">${pad(i + 1)}</span><h3>${esc(o.title)}</h3><p>${esc(o.text)}</p></li>`).join("");

  const cl = $(".contact-links");
  if (S.email) cl.append(Object.assign(el("a", "pill solid", `${esc(S.email)} <i aria-hidden="true">→</i>`), { href: `mailto:${S.email}` }));
  if (S.phone) cl.append(Object.assign(el("a", "pill", esc(S.phone)), { href: `tel:${S.phone.replace(/[^\d+]/g, "")}` }));
  (S.links || []).forEach((l) => { const a = el("a", "pill", `${esc(l.label)} <i aria-hidden="true">↗</i><span class="sr-only"> (opens in a new tab)</span>`); a.href = l.url; a.target = "_blank"; a.rel = "noopener"; cl.append(a); });
  if (!cl.children.length) cl.append(el("span", "muted", "Add your email and links in assets/projects.js"));

  /* ---------------- portfolio grid ---------------- */
  document.body.classList.toggle("no-motion", motionOff);
  const grid = $(".grid"), filtersEl = $(".filters");
  const canHover = matchMedia("(hover: hover)").matches;
  // masonry rhythm: each tile gets its own crop so the columns stagger
  const AR = ["1/1", "16/10", "4/3", "1/1", "16/10", "1/1", "3/4", "3/4", "1/1"];   // tuned so the four columns end level
  const tiles = ALL.map((p, i) => {
    const b = el("button", "tile" + (p.vertical ? " vertical" : ""));
    b.type = "button";
    b.style.setProperty("--ar", p.vertical ? "9/14" : AR[i % AR.length]);
    b.innerHTML = `<img src="${p.stills && !p.vertical ? `media/stills/${p.slug}/hero.jpg` : p.poster}" alt="" loading="${i < 4 ? "eager" : "lazy"}" decoding="async" draggable="false">` +
      `<span class="t-cap"><b>${esc(p.title)}</b><span>${esc(p.subtitle)}</span></span>`;
    b.setAttribute("aria-label", `${p.title}: ${p.subtitle}`);
    b.onclick = () => openProject(p.slug);
    if (p.preview && canHover) {
      b.addEventListener("mouseenter", () => {
        if (motionOff) return;
        let v = b.querySelector("video");
        if (!v) {
          v = el("video"); v.src = p.preview; v.muted = true; v.loop = true; v.playsInline = true;
          v.setAttribute("playsinline", ""); v.setAttribute("muted", ""); v.preload = "auto";
          b.insertBefore(v, b.querySelector(".t-cap"));
        }
        v.play().then(() => b.classList.add("playing")).catch(() => {});
      });
      b.addEventListener("mouseleave", () => { const v = b.querySelector("video"); if (v) v.pause(); b.classList.remove("playing"); });
    }
    const ar = (p.vertical ? "9/14" : AR[i % AR.length]).split("/");
    b.dataset.h = ar[1] / ar[0];   // height per unit width
    return b;
  });

  // masonry: drop each visible tile into the shortest column, so it reads left to right
  let shown = tiles.slice(), cols = 0;
  function layout(force) {
    const n = innerWidth <= 640 ? 2 : innerWidth <= 1100 ? 3 : 4;
    if (n === cols && !force) return;
    cols = n;
    const colEls = Array.from({ length: n }, () => el("div", "g-col")), hs = new Array(n).fill(0);
    shown.forEach((t) => { const k = hs.indexOf(Math.min(...hs)); colEls[k].append(t); hs[k] += +t.dataset.h + 0.07; });
    grid.replaceChildren(...colEls);
  }
  layout(true);
  addEventListener("resize", () => layout());

  FILTERS.forEach((f, i) => {
    const count = f === "All" ? ALL.length : ALL.filter((p) => p.category === f).length;
    if (!count) return;
    const b = el("button", i === 0 ? "on" : "", esc(f));
    b.type = "button"; b.setAttribute("aria-pressed", i === 0 ? "true" : "false");
    b.onclick = () => {
      filtersEl.querySelectorAll("button").forEach((x) => { x.classList.toggle("on", x === b); x.setAttribute("aria-pressed", x === b ? "true" : "false"); });
      shown = tiles.filter((t, k) => f === "All" || ALL[k].category === f);
      layout(true);
      grid.classList.remove("swap"); void grid.offsetWidth; grid.classList.add("swap");
    };
    filtersEl.append(b);
  });

  /* ---------------- nav highlight + smooth scroll ---------------- */
  document.querySelectorAll("[data-scroll]").forEach((a) => a.addEventListener("click", (e) => {
    const id = a.getAttribute("href");
    const t = id === "#top" ? document.body : $(id);
    if (!t) return;
    e.preventDefault();
    if (!viewer.hidden) closeProject();
    t === document.body ? scrollTo({ top: 0, behavior: reduced ? "auto" : "smooth" }) : t.scrollIntoView({ behavior: reduced ? "auto" : "smooth" });
  }));
  const navLinks = [...document.querySelectorAll(".nav a")];
  const secs = [["#portfolio", $("#portfolio")], ["#about", $("#about")], ["#contact", $("#contact")]];
  const markNav = () => {
    let cur = "#top";
    secs.forEach(([id, s]) => { if (s.getBoundingClientRect().top < innerHeight * 0.45) cur = id; });
    navLinks.forEach((a) => { const on = a.getAttribute("href") === cur; a.classList.toggle("on", on); on ? a.setAttribute("aria-current", "location") : a.removeAttribute("aria-current"); });
  };
  addEventListener("scroll", markNav, { passive: true }); markNav();

  /* ---------------- opening screen: depth on scroll ---------------- */
  const abv = $(".ab-visual");
  let pRaf = 0;
  const depth = () => {
    pRaf = 0;
    document.body.classList.toggle("at-top", scrollY < 40);
    if (motionOff) { abv.style.removeProperty("--p"); return; }
    [abv].forEach((e) => {
      const r = e.getBoundingClientRect();
      const p = Math.max(-1, Math.min(1, (r.top + r.height / 2 - innerHeight / 2) / innerHeight));
      e.style.setProperty("--p", p.toFixed(3));
    });
  };
  addEventListener("scroll", () => { if (!pRaf) pRaf = requestAnimationFrame(depth); }, { passive: true });
  addEventListener("resize", depth); depth();
  requestAnimationFrame(() => document.body.classList.add("ready"));

  /* ---------------- project viewer ---------------- */
  const viewer = $(".viewer"), player = $(".v-player");
  let current = null, lastFocus = null;

  function playerHTML(p) {
    if (p.youtube) return `<iframe src="https://www.youtube-nocookie.com/embed/${encodeURIComponent(p.youtube)}?autoplay=1&rel=0&modestbranding=1&playsinline=1" title="${esc(p.title)}" allow="autoplay; encrypted-media; picture-in-picture; fullscreen" allowfullscreen></iframe>`;
    if (p.vimeo) return `<iframe src="https://player.vimeo.com/video/${encodeURIComponent(p.vimeo)}?autoplay=1&title=0&byline=0&portrait=0&dnt=1" title="${esc(p.title)}" allow="autoplay; fullscreen; picture-in-picture" allowfullscreen></iframe>`;
    if (p.film) return `<video src="${p.film}" poster="${p.poster}" controls autoplay playsinline preload="metadata"></video>`;
    return `<span class="note">Excerpt · full film on request</span><video src="${p.preview}" poster="${p.poster}" controls autoplay loop playsinline></video>`;
  }

  const stillSrc = (p, n) => `media/stills/${p.slug}/${n}.jpg`;
  const bgEls = [...document.body.children].filter((e) => e !== viewer && e.tagName !== "SCRIPT");

  function loadPlayer(p, i) {
    player.innerHTML = playerHTML(p);
    // if the full film isn't available (e.g. not uploaded yet), fall back to the preview clip
    const fv = player.querySelector("video");
    if (fv && p.film && fv.getAttribute("src") === p.film) {
      fv.addEventListener("error", () => {
        if (current !== i) return;
        player.innerHTML = `<span class="note">Excerpt · full film on request</span><video src="${p.preview}" poster="${p.poster}" controls autoplay loop playsinline></video>`;
      }, { once: true });
    }
    const f = player.querySelector("iframe, video"); if (f) f.focus({ preventScroll: true });
  }

  function openProject(slug, fromHash) {
    const i = ALL.findIndex((p) => p.slug === slug);
    if (i < 0) return;
    const p = ALL[i];
    current = i;
    if (viewer.hidden) {
      lastFocus = document.activeElement; viewer.hidden = false;
      bgEls.forEach((e) => (e.inert = true));
      viewer.classList.remove("in"); void viewer.offsetWidth; viewer.classList.add("in");
    }
    document.body.classList.add("locked");
    grid.querySelectorAll("video").forEach((v) => v.pause());

    const hero = p.stills ? stillSrc(p, "hero") : p.poster;
    const hi = $(".v-hero-img"); hi.src = hero;
    $(".v-kicker").textContent = [p.category, p.year].filter(Boolean).join("  ·  ");
    $(".v-title").textContent = p.title;
    $(".v-sub").textContent = [p.subtitle, p.client].filter(Boolean).join("  ·  ");
    $(".v-roles").innerHTML = p.roles.map((r) => `<li>${esc(r)}</li>`).join("");
    const hasFull = !!(p.youtube || p.vimeo || p.film);
    $(".v-watch").firstChild.textContent = hasFull ? "Watch the film " : "Watch an excerpt ";

    // stills
    const st = $(".v-stills");
    st.className = "v-stills" + (p.vertical ? " vert" : "");
    st.innerHTML = Array.from({ length: p.stills || 0 }, (_, k) =>
      `<figure class="s s${k + 1}"><img src="${stillSrc(p, pad(k + 1))}" alt="Still ${k + 1} of ${p.stills} from ${esc(p.title)}" loading="lazy" decoding="async"></figure>`).join("");
    st.hidden = !p.stills;
    if (!reduced && "IntersectionObserver" in window) {
      const io = new IntersectionObserver((ens) => ens.forEach((en) => { if (en.isIntersecting) { en.target.classList.add("in"); io.unobserve(en.target); } }), { root: $(".viewer-scroll"), rootMargin: "0px 0px -8% 0px" });
      st.querySelectorAll(".s").forEach((f) => { f.classList.add("reveal"); io.observe(f); });
    }

    // film: a poster button first, the player loads on click
    player.classList.toggle("vertical", !!p.vertical);
    player.innerHTML = `<button class="v-play" type="button" aria-label="${hasFull ? "Play the film" : "Play an excerpt"}: ${esc(p.title)}">` +
      `<img src="${p.poster}" alt=""><span class="v-play-btn"><i aria-hidden="true">▶</i> ${hasFull ? "Play film" : "Play excerpt"}</span></button>`;
    player.querySelector(".v-play").onclick = () => loadPlayer(p, i);

    $(".v-desc").textContent = p.description;
    const rows = [["Client", p.client], ["Role", p.roles.join(", ")], ["Type", p.category], ["Year", p.year], ["Length", p.duration], ["Format", p.format]];
    $(".v-meta").innerHTML = rows.filter((r) => r[1]).map(([k, val]) => `<dt>${k}</dt><dd>${esc(val)}</dd>`).join("");
    const n = ALL[(i + 1) % ALL.length];
    $(".v-next-big").innerHTML = `<small>Next project</small><span>${esc(n.title)} <i aria-hidden="true">→</i></span>`;
    $(".viewer-scroll").scrollTop = 0;
    document.title = `${p.title}: ${S.name}`;
    if (!fromHash) history.pushState({ p: slug }, "", `#portfolio/${slug}`);
    $(".v-close").focus({ preventScroll: true });
  }

  function closeProject(fromHash) {
    if (viewer.hidden) return;
    player.innerHTML = "";
    viewer.hidden = true;
    bgEls.forEach((e) => (e.inert = false));
    document.body.classList.remove("locked");
    document.title = `${S.name}: ${S.title}`;
    if (!fromHash && /^#(work|portfolio)\//.test(location.hash)) history.pushState({}, "", location.pathname + location.search);
    if (lastFocus && lastFocus.focus) lastFocus.focus({ preventScroll: true });
  }

  const step = (d) => openProject(ALL[(current + d + ALL.length) % ALL.length].slug);
  $(".v-close").onclick = () => closeProject();
  $(".v-prev").onclick = () => step(-1);
  $(".v-next").onclick = () => step(1);
  $(".v-next-big").onclick = () => step(1);
  $(".v-watch").onclick = () => {
    $(".v-main").scrollIntoView({ behavior: reduced ? "auto" : "smooth", block: "start" });
    const b = player.querySelector(".v-play, iframe, video"); if (b) b.focus({ preventScroll: true });
  };
  addEventListener("keydown", (e) => {
    if (viewer.hidden) return;
    if (e.key === "Escape") closeProject();
    if (/^(VIDEO|IFRAME|INPUT|TEXTAREA)$/.test(e.target.tagName)) return;
    if (e.key === "ArrowRight") step(1);
    if (e.key === "ArrowLeft") step(-1);
  });

  function fromHash() {
    const m = location.hash.match(/^#(?:work|portfolio)\/([\w-]+)/);
    if (m) openProject(m[1], true); else closeProject(true);
  }
  addEventListener("popstate", fromHash);
  fromHash();
})();
