(function () {
  "use strict";
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));
  const root = document.documentElement;
  const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const finePointer = matchMedia("(hover: hover) and (pointer: fine)").matches;
  const hasGsap = !!window.gsap;
  const motion = !reduce && hasGsap;
  const S = window.SITE;
  const CRED = "assets/credentials/";

  if (hasGsap) gsap.registerPlugin(ScrollTrigger, Flip);

  /* ---------- Render content ---------- */
  const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));

  $("#bento").innerHTML = S.projects.map((p) => {
    const inner = esc(p.title);
    const control = p.link
      ? `<a class="tile-link" href="${esc(p.link)}" target="_blank" rel="noopener noreferrer">${inner}<span class="sr-only"> (${esc(p.action)}, opens in a new tab)</span></a>`
      : `<button class="tile-link" type="button" data-project="${p.id}">${inner}<span class="sr-only"> (view larger)</span></button>`;
    return `<article class="tile ${p.size}" data-id="${p.id}" data-cats="${p.cats.join("|")}">
      <div class="tile-in glass tilt" data-cursor>
        <div class="pic"><img src="${p.img}" width="${p.w}" height="${p.h}" alt="${esc(p.title)} preview" loading="lazy"><span class="live" aria-hidden="true">${p.action || "View details"}</span></div>
        <div class="tile-body"><h3>${control}</h3><p>${esc(p.desc)}</p><ul class="tags">${p.tags.map((t) => `<li>${esc(t)}</li>`).join("")}</ul></div>
      </div></article>`;
  }).join("");

  $("#gallery").innerHTML = S.design.map((d, i) =>
    `<button class="gal" type="button" data-cursor data-cats="${d.cat}" data-i="${i}" aria-label="View ${esc(d.t)}"><img src="assets/design/${d.f}-thumb.webp" width="640" height="640" loading="lazy" alt=""><span aria-hidden="true">${esc(d.t)}</span></button>`
  ).join("");

  $("#creds").innerHTML = S.credentials.map((c, i) =>
    `<button class="cred glass tilt" type="button" data-cursor data-i="${i}" aria-label="View certificate: ${esc(c.t)}"><img class="badge" src="${CRED}${c.id}-badge.webp" width="480" height="480" loading="lazy" alt=""><div><h3>${esc(c.t)}</h3><p>${esc(c.by)}<br>${esc(c.on)}</p></div></button>`
  ).join("");

  $("#awards").innerHTML = S.awards.map((a, i) =>
    `<button class="cred glass tilt" type="button" data-cursor data-i="${i}" aria-label="View award: ${esc(a.t)}"><img src="${CRED}${a.img}.webp" width="1600" height="1200" loading="lazy" alt=""><div><h3>${esc(a.t)}</h3><p>${esc(a.by)}<br>${esc(a.on)}</p></div></button>`
  ).join("");

  $$("[data-stat]").forEach((b) => { b.textContent = S[b.dataset.stat].length; });

  /* Film strip marquee uses the design thumbnails */
  const thumb = (d) => `<img src="assets/design/${d.f}-thumb.webp" width="640" height="640" alt="" loading="lazy">`;
  $("#filmA").innerHTML = S.design.filter((d, i) => i % 2 === 0).map(thumb).join("");
  $("#filmB").innerHTML = S.design.filter((d, i) => i % 2 === 1).map(thumb).join("");

  /* ---------- Smooth scroll ---------- */
  let lenis = null;
  if (motion && window.Lenis) {
    lenis = new Lenis({ lerp: 0.11, anchors: false });
    lenis.on("scroll", ScrollTrigger.update);
    gsap.ticker.add((t) => lenis.raf(t * 1000));
    gsap.ticker.lagSmoothing(0);
  }
  document.addEventListener("click", (e) => {
    const a = e.target.closest('a[href^="#"]');
    if (!a) return;
    const target = $(a.getAttribute("href"));
    if (!target) return;
    e.preventDefault();
    closeMenu();
    const isTop = target.id === "hero";
    if (lenis && !a.classList.contains("skip")) lenis.scrollTo(isTop ? 0 : target, { duration: 1.3 });
    else if (isTop) scrollTo(0, 0);
    else target.scrollIntoView();
    history.pushState(null, "", a.getAttribute("href"));
    // Move keyboard focus with the scroll so Tab continues from the section.
    if (!target.hasAttribute("tabindex")) target.setAttribute("tabindex", "-1");
    target.style.outline = "none";
    target.focus({ preventScroll: true });
  });

  /* ---------- Theme ---------- */
  const toggle = $(".theme-toggle");
  const meta = $('meta[name="theme-color"]');
  function applyTheme(t) {
    root.dataset.theme = t;
    meta.content = t === "light" ? "#f3f3f1" : "#0c0c0e";
    toggle.setAttribute("aria-label", `Switch to ${t === "light" ? "dark" : "light"} mode`);
  }
  function setTheme(t) {
    if (!document.startViewTransition || reduce) return applyTheme(t);
    document.startViewTransition(() => applyTheme(t));
  }
  applyTheme(root.dataset.theme);
  toggle.addEventListener("click", () => {
    const t = root.dataset.theme === "light" ? "dark" : "light";
    try { localStorage.setItem("theme", t); } catch (e) {}
    setTheme(t);
  });
  matchMedia("(prefers-color-scheme: light)").addEventListener("change", (e) => {
    let saved = null;
    try { saved = localStorage.getItem("theme"); } catch (err) {}
    if (!saved) setTheme(e.matches ? "light" : "dark");
  });

  /* ---------- Nav ---------- */
  const menu = $("#menu"), menuBtn = $(".menu-btn"), pill = $(".nav-pill");
  function closeMenu() {
    menu.hidden = true;
    menuBtn.setAttribute("aria-expanded", "false");
    menuBtn.setAttribute("aria-label", "Open menu");
  }
  menuBtn.addEventListener("click", () => {
    const open = menu.hidden;
    menu.hidden = !open;
    menuBtn.setAttribute("aria-expanded", String(open));
    menuBtn.setAttribute("aria-label", open ? "Close menu" : "Open menu");
  });
  document.addEventListener("keydown", (e) => { if (e.key === "Escape" && !menu.hidden) { closeMenu(); menuBtn.focus(); } });
  document.addEventListener("click", (e) => { if (!menu.hidden && !e.target.closest(".nav-shell")) closeMenu(); });

  let current = null;
  function movePill() {
    const a = current && $(`.nav-links a[href="#${current}"]`);
    if (!a || !a.offsetWidth) { pill.style.opacity = 0; return; }
    pill.style.width = a.offsetWidth + "px";
    const x = a.offsetLeft;
    if (motion && pill.style.opacity === "1") gsap.to(pill, { x, duration: .5, ease: "power3.out", overwrite: true });
    else if (hasGsap) gsap.set(pill, { x });
    else pill.style.transform = `translateX(${x}px)`;
    pill.style.opacity = 1;
  }
  const sections = $$("main > section");
  function spy() {
    const y = innerHeight * 0.4;
    let id = sections[0].id;
    for (const s of sections) if (s.getBoundingClientRect().top <= y) id = s.id;
    if (scrollY + innerHeight >= document.documentElement.scrollHeight - 4) id = "contact";
    if (id === current) return;
    current = id;
    $$(".nav-links a, .menu a").forEach((a) => {
      if (a.getAttribute("href") === "#" + id) a.setAttribute("aria-current", "true");
      else a.removeAttribute("aria-current");
    });
    movePill();
  }
  let spyQueued = false;
  addEventListener("scroll", () => {
    if (spyQueued) return;
    spyQueued = true;
    requestAnimationFrame(() => { spyQueued = false; spy(); });
  }, { passive: true });
  addEventListener("resize", movePill);
  spy();
  if (document.fonts) document.fonts.ready.then(movePill);

  /* ---------- Typing ---------- */
  function startTyping() {
    const el = $(".typed");
    if (reduce) { el.textContent = S.roles[0]; return; }
    let r = 0, n = 0, del = false;
    el.textContent = "";
    (function tick() {
      const word = S.roles[r];
      n += del ? -1 : 1;
      el.textContent = word.slice(0, n);
      let wait = del ? 32 : 68;
      if (!del && n === word.length) { del = true; wait = 1900; }
      else if (del && n === 0) { del = false; r = (r + 1) % S.roles.length; wait = 320; }
      setTimeout(tick, wait);
    })();
  }

  /* ---------- Filters ---------- */
  function makeFilters(bar, items, order, onDone) {
    const grid = items[0].parentElement;
    const inCat = (el, c) => c === "All" || el.dataset.cats.split("|").includes(c);
    bar.innerHTML = '<span class="lens" aria-hidden="true"></span>' + order.map((c, k) => `<button type="button" aria-pressed="${k === 0}" data-c="${c}">${c}</button>`).join("");
    const lens = $(".lens", bar), tabs = $$("button", bar);
    let active = 0, run = 0;

    /* ----- Lens position ----- */
    function place(k, animate) {
      const t = tabs[k];
      if (!t.offsetWidth) return;
      if (animate && motion) gsap.to(lens, { x: t.offsetLeft, width: t.offsetWidth, scale: 1, duration: .6, ease: "back.out(1.35)", overwrite: true });
      else { lens.style.width = t.offsetWidth + "px"; if (hasGsap) gsap.set(lens, { x: t.offsetLeft, scale: 1 }); else lens.style.transform = `translateX(${t.offsetLeft}px)`; }
    }
    place(0, false);
    addEventListener("resize", () => place(active, false));
    if (document.fonts) document.fonts.ready.then(() => place(active, false));

    const phone = () => matchMedia("(max-width: 760px)").matches;
    function swapItems(c) {
      items.forEach((el) => { el.hidden = !inCat(el, c); });
      onDone(c, items.filter((el) => inCat(el, c)).length);
    }
    /* If the visitor is deep in the list, bring them back to its start, right under the tabs. */
    function toStart() {
      const y = grid.getBoundingClientRect().top + scrollY - bar.offsetHeight - 108;
      if (scrollY <= y + 4) return;
      if (lenis) lenis.scrollTo(y, { immediate: true, force: true }); else scrollTo(0, y);
    }

    function select(k, animateLens = true) {
      k = Math.max(0, Math.min(tabs.length - 1, k));
      if (k === active) { place(k, animateLens); settle(); return; }
      const dir = k > active ? 1 : -1, mine = ++run;
      active = k;
      tabs.forEach((t, n) => t.setAttribute("aria-pressed", String(n === k)));
      place(k, animateLens);
      if (!motion) { swapItems(order[k]); if (phone()) toStart(); return; }

      gsap.killTweensOf(items);
      if (phone()) {
        /* Slide the old set out, swap while hidden, slide the new set in. The grid keeps its height throughout. */
        grid.style.minHeight = grid.offsetHeight + "px";
        gsap.to(grid, {
          x: -dir * 46, opacity: 0, duration: .2, ease: "power2.in", overwrite: true,
          onComplete: () => {
            if (mine !== run) return;
            swapItems(order[k]);
            gsap.set(items, { clearProps: "transform,opacity" });
            toStart();
            grid.style.minHeight = "";
            gsap.fromTo(grid, { x: dir * 70, opacity: 0 }, { x: 0, opacity: 1, duration: .55, ease: "power3.out", overwrite: true, clearProps: "transform,opacity", onComplete: () => ScrollTrigger.refresh() });
          }
        });
        return;
      }
      const before = grid.offsetHeight;
      const state = Flip.getState(items);
      swapItems(order[k]);
      grid.style.minHeight = Math.max(before, grid.offsetHeight) + "px";
      Flip.from(state, {
        duration: .7, ease: "power3.inOut", scale: true, absolute: true, stagger: .02,
        onEnter: (els) => gsap.fromTo(els, { opacity: 0, scale: .86 }, { opacity: 1, scale: 1, duration: .55, delay: .15, stagger: .04, ease: "power3.out", clearProps: "transform,opacity" }),
        onLeave: (els) => gsap.to(els, { opacity: 0, scale: .86, duration: .3, ease: "power2.in" }),
        onComplete: () => { if (mine !== run) return; gsap.set(items, { clearProps: "all" }); grid.style.minHeight = ""; ScrollTrigger.refresh(); }
      });
    }
    function settle() { if (motion) gsap.to(grid, { x: 0, duration: .4, ease: "power3.out" }); }

    /* ----- Tap or drag the lens along the tabs ----- */
    let drag = null, blockClick = false;
    const nearest = (x) => tabs.reduce((best, t, n) => Math.abs(t.offsetLeft + t.offsetWidth / 2 - x) < Math.abs(tabs[best].offsetLeft + tabs[best].offsetWidth / 2 - x) ? n : best, 0);
    bar.addEventListener("click", (e) => {
      if (blockClick) { blockClick = false; return; }
      const t = e.target.closest("button");
      if (t) select(tabs.indexOf(t));
    });
    bar.addEventListener("pointerdown", (e) => {
      if (e.button) return;
      blockClick = false;
      drag = { id: e.pointerId, x: e.clientX, last: e.clientX, moved: false };
      bar.classList.add("pressed");
    });
    bar.addEventListener("pointermove", (e) => {
      if (!drag || e.pointerId !== drag.id) return;
      if (!drag.moved && Math.abs(e.clientX - drag.x) < 7) return;
      if (!drag.moved) { drag.moved = true; bar.setPointerCapture(e.pointerId); }
      const r = bar.getBoundingClientRect();
      const x = e.clientX - r.left - bar.clientLeft, over = nearest(x), w = tabs[over].offsetWidth;
      const left = Math.max(2, Math.min(bar.clientWidth - w - 2, x - w / 2));
      const speed = Math.min(Math.abs(e.clientX - drag.last) / 60, .22);
      drag.last = e.clientX;
      if (motion) gsap.to(lens, { x: left, width: w, scaleX: 1.08 + speed, scaleY: 1.12 - speed * .6, duration: .22, ease: "power3.out", overwrite: true });
      else { lens.style.width = w + "px"; lens.style.transform = `translateX(${left}px)`; }
      tabs.forEach((t, n) => t.classList.toggle("under", n === over));
      drag.over = over;
    });
    const end = (e) => {
      if (!drag || e.pointerId !== drag.id) return;
      bar.classList.remove("pressed");
      tabs.forEach((t) => t.classList.remove("under"));
      if (drag.moved) { blockClick = true; setTimeout(() => { blockClick = false; }, 60); if (e.type === "pointerup") select(drag.over ?? active); else place(active, true); }
      drag = null;
    };
    bar.addEventListener("pointerup", end);
    bar.addEventListener("pointercancel", end);

    /* ----- Swipe the cards left or right to change tab ----- */
    let sw = null;
    grid.addEventListener("touchstart", (e) => { sw = e.touches.length === 1 && phone() ? { x: e.touches[0].clientX, y: e.touches[0].clientY, lock: 0, dx: 0 } : null; }, { passive: true });
    grid.addEventListener("touchmove", (e) => {
      if (!sw) return;
      const dx = e.touches[0].clientX - sw.x, dy = e.touches[0].clientY - sw.y;
      if (!sw.lock && Math.hypot(dx, dy) > 12) sw.lock = Math.abs(dx) > Math.abs(dy) * 1.4 ? 1 : -1;
      if (sw.lock !== 1) return;
      sw.dx = dx;
      const edge = (dx > 0 && active === 0) || (dx < 0 && active === tabs.length - 1);
      if (motion) gsap.set(grid, { x: dx * (edge ? .12 : .4) });
    }, { passive: true });
    const swipeEnd = (e) => {
      if (!sw) return;
      const { lock, dx } = sw;
      sw = null;
      if (lock !== 1) return;
      const next = active + (dx < 0 ? 1 : -1);
      if (e.type === "touchend" && Math.abs(dx) > 56 && next >= 0 && next < tabs.length) select(next);
      else settle();
    };
    grid.addEventListener("touchend", swipeEnd);
    grid.addEventListener("touchcancel", swipeEnd);
  }
  const bento = $("#bento");
  makeFilters($("#projectFilters"), $$(".tile", bento), ["All", "Web", "AI", "Design", "Desktop"], (c, n) => {
    bento.classList.toggle("filtered", c !== "All");
    const shown = $$(".tile", bento).filter((t) => !t.hidden);
    $$(".tile", bento).forEach((t) => t.classList.toggle("last-odd", shown.length % 2 === 1 && t === shown[shown.length - 1]));
    $("#filterStatus").textContent = `${n} projects shown`;
  });
  makeFilters($("#designFilters"), $$(".gal"), ["All", "Logos", "Posters", "Illustration"], () => {});

  /* ---------- Modal / lightbox ---------- */
  const modal = $("#modal"), mMedia = $("#mMedia"), mLinks = $("#mLinks");
  const cursor = $(".cursor");
  let set = [], idx = 0, opener = null;
  const btn = (href, label) => `<a class="btn glass" href="${href}" target="_blank" rel="noopener noreferrer"><span>${label}<span class="sr-only"> (opens in a new tab)</span></span></a>`;
  function show() {
    const it = set[idx];
    mMedia.innerHTML = it.embed
      ? `<iframe src="${esc(it.embed)}" title="${esc(it.t)}" allow="autoplay; encrypted-media; picture-in-picture; fullscreen" referrerpolicy="strict-origin-when-cross-origin"></iframe>`
      : `<img src="${it.src}" alt="${esc(it.alt || it.t)}">`;
    if (motion && !it.embed) gsap.fromTo(mMedia.firstChild, { opacity: 0, scale: .97 }, { opacity: 1, scale: 1, duration: .4, ease: "power2.out" });
    $("#mTitle").textContent = it.t;
    $("#mDesc").textContent = it.d || "";
    mLinks.innerHTML = (it.links || []).map((l) => btn(l[0], l[1])).join("");
    $$(".step", modal).forEach((b) => { b.hidden = set.length < 2; });
  }
  function open(items, i, from) {
    set = items; idx = i; opener = from;
    show();
    modal.showModal();
    modal.append(cursor); // keep the custom cursor above the dialog's top layer
    if (lenis) lenis.stop(); else document.body.style.overflow = "hidden";
  }
  function step(n) { idx = (idx + n + set.length) % set.length; show(); }
  modal.addEventListener("close", () => {
    mMedia.innerHTML = "";
    document.body.append(cursor);
    if (lenis) lenis.start(); else document.body.style.overflow = "";
    if (opener) opener.focus({ preventScroll: true });
  });
  modal.addEventListener("click", (e) => { if (e.target === modal) modal.close(); });
  $(".x", modal).addEventListener("click", () => modal.close());
  $(".prev", modal).addEventListener("click", () => step(-1));
  $(".next", modal).addEventListener("click", () => step(1));
  let tx = null;
  mMedia.addEventListener("touchstart", (e) => { tx = e.touches.length === 1 ? e.touches[0].clientX : null; }, { passive: true });
  mMedia.addEventListener("touchend", (e) => {
    if (tx === null || set.length < 2) return;
    const dx = e.changedTouches[0].clientX - tx;
    if (Math.abs(dx) > 50) step(dx < 0 ? 1 : -1);
    tx = null;
  });
  modal.addEventListener("keydown", (e) => {
    if (set.length < 2) return;
    if (e.key === "ArrowLeft") step(-1);
    if (e.key === "ArrowRight") step(1);
  });

  const credItems = S.credentials.map((c) => ({
    t: c.t, d: `${c.by}, ${c.on}`, src: `${CRED}${c.id}-cert.webp`, alt: `${c.t} certificate`,
    links: [c.verify && [c.verify, "Verify"], c.pdf && [CRED + c.pdf, "Open PDF"]].filter(Boolean)
  }));
  const awardItems = S.awards.map((a) => ({ t: a.t, d: `${a.by}, ${a.on}`, src: `${CRED}${a.img}.webp`, alt: `${a.t} certificate` }));
  const artItem = (d) => ({ t: d.t, d: d.d, src: d.full || `assets/design/${d.f}.webp` });
  $$("#creds .cred").forEach((b) => b.addEventListener("click", () => open(credItems, +b.dataset.i, b)));
  $$("#awards .cred").forEach((b) => b.addEventListener("click", () => open(awardItems, +b.dataset.i, b)));
  $$(".gal").forEach((b) => b.addEventListener("click", () => {
    const visible = $$(".gal").filter((x) => !x.hidden);
    open(visible.map((x) => artItem(S.design[+x.dataset.i])), visible.indexOf(b), b);
  }));
  $$("[data-project]").forEach((b) => b.addEventListener("click", () => {
    const p = S.projects.find((x) => x.id === b.dataset.project);
    open([{ t: p.title, d: p.desc, src: p.img }], 0, b);
  }));
  $$("[data-embed]").forEach((b) => b.addEventListener("click", () => open([{
    t: $("h3", b).textContent, d: $("p", b).textContent, embed: b.dataset.embed,
    links: [[b.dataset.link, b.dataset.label]]
  }], 0, b)));

  /* ---------- School coins: flick, spin, tap ---------- */
  const COLORS = { auf: ["#1f3b9b", "#e6c84c", "#b5122f", "#f4f4f2"], "don-bosco": ["#04245f", "#ffbf0b", "#dd2c2c", "#0a8f43"] };
  const svg = (w, vb, body) => `<svg width="${w}" viewBox="${vb}" aria-hidden="true">${body}</svg>`;
  const bill = (c, d, n) => svg(50, "0 0 50 26", `<rect x="1" y="1" width="48" height="24" rx="3" fill="${c}" stroke="${d}" stroke-width="2"/><circle cx="25" cy="13" r="7.500" fill="none" stroke="${d}" stroke-width="1.5"/><text x="25" y="17" text-anchor="middle" font-family="Inter,Arial,sans-serif" font-weight="800" font-size="11" fill="${d}">₱</text><text x="5" y="9" font-family="Inter,Arial,sans-serif" font-weight="700" font-size="6" fill="${d}">${n}</text><text x="45" y="22.500" text-anchor="end" font-family="Inter,Arial,sans-serif" font-weight="700" font-size="6" fill="${d}">${n}</text>`);
  const peso = (a, b) => svg(24, "0 0 24 24", `<circle cx="12" cy="12" r="11" fill="${a}" stroke="${b}" stroke-width="2"/><circle cx="12" cy="12" r="7.800" fill="none" stroke="${b}" stroke-width="1"/><text x="12" y="16" text-anchor="middle" font-family="Inter,Arial,sans-serif" font-weight="800" font-size="11" fill="${b}">₱</text>`);
  const doodle = (w, path, c) => svg(w, "0 0 40 40", `<path d="${path}" fill="none" stroke="${c}" stroke-width="3.400" stroke-linecap="round" stroke-linejoin="round"/>`);
  const BURST = {
    money: [
      bill("#bfe3c4", "#1e6b3a", "500"), peso("#f6d978", "#8a6210"), bill("#cfe0f6", "#23508f", "1000"), peso("#e3e4e8", "#62646c"),
      bill("#f3d3c9", "#9a3f25", "20"), peso("#f6d978", "#8a6210"), bill("#d9cdf0", "#543a91", "100")
    ],
    ink: [
      /* quill */ svg(44, "0 0 48 48", '<path d="M44 4C28 5 14 15 11 33l-2 4 5-2C31 33 42 20 44 4Z" fill="#fdfdfb" stroke="#04245f" stroke-width="2.200" stroke-linejoin="round"/><path d="M5 44C14 30 24 19 38 10" fill="none" stroke="#04245f" stroke-width="2.200" stroke-linecap="round"/><path d="M18 24l1 7M25 18l2 8M31 13l2 8" stroke="#04245f" stroke-width="1.500" stroke-linecap="round"/>'),
      /* fountain pen */ svg(42, "0 0 48 48", '<g transform="rotate(45 24 24)"><rect x="19" y="1" width="10" height="25" rx="4" fill="#04245f"/><rect x="18" y="25" width="12" height="4" rx="1" fill="#ffbf0b"/><path d="M19 30h10l-5 16Z" fill="#e6e6ea" stroke="#55565e" stroke-width="1.600" stroke-linejoin="round"/><path d="M24 33v8" stroke="#55565e" stroke-width="1.600"/><circle cx="24" cy="33" r="1.700" fill="#55565e"/></g>'),
      doodle(34, "M4 22c4-12 9-12 10-2s6 10 9-2 8-10 13 2", "#ffbf0b"),
      /* star */ doodle(30, "M20 4l4.800 10.600 11.200 1.200-8.400 7.800 2.500 11.400L20 29l-10.100 6 2.500-11.400L4 15.800l11.200-1.200Z", "#dd2c2c"),
      /* pencil */ svg(40, "0 0 48 48", '<g transform="rotate(45 24 24)"><rect x="19" y="3" width="10" height="5" rx="2" fill="#f19aa5"/><rect x="19" y="8" width="10" height="3" fill="#b9b9be"/><rect x="19" y="11" width="10" height="22" fill="#ffbf0b"/><path d="M19 33h10l-5 12Z" fill="#f3d9b1"/><path d="M22.300 41h3.400L24 45Z" fill="#17171a"/></g>'),
      /* swirl */ doodle(30, "M20 20c0-3 5-3 5 1s-8 6-10 0 4-12 11-9 8 15 0 19-19 1-20-9", "#2f7de1"),
      /* ink drop */ svg(20, "0 0 24 32", '<path d="M12 2c5 8 9 12 9 18a9 9 0 0 1-18 0C3 14 7 10 12 2Z" fill="#04245f" stroke="#9db4e6" stroke-width="1.500"/><path d="M8 20a4 4 0 0 0 4 5" fill="none" stroke="#9db4e6" stroke-width="2" stroke-linecap="round"/>'),
      /* heart */ doodle(28, "M20 34C8 25 4 19 6 12c2-6 10-7 14 1 4-8 12-7 14-1 2 7-2 13-14 22Z", "#0a8f43")
    ]
  };
  function burst(coin) {
    if (!motion) return;
    const art = BURST[coin.dataset.burst], cols = COLORS[coin.dataset.school];
    const total = art ? 16 : 22;
    for (let i = 0; i < total; i++) {
      const p = document.createElement("span");
      p.className = art ? "confetti art" : "confetti";
      if (art) p.innerHTML = art[i % art.length]; else p.style.background = cols[i % cols.length];
      coin.append(p);
      /* art gets an even fan so every piece is readable; confetti scatters */
      const a = art ? (i + Math.random() * .7) / total * Math.PI * 2 : Math.random() * Math.PI * 2;
      const r = art ? 82 + Math.random() * 78 : 60 + Math.random() * 80;
      const tilt = art ? 45 : 360;
      gsap.timeline({ onComplete: () => p.remove() })
        .fromTo(p, { xPercent: -50, yPercent: -50, scale: .2, rotation: (Math.random() - .5) * tilt }, { x: Math.cos(a) * r, y: Math.sin(a) * r - 40, scale: art ? .85 + Math.random() * .4 : 1, rotation: "+=" + (Math.random() - .5) * (art ? 120 : 540), duration: art ? .75 : .55, ease: art ? "back.out(1.6)" : "power3.out" })
        .to(p, art
          ? { y: "+=150", x: "+=" + (Math.random() - .5) * 60, rotation: "+=" + (Math.random() - .5) * 160, rotationY: coin.dataset.burst === "money" ? 540 : 0, opacity: 0, duration: 1.5, ease: "power1.in" }
          : { y: "+=110", rotation: "+=200", opacity: 0, duration: .75, ease: "power1.in" });
    }
  }
  $$(".coin").forEach((coin) => {
    const inner = $(".coin-in", coin);
    for (let z = -3; z <= 3; z++) { const e = document.createElement("i"); e.style.transform = `translateZ(${z}px)`; inner.prepend(e); }
    let rot = 0, drag = null, block = false;
    const set = (v) => { rot = v; inner.style.transform = `rotateY(${v}deg)`; };
    const spin = (to, dur, ease) => {
      if (!motion) return set(to);
      const o = { v: rot };
      gsap.killTweensOf(coin, "spin");
      coin._tw && coin._tw.kill();
      coin._tw = gsap.to(o, { v: to, duration: dur, ease, onUpdate: () => set(o.v) });
    };
    const snap = (v) => Math.round(v / 180) * 180;
    coin._greet = () => { spin(snap(rot) + 360, 1.5, "power3.out"); coin.classList.add("shine"); };
    coin.addEventListener("click", () => {
      if (block) { block = false; return; }
      spin(snap(rot) + 540, 1.5, "back.out(1.25)");
      burst(coin);
    });
    coin.addEventListener("pointerdown", (e) => { if (e.button) return; block = false; drag = { x: e.clientX, r: rot, last: e.clientX, t: performance.now(), v: 0, moved: false, id: e.pointerId }; });
    coin.addEventListener("pointermove", (e) => {
      if (!drag || e.pointerId !== drag.id) return;
      if (!drag.moved && Math.abs(e.clientX - drag.x) < 6) return;
      if (!drag.moved) { drag.moved = true; coin._tw && coin._tw.kill(); coin.setPointerCapture(e.pointerId); }
      const now = performance.now();
      drag.v = drag.v * .5 + ((e.clientX - drag.last) / Math.max(8, now - drag.t)) * .5;
      drag.last = e.clientX; drag.t = now;
      set(drag.r + (e.clientX - drag.x) * 1.5);
    });
    const end = (e) => {
      if (!drag || e.pointerId !== drag.id) return;
      if (drag.moved) {
        block = true; setTimeout(() => { block = false; }, 60);
        const throwBy = Math.max(-1800, Math.min(1800, drag.v * 900));
        spin(snap(rot + throwBy), 1 + Math.min(1.6, Math.abs(throwBy) / 900), "power3.out");
        if (Math.abs(throwBy) > 500) burst(coin);
      }
      drag = null;
    };
    coin.addEventListener("pointerup", end);
    coin.addEventListener("pointercancel", end);
  });

  /* ---------- Copy email ---------- */
  $("#copyMail").addEventListener("click", async (e) => {
    const label = $("span", e.currentTarget);
    try { await navigator.clipboard.writeText("santosjakov@gmail.com"); label.textContent = "Copied"; }
    catch (err) { label.textContent = "Press Ctrl+C on the address"; }
    setTimeout(() => { label.textContent = "Copy address"; }, 2000);
  });

  /* ---------- Hero name: split into letters ---------- */
  $$(".word .row").forEach((l) => { l.innerHTML = l.textContent.split("").map((c) => `<i>${c}</i>`).join(""); });

  /* ---------- Hero name: fill the width on any screen ----------
     Pick a size from the height available, then use the font's width axis so both words span the hero. */
  const stackQuery = matchMedia("(max-width: 760px), (max-width: 1080px) and (max-aspect-ratio: 1/1)");
  const heroEl = $("#hero"), word = $(".word"), rows = $$(".word .row");
  const GAP = .24, CAP = .75;
  let lastW = 0, lastH = 0;
  function fitName(force) {
    const W = heroEl.clientWidth, H = innerHeight;
    if (!force && W === lastW && Math.abs(H - lastH) < 130) return; // ignore mobile address bar changes
    lastW = W; lastH = H;
    const stacked = stackQuery.matches;
    word.style.fontSize = "100px";
    const em = (row, stretch) => { row.style.fontStretch = stretch + "%"; return row.offsetWidth / 100; };
    const capMax = stacked ? Math.max(110, H * (H < 720 ? .2 : .25)) : Math.max(170, H * .4);
    /* Each word gets exactly half the width, so the gap (and the portrait) sits dead center. */
    const half = (fs) => (W / fs - GAP) / 2;
    let fs = capMax / CAP;
    const narrowest = em(rows[1], 75), widest = em(rows[0], 100);
    if (half(fs) < narrowest) fs = W / (2 * narrowest + GAP);
    else if (half(fs) > widest) fs = W / (2 * widest + GAP);
    const target = half(fs);
    rows.forEach((row) => {
      let lo = 75, hi = 100;
      for (let i = 0; i < 8; i++) { const mid = (lo + hi) / 2; if (em(row, mid) < target) lo = mid; else hi = mid; }
      em(row, lo);
    });
    word.style.fontSize = fs + "px";
    const tall = stacked ? Math.min(1.7, Math.max(1, capMax / (fs * CAP))) : 1;
    heroEl.style.setProperty("--stretch", tall.toFixed(3));
    heroEl.style.setProperty("--cap", (fs * CAP * tall).toFixed(1) + "px");
  }
  fitName(true);
  addEventListener("resize", () => fitName(false));
  if (document.fonts) document.fonts.load("80px 'League Gothic'").then(() => { fitName(true); if (motion) ScrollTrigger.refresh(); });

  if (!motion) { root.classList.add("ready"); $$(".xp-item").forEach((x) => x.classList.add("lit")); startTyping(); return; }

  /* ========== Motion from here down ========== */
  /* Intro */
  const begin = () => {
    root.classList.add("ready");
    gsap.timeline({ defaults: { ease: "power4.out" } })
      .from(".word i", { yPercent: 60, opacity: 0, duration: 1.3, stagger: .045, clearProps: "opacity" }, .05)
      .from(".halo-glass, .halo-ring", { scale: .2, opacity: 0, duration: 1.6, ease: "expo.out", clearProps: "transform,opacity" }, .3)
      .from(".halo-glow", { opacity: 0, duration: 1.8, clearProps: "opacity" }, .4)
      .from(".figure img", { scale: 1.25, yPercent: 14, opacity: 0, duration: 1.7, ease: "expo.out" }, .35)
      .from([".role", ".intro", ".hero .cta"], { y: 30, opacity: 0, duration: 1, stagger: .1, clearProps: "transform,opacity" }, 1.1)
      .from(".stats li", { x: 50, opacity: 0, duration: 1, stagger: .12, clearProps: "transform,opacity" }, 1.1)
      .from(".float-chips .glass", { scale: .4, opacity: 0, duration: 1, stagger: .14, ease: "back.out(1.8)", clearProps: "opacity" }, 1.3)
      .from(".nav", { y: -70, opacity: 0, duration: 1, clearProps: "transform,opacity" }, .5);
    setTimeout(startTyping, 1100);
  };
  const fonts = document.fonts ? Promise.all([document.fonts.load("80px 'League Gothic'"), document.fonts.load("400 16px Inter")]) : Promise.resolve();
  Promise.race([fonts, new Promise((r) => setTimeout(r, 1200))]).then(begin, begin);

  /* Parallax */
  const heroST = () => ({ trigger: "#hero", start: "top top", end: "bottom top", scrub: true });
  /* same distance as the portrait, so the ring never slides into its faded edge */
  gsap.to(".scene", { y: () => $(".figure").offsetHeight * .08, ease: "none", scrollTrigger: { ...heroST(), invalidateOnRefresh: true } });
  gsap.to(".figure", { yPercent: 8, ease: "none", scrollTrigger: heroST() });
  const small = stackQuery.matches;
  gsap.to(".float-chips", { y: small ? -90 : -150, ease: "none", scrollTrigger: heroST() });
  gsap.to(small ? ".hero-text" : [".hero-text", ".stats"], { y: small ? -30 : -90, ease: "none", scrollTrigger: heroST() });
  gsap.to(".word .row:first-child", { xPercent: -14, yPercent: 30, ease: "none", scrollTrigger: heroST() });
  gsap.to(".word .row:last-child", { xPercent: 14, yPercent: 30, ease: "none", scrollTrigger: heroST() });

  /* Images drift inside their frames */
  $$(".pic img, .cover img, .gal img").forEach((im) => gsap.fromTo(im, { yPercent: -4 }, { yPercent: 4, ease: "none", scrollTrigger: { trigger: im.parentElement, start: "top bottom", end: "bottom top", scrub: true } }));
  if (innerWidth > 900) {
    gsap.fromTo(".about-side", { y: 90 }, { y: -60, ease: "none", scrollTrigger: { trigger: ".about", start: "top bottom", end: "bottom top", scrub: .6 } });
  }
  /* Lead paragraph lights up word by word */
  const lede = $(".lede");
  lede.innerHTML = lede.textContent.trim().split(/\s+/).map((w) => `<span>${esc(w)}</span>`).join(" ");
  gsap.fromTo($$("span", lede), { opacity: .14 }, { opacity: 1, stagger: .06, ease: "none", scrollTrigger: { trigger: lede, start: "top 88%", end: "top 42%", scrub: true } });

  /* Marquees: speed up and lean with scroll velocity */
  const marquees = $$(".mq").map((el) => {
    const track = $(".mq-track", el);
    const set = document.createElement("div");
    set.className = "mq-set";
    set.append(...track.childNodes);
    track.append(set);
    const copies = Math.max(1, Math.ceil(innerWidth * 1.1 / Math.max(200, set.offsetWidth)));
    for (let i = 0; i < copies; i++) track.append(set.cloneNode(true));
    const m = { el, track, set, base: +el.dataset.speed, x: 0, w: 0, on: false, hold: 1 };
    const size = () => { m.w = set.offsetWidth; };
    new ResizeObserver(size).observe(set); size();
    new IntersectionObserver((en) => { m.on = en[0].isIntersecting; }).observe(el);
    el.addEventListener("pointerenter", () => { m.hold = .18; });
    el.addEventListener("pointerleave", () => { m.hold = 1; });
    return m;
  });
  let boost = 0;
  gsap.ticker.add((t, dt) => {
    const v = lenis ? lenis.velocity : 0;
    boost += (v - boost) * .12;
    for (const m of marquees) {
      if (!m.on || !m.w) continue;
      m.speed = (m.speed || m.base) + (m.base * m.hold * (1 + Math.min(Math.abs(boost) * .16, 5)) * (boost < -1 ? -1 : 1) - (m.speed || m.base)) * .1;
      m.x = (((m.x - m.speed * dt / 1000) % m.w) - m.w) % m.w;
      m.track.style.transform = `translate3d(${m.x.toFixed(2)}px,0,0)`;
    }
  });

  $$(".blob-wrap").forEach((b) => gsap.to(b, {
    y: () => innerHeight * 1.5 * parseFloat(b.dataset.depth), ease: "none",
    scrollTrigger: { start: 0, end: "max", scrub: 1, invalidateOnRefresh: true }
  }));
  if (innerWidth > 900) $$(".title").forEach((t) => {
    gsap.fromTo(t, { x: 40 }, { x: 0, ease: "none", scrollTrigger: { trigger: t, start: "top bottom", end: "top 62%", scrub: .6 } });
  });

  /* Timeline: the rail fills with scroll and each coin greets you once */
  gsap.fromTo(".xp-rail i", { scaleY: 0 }, { scaleY: 1, ease: "none", scrollTrigger: { trigger: ".xp", start: "top 72%", end: "bottom 62%", scrub: .4 } });
  $$(".xp-item").forEach((it) => ScrollTrigger.create({ trigger: it, start: "top 66%", onEnter: () => it.classList.add("lit"), onLeaveBack: () => it.classList.remove("lit") }));
  $$(".coin").forEach((coin) => ScrollTrigger.create({ trigger: coin, start: "top 80%", once: true, onEnter: () => coin._greet() }));

  /* Reveals */
  function reveal(sel, from, clear = "transform,opacity") {
    const els = $$(sel);
    gsap.set(els, { opacity: 0, ...from });
    ScrollTrigger.batch(els, {
      start: "top 90%", once: true,
      onEnter: (b) => gsap.to(b, { opacity: 1, y: 0, scale: 1, duration: 1, stagger: .09, ease: "power3.out", clearProps: clear })
    });
  }
  reveal(".rv", { y: 56 });
  reveal(".title, .subtitle", { y: 60 }, "opacity"); // keep the parallax transform on titles
  reveal(".tile", { y: 80, scale: .95 });
  reveal(".gal", { y: 46, scale: .92 });
  reveal(".cred", { y: 50, scale: .95 });
  reveal(".contact-card", { y: 90, scale: .95 });

  addEventListener("load", () => ScrollTrigger.refresh());

  /* If scrolling stays under about 50fps, drop the costliest glass blur */
  let frames = 0, spent = 0;
  gsap.ticker.add((t, dt) => {
    if (root.classList.contains("lite") || !lenis || Math.abs(lenis.velocity) < 2 || dt > 200) return;
    frames++; spent += dt;
    if (frames < 60) return;
    if (spent / frames > 20) root.classList.add("lite");
    frames = spent = 0;
  });

  if (!finePointer) {
    /* Touch: cards react as they pass the middle of the screen */
    const io = new IntersectionObserver((en) => en.forEach((e) => e.target.classList.toggle("in-focus", e.isIntersecting)), { rootMargin: "-42% 0px -42% 0px" });
    $$(".tile-in, .video, .cred, .xp .card").forEach((el) => io.observe(el));
    return;
  }

  /* Pointer highlight and tilt */
  $$(".glass").forEach((g) => {
    if (g.matches(".modal-panel, .filters, .menu, .halo-glass, .pills *, .ribbon")) return;
    const s = document.createElement("span");
    s.className = "sheen"; s.setAttribute("aria-hidden", "true"); s.innerHTML = "<i></i>";
    g.append(s);
    const dot = s.firstChild;
    const sx = gsap.quickTo(dot, "x", { duration: .4, ease: "power2" }), sy = gsap.quickTo(dot, "y", { duration: .4, ease: "power2" });
    g.addEventListener("pointermove", (e) => { const r = g.getBoundingClientRect(); sx(e.clientX - r.left); sy(e.clientY - r.top); });
  });
  $$(".tilt").forEach((el) => {
    const amt = el.matches(".tile.xl .tile-in") ? 3.5 : 6;
    const lift = -8;
    el.addEventListener("pointermove", (e) => {
      const r = el.getBoundingClientRect();
      const x = (e.clientX - r.left) / r.width - .5, y = (e.clientY - r.top) / r.height - .5;
      gsap.to(el, { rotateY: x * amt, rotateX: -y * amt, y: lift, transformPerspective: 1000, duration: .5, ease: "power2.out", overwrite: "auto" });
    });
    el.addEventListener("pointerleave", () => gsap.to(el, { rotateX: 0, rotateY: 0, y: 0, duration: .9, ease: "elastic.out(1,.6)", overwrite: "auto" }));
  });

  /* Hero: layers follow the pointer at different depths */
  const hero = $("#hero");
  const layers = $$("[data-mouse]").map((el) => ({ d: +el.dataset.mouse, x: gsap.quickTo(el, "x", { duration: .9, ease: "power3" }), y: gsap.quickTo(el, "y", { duration: .9, ease: "power3" }) }));
  hero.addEventListener("pointermove", (e) => {
    const nx = e.clientX / innerWidth - .5, ny = e.clientY / innerHeight - .5;
    layers.forEach((l) => { l.x(nx * l.d); l.y(ny * l.d * .6); });
  });
  hero.addEventListener("pointerleave", () => { layers.forEach((l) => { l.x(0); l.y(0); }); });

  /* Magnetic buttons */
  $$(".magnetic").forEach((el) => {
    const inner = $("span", el);
    el.addEventListener("pointermove", (e) => {
      const r = el.getBoundingClientRect();
      const x = e.clientX - r.left - r.width / 2, y = e.clientY - r.top - r.height / 2;
      gsap.to(el, { x: x * .26, y: y * .34, duration: .45, ease: "power3.out" });
      if (!el.matches(".mail")) gsap.to(inner, { x: x * .12, y: y * .16, duration: .45, ease: "power3.out" });
    });
    el.addEventListener("pointerleave", () => gsap.to([el, inner], { x: 0, y: 0, duration: .9, ease: "elastic.out(1,.45)" }));
  });

  /* Custom cursor */
  root.classList.add("has-cursor");
  const dot = $(".c-dot"), ring = $(".c-ring");
  const rx = gsap.quickTo(ring, "x", { duration: .42, ease: "power3" }), ry = gsap.quickTo(ring, "y", { duration: .42, ease: "power3" });
  let first = true;
  addEventListener("pointermove", (e) => {
    gsap.set(dot, { x: e.clientX, y: e.clientY });
    if (first) { gsap.set(ring, { x: e.clientX, y: e.clientY }); first = false; }
    rx(e.clientX); ry(e.clientY);
    cursor.classList.add("on");
    const t = e.target.closest ? e.target : document.body;
    const tile = !!t.closest("[data-cursor]");
    cursor.classList.toggle("tile", tile);
    cursor.classList.toggle("link", !tile && !!t.closest("a, button"));
  }, { passive: true });
  addEventListener("pointerdown", () => cursor.classList.add("down"));
  addEventListener("pointerup", () => cursor.classList.remove("down"));
  root.addEventListener("pointerleave", () => cursor.classList.remove("on"));
})();
