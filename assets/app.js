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
  $(".brand-name").textContent = S.name;
  $(".brand-role").textContent = S.title;
  $(".year").textContent = new Date().getFullYear();
  if (S.photo) $(".cp-photo").style.backgroundImage = `url('${S.photo}')`;
  const [first, ...rest] = S.name.split(" ");
  $(".ab-name").innerHTML = `<span>${esc(first)}</span> <span>${esc(rest.join(" "))}</span>`;
  $(".hn-role").textContent = S.title; $(".hn-loc").textContent = S.location;
  $(".ab-title").textContent = S.title; $(".ab-loc").textContent = S.location;
  $(".about-body").innerHTML = S.about.map((p) => `<p>${esc(p)}</p>`).join("");
  $(".offer").innerHTML = (S.offer || []).map((o, i) => `<li><span class="o-n" aria-hidden="true">${pad(i + 1)}</span><h3>${esc(o.title)}</h3><p>${esc(o.text)}</p></li>`).join("");
  $(".skills").innerHTML = S.skills.map((s) => `<li>${esc(s)}</li>`).join("");

  const cl = $(".contact-links");
  if (S.email) cl.append(Object.assign(el("a", "pill solid", `${esc(S.email)} <i aria-hidden="true">→</i>`), { href: `mailto:${S.email}` }));
  if (S.phone) cl.append(Object.assign(el("a", "pill", esc(S.phone)), { href: `tel:${S.phone.replace(/[^\d+]/g, "")}` }));
  (S.links || []).forEach((l) => { const a = el("a", "pill", `${esc(l.label)} <i aria-hidden="true">↗</i><span class="sr-only"> (opens in a new tab)</span>`); a.href = l.url; a.target = "_blank"; a.rel = "noopener"; cl.append(a); });
  if (!cl.children.length) cl.append(el("span", "muted", "Add your email and links in assets/projects.js"));

  /* ---------------- carousel ---------------- */
  const rail = $(".rail"), track = $(".track"), caption = $(".caption");
  const bdLayers = [...document.querySelectorAll(".bd-layer")];
  let list = ALL.slice(), cards = [], pos = 0, target = 0, active = -1, bdFlip = 0, raf = 0;

  const filtersEl = $(".filters");
  FILTERS.forEach((f, i) => {
    const count = f === "All" ? ALL.length : ALL.filter((p) => p.category === f).length;
    if (!count) return;
    const b = el("button", i === 0 ? "on" : "", esc(f));
    b.type = "button"; b.setAttribute("aria-pressed", i === 0 ? "true" : "false");
    b.onclick = () => {
      filtersEl.querySelectorAll("button").forEach((x) => { x.classList.toggle("on", x === b); x.setAttribute("aria-pressed", x === b ? "true" : "false"); });
      list = f === "All" ? ALL.slice() : ALL.filter((p) => p.category === f);
      build(0);
    };
    filtersEl.append(b);
  });

  function build(start) {
    track.innerHTML = ""; active = -1;
    cards = list.map((p, i) => {
      const c = el("div", "card" + (p.vertical ? " vertical" : "") + (p.letterbox ? " lb" : ""));
      c.innerHTML =
        (p.vertical ? `<div class="v-blur" style="background-image:url('${p.poster}')"></div>` : "") +
        `<img src="${p.poster}" alt="${esc(p.title)}" loading="${i < 3 ? "eager" : "lazy"}" draggable="false">` +
        `<span class="play">▶ Watch</span>`;
      c.dataset.i = i;
      track.append(c);
      return c;
    });
    $(".c-all").textContent = pad(list.length);
    pos = target = start; render(true);
  }

  function spacing() { return cards[0] ? cards[0].offsetWidth * 1.06 : 600; }

  function render(force) {
    const sp = spacing(), w = innerWidth;
    cards.forEach((c, i) => {
      const d = i - pos, ad = Math.abs(d);
      const x = d * sp - Math.sign(d) * Math.max(0, ad - 1) * sp * 0.08;
      const rot = Math.max(-58, Math.min(58, -d * 16));
      const z = Math.min(ad, 3) * 70;
      const scale = 1 - Math.min(ad, 1) * 0.12;
      c.style.transform = `translate3d(${x}px,0,${z}px) rotateY(${rot}deg) scale(${scale})`;
      c.style.opacity = Math.max(0, 1 - Math.max(0, ad - 2.2) * 0.8);
      c.style.setProperty("--dim", Math.min(ad, 1) * 0.45);
      c.style.zIndex = 100 - Math.round(ad * 10);
      c.style.visibility = Math.abs(x) > w * 1.3 ? "hidden" : "visible";
    });
    const a = Math.max(0, Math.min(list.length - 1, Math.round(pos)));
    if (a !== active || force) setActive(a);
  }

  function setActive(a) {
    const prev = cards[active];
    if (prev) { prev.classList.remove("active", "playing"); const v = prev.querySelector("video"); if (v) v.pause(); }
    active = a;
    const c = cards[a], p = list[a];
    if (!c) return;
    c.classList.add("active");
    // caption
    $(".cap-title").textContent = p.title;
    $(".cap-sub").textContent = [p.client, p.roles.join(", ")].filter(Boolean).join("  ·  ");
    caption.classList.remove("swap"); void caption.offsetWidth; caption.classList.add("swap");
    $(".c-now").textContent = pad(a + 1);
    $(".arr-prev").disabled = a === 0;
    $(".arr-next").disabled = a === list.length - 1;
    // backdrop crossfade
    bdFlip ^= 1;
    bdLayers[bdFlip].style.backgroundImage = `url('${p.poster}')`;
    bdLayers[bdFlip].classList.add("show"); bdLayers[bdFlip ^ 1].classList.remove("show");
    // preview video (lazy-created)
    clearTimeout(setActive.t);
    setActive.t = setTimeout(() => {
      if (active !== a || motionOff) return;
      let v = c.querySelector("video");
      if (!v) {
        v = el("video"); v.src = p.preview; v.muted = true; v.loop = true; v.playsInline = true;
        v.setAttribute("playsinline", ""); v.setAttribute("muted", ""); v.preload = "auto";
        v.addEventListener("playing", () => c.classList.add("playing"));
        c.insertBefore(v, c.querySelector(".play"));
      }
      v.play().then(() => c.classList.add("playing")).catch(() => {});
    }, 350);
  }

  function loop() {
    const diff = target - pos;
    pos += diff * (reduced ? 1 : 0.12);
    if (Math.abs(diff) < 0.0008) pos = target;
    render();
    raf = pos !== target ? requestAnimationFrame(loop) : 0;
  }
  function go(t) { target = Math.max(0, Math.min(list.length - 1, t)); if (!raf) raf = requestAnimationFrame(loop); }
  addEventListener("resize", () => render(true));

  // wheel (horizontal or vertical over the rail)
  let wheelAcc = 0, wheelT;
  rail.addEventListener("wheel", (e) => {
    // only horizontal gestures (trackpad swipe / shift+wheel) move the carousel; vertical scroll still scrolls the page
    const horiz = Math.abs(e.deltaX) > Math.abs(e.deltaY) * 1.2 || e.shiftKey;
    if (!horiz) return;
    const dx = e.shiftKey && !e.deltaX ? e.deltaY : e.deltaX;
    e.preventDefault();
    wheelAcc += dx;
    clearTimeout(wheelT);
    wheelT = setTimeout(() => (wheelAcc = 0), 160);
    if (Math.abs(wheelAcc) > 60) { go(Math.round(target) + Math.sign(wheelAcc)); wheelAcc = 0; }
  }, { passive: false });

  // drag / swipe
  let drag = null;
  rail.addEventListener("pointerdown", (e) => {
    if (e.button !== 0) return;
    drag = { x: e.clientX, y: e.clientY, start: target, moved: false, t: performance.now(), lastX: e.clientX, v: 0 };
  });
  addEventListener("pointermove", (e) => {
    if (!drag) return;
    const dx = e.clientX - drag.x;
    if (!drag.moved && Math.abs(dx) > 6 && Math.abs(dx) > Math.abs(e.clientY - drag.y)) { drag.moved = true; rail.classList.add("dragging"); }
    if (!drag.moved) return;
    const now = performance.now();
    drag.v = (e.clientX - drag.lastX) / Math.max(1, now - drag.t); drag.t = now; drag.lastX = e.clientX;
    target = Math.max(-0.4, Math.min(list.length - 0.6, drag.start - dx / spacing()));
    pos = target; render();
  });
  addEventListener("pointerup", (e) => {
    if (!drag) return;
    const d = drag; drag = null; rail.classList.remove("dragging");
    if (d.moved) { go(Math.round(target - d.v * 2.2)); return; }
    const card = e.target.closest && e.target.closest(".card");
    if (!card) return;
    const i = +card.dataset.i;
    if (i === active) openProject(list[i].slug); else go(i);
  });

  $(".arr-prev").onclick = () => go(Math.round(target) - 1);
  $(".arr-next").onclick = () => go(Math.round(target) + 1);

  rail.addEventListener("keydown", (e) => {
    if (e.key === "ArrowRight") { go(Math.round(target) + 1); e.preventDefault(); }
    else if (e.key === "ArrowLeft") { go(Math.round(target) - 1); e.preventDefault(); }
    else if (e.key === "Enter" || e.key === " ") { openProject(list[active].slug); e.preventDefault(); }
  });
  addEventListener("keydown", (e) => {
    if (!viewer.hidden || document.activeElement === rail) return;
    if (scrollY > innerHeight * 0.5) return;
    if (e.key === "ArrowRight") go(Math.round(target) + 1);
    if (e.key === "ArrowLeft") go(Math.round(target) - 1);
  });

  // pause preview when stage is off-screen
  new IntersectionObserver(([en]) => {
    const v = cards[active] && cards[active].querySelector("video");
    if (v) en.isIntersecting && !motionOff ? v.play().catch(() => {}) : v.pause();
  }, { threshold: 0.2 }).observe($(".stage"));

  build(0);

  const mt = $(".motion-toggle");
  const applyMotion = () => {
    document.body.classList.toggle("no-motion", motionOff);
    mt.setAttribute("aria-pressed", motionOff ? "true" : "false");
    mt.querySelector("span").textContent = motionOff ? "Play previews" : "Pause previews";
    const v = cards[active] && cards[active].querySelector("video");
    if (motionOff) { if (v) v.pause(); cards.forEach((c) => c.classList.remove("playing")); }
    else if (active >= 0) setActive(active);
  };
  mt.onclick = () => { motionOff = !motionOff; try { localStorage.setItem("motion", motionOff ? "off" : "on"); } catch (e) {} applyMotion(); };
  applyMotion();

  /* ---------------- index list ---------------- */
  const thumb = el("div", "index-thumb", "<img alt=''>");
  document.body.append(thumb);
  const il = $(".index-list");
  ALL.forEach((p, i) => {
    const li = el("li"), b = el("button");
    b.type = "button";
    b.innerHTML = `<span class="i-no">${pad(i + 1)}</span><span class="i-title">${esc(p.title)}</span>` +
      `<span class="i-client">${esc(p.client)}</span><span class="i-role">${esc(p.roles.join(", "))}</span>` +
      `<span class="i-yr">${esc(p.year || p.duration)}</span>`;
    b.onclick = () => openProject(p.slug);
    b.onmouseenter = () => { thumb.firstChild.src = p.poster; thumb.classList.add("show"); };
    b.onmouseleave = () => thumb.classList.remove("show");
    li.append(b); il.append(li);
  });
  addEventListener("mousemove", (e) => { thumb.style.left = e.clientX + 170 + "px"; thumb.style.top = e.clientY + "px"; });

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
  const secs = [["#about", $("#about")], ["#work", $("#work")], ["#contact", $("#contact")]];
  const markNav = () => {
    let cur = "";
    secs.forEach(([id, s]) => { if (s.getBoundingClientRect().top < innerHeight * 0.45) cur = id; });
    if ($("#index").getBoundingClientRect().top < innerHeight * 0.45 && cur === "#work") cur = "";
    navLinks.forEach((a) => { const on = a.getAttribute("href") === cur; a.classList.toggle("on", on); on ? a.setAttribute("aria-current", "location") : a.removeAttribute("aria-current"); });
  };
  addEventListener("scroll", markNav, { passive: true }); markNav();

  /* ---------------- opening screen: depth on scroll ---------------- */
  const hero = $(".hero"), abv = $(".ab-visual"), aboutEl = $("#about");
  let pRaf = 0;
  const depth = () => {
    pRaf = 0;
    document.body.classList.toggle("at-top", scrollY < 40);
    const ar = aboutEl.getBoundingClientRect();
    document.body.classList.toggle("on-light", ar.top < 50 && ar.bottom > 50 && $(".viewer").hidden);
    if (motionOff) { [hero, abv].forEach((e) => e.style.removeProperty("--p")); return; }
    [hero, abv].forEach((e) => {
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
    const v = cards[active] && cards[active].querySelector("video"); if (v) v.pause();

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
    if (!fromHash) history.pushState({ p: slug }, "", `#work/${slug}`);
    $(".v-close").focus({ preventScroll: true });
  }

  function closeProject(fromHash) {
    if (viewer.hidden) return;
    player.innerHTML = "";
    viewer.hidden = true;
    bgEls.forEach((e) => (e.inert = false));
    document.body.classList.remove("locked");
    document.title = `${S.name}: ${S.title}`;
    if (!fromHash && location.hash.startsWith("#work/")) history.pushState({}, "", location.pathname + location.search);
    // sync carousel to the project that was open
    const li = list.findIndex((p) => p === ALL[current]);
    if (li >= 0) go(li);
    const v = cards[active] && cards[active].querySelector("video"); if (v) v.play().catch(() => {});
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
    const m = location.hash.match(/^#work\/([\w-]+)/);
    if (m) openProject(m[1], true); else closeProject(true);
  }
  addEventListener("popstate", fromHash);
  fromHash();
})();
