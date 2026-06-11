/* ============================================================
   RENDR — shared interaction layer
   Requires: GSAP + ScrollTrigger (loaded before this file)
   ============================================================ */
(function () {
  "use strict";

  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const fine = window.matchMedia("(pointer: fine)").matches;
  const hasGSAP = typeof window.gsap !== "undefined";
  if (hasGSAP && window.ScrollTrigger) gsap.registerPlugin(ScrollTrigger);

  /* -------------------------------------------------- Loader */
  function runLoader() {
    const loader = document.getElementById("loader");
    if (!loader) { document.body.classList.add("loaded"); initHero(); return; }
    const letters = loader.querySelectorAll(".loader-mark span");
    const sub = loader.querySelector(".loader-sub");
    const bar = loader.querySelector(".loader-bar");

    if (reduceMotion || !hasGSAP) {
      loader.style.display = "none";
      document.body.classList.add("loaded");
      initHero();
      return;
    }

    const tl = gsap.timeline({
      onComplete() { loader.style.display = "none"; ScrollTrigger.refresh(); }
    });
    tl.set("body", { overflow: "hidden" })
      .to(letters, { y: 0, duration: 0.7, stagger: 0.07, ease: "power3.out" }, 0.25)
      .to(sub, { opacity: 1, duration: 0.5 }, "-=0.3")
      .to(bar, { width: "100%", duration: 0.9, ease: "power2.inOut" }, 0.3)
      .to(loader, { yPercent: -100, duration: 0.8, ease: "power4.inOut" }, "+=0.25")
      .set("body", { overflow: "" })
      .add(() => { document.body.classList.add("loaded"); initHero(); }, "-=0.5");
  }

  /* -------------------------------------------------- Custom cursor */
  function initCursor() {
    if (!fine || reduceMotion) return;
    const dot = document.createElement("div");
    const ring = document.createElement("div");
    dot.className = "cursor-dot"; ring.className = "cursor-ring";
    document.body.append(dot, ring);
    document.body.classList.add("cursor-on");

    let mx = innerWidth / 2, my = innerHeight / 2, rx = mx, ry = my;
    window.addEventListener("mousemove", (e) => {
      mx = e.clientX; my = e.clientY;
      dot.style.transform = `translate(${mx}px, ${my}px) translate(-50%, -50%)`;
    });
    (function loop() {
      rx += (mx - rx) * 0.16; ry += (my - ry) * 0.16;
      ring.style.transform = `translate(${rx}px, ${ry}px) translate(-50%, -50%)`;
      requestAnimationFrame(loop);
    })();

    const hot = "a, button, .card, .work-card, .member, input, select, textarea, [data-cursor]";
    document.addEventListener("mouseover", (e) => {
      if (e.target.closest(hot)) ring.classList.add("is-active");
    });
    document.addEventListener("mouseout", (e) => {
      if (e.target.closest(hot)) ring.classList.remove("is-active");
    });
  }

  /* -------------------------------------------------- Particle network */
  function initNetwork() {
    const canvas = document.getElementById("net");
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    let w, h, dpr, nodes = [], mouse = { x: -999, y: -999 };
    const COUNT = reduceMotion ? 26 : Math.min(70, Math.floor(window.innerWidth / 20));

    function resize() {
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = canvas.clientWidth; h = canvas.clientHeight;
      canvas.width = w * dpr; canvas.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }
    function make() {
      nodes = Array.from({ length: COUNT }, () => ({
        x: Math.random() * w, y: Math.random() * h,
        vx: (Math.random() - 0.5) * 0.28, vy: (Math.random() - 0.5) * 0.28
      }));
    }
    function frame() {
      ctx.clearRect(0, 0, w, h);
      for (const n of nodes) {
        n.x += n.vx; n.y += n.vy;
        if (n.x < 0 || n.x > w) n.vx *= -1;
        if (n.y < 0 || n.y > h) n.vy *= -1;
        const dxm = n.x - mouse.x, dym = n.y - mouse.y;
        const dm = Math.hypot(dxm, dym);
        if (dm < 130) { n.x += dxm / dm * 0.5; n.y += dym / dm * 0.5; }
      }
      for (let i = 0; i < nodes.length; i++) {
        for (let j = i + 1; j < nodes.length; j++) {
          const a = nodes[i], b = nodes[j];
          const d = Math.hypot(a.x - b.x, a.y - b.y);
          if (d < 128) {
            ctx.strokeStyle = `rgba(74,106,154,${0.16 * (1 - d / 128)})`;
            ctx.lineWidth = 1;
            ctx.beginPath(); ctx.moveTo(a.x, a.y); ctx.lineTo(b.x, b.y); ctx.stroke();
          }
        }
      }
      for (const n of nodes) {
        ctx.fillStyle = "rgba(74,106,154,0.55)";
        ctx.beginPath(); ctx.arc(n.x, n.y, 1.5, 0, Math.PI * 2); ctx.fill();
      }
      raf = requestAnimationFrame(frame);
    }
    let raf;
    window.addEventListener("mousemove", (e) => {
      const r = canvas.getBoundingClientRect();
      mouse.x = e.clientX - r.left; mouse.y = e.clientY - r.top;
    });
    window.addEventListener("resize", () => { resize(); make(); });
    resize(); make(); frame();
  }

  /* -------------------------------------------------- Hero entrance */
  function initHero() {
    const h1 = document.querySelector(".hero h1[data-split]");
    if (h1 && hasGSAP && !h1.dataset.done) {
      h1.dataset.done = "1";
      const text = h1.textContent.trim();
      h1.innerHTML = "";
      [...text].forEach((ch) => {
        const span = document.createElement("span");
        span.className = "char";
        span.textContent = ch === " " ? " " : ch;
        h1.appendChild(span);
      });
      if (!reduceMotion) {
        gsap.from(h1.querySelectorAll(".char"), {
          yPercent: 120, opacity: 0, duration: 0.8, ease: "power4.out", stagger: 0.04
        });
      }
    }
    if (!hasGSAP || reduceMotion) return;
    if (!document.querySelector(".hero")) return; // inner pages use .page-hero
    const tl = gsap.timeline({ delay: 0.1 });
    tl.from(".hero-eyebrow", { opacity: 0, y: 20, duration: 0.6 }, 0.2)
      .from(".hero-tag", { opacity: 0, y: 20, duration: 0.6 }, "-=0.3")
      .from(".hero-sub", { opacity: 0, y: 20, duration: 0.6 }, "-=0.35")
      .from(".hero-actions", { opacity: 0, y: 20, duration: 0.6 }, "-=0.35")
      .from(".hero-scroll, .hero-index", { opacity: 0, duration: 0.6 }, "-=0.3");
  }

  /* -------------------------------------------------- Scroll reveals */
  function initReveals() {
    if (!hasGSAP) { document.querySelectorAll(".reveal").forEach(el => el.style.opacity = 1); return; }
    if (reduceMotion) { gsap.set(".reveal", { opacity: 1 }); return; }

    gsap.utils.toArray(".reveal").forEach((el) => {
      gsap.fromTo(el, { opacity: 0, y: 42 }, {
        opacity: 1, y: 0, duration: 0.9, ease: "power3.out",
        scrollTrigger: { trigger: el, start: "top 86%", once: true }
      });
    });

    // staggered groups
    gsap.utils.toArray("[data-stagger]").forEach((group) => {
      const kids = group.children;
      gsap.fromTo(kids, { opacity: 0, y: 50 }, {
        opacity: 1, y: 0, duration: 0.8, ease: "power3.out", stagger: 0.12,
        scrollTrigger: { trigger: group, start: "top 82%", once: true }
      });
    });

    // line-by-line headline reveal
    gsap.utils.toArray("[data-lines] > *").forEach((line) => {
      gsap.fromTo(line, { yPercent: 110 }, {
        yPercent: 0, duration: 1, ease: "power4.out",
        scrollTrigger: { trigger: line, start: "top 90%", once: true }
      });
    });

    // count-up numbers
    gsap.utils.toArray("[data-count]").forEach((el) => {
      const end = parseFloat(el.dataset.count);
      const obj = { v: 0 };
      gsap.to(obj, {
        v: end, duration: 1.6, ease: "power2.out",
        scrollTrigger: { trigger: el, start: "top 88%", once: true },
        onUpdate() { el.textContent = Math.round(obj.v); }
      });
    });
  }

  /* -------------------------------------------------- Navbar + menu */
  function initNav() {
    const nav = document.querySelector(".nav");
    if (nav) {
      const onScroll = () => nav.classList.toggle("scrolled", window.scrollY > 30);
      onScroll();
      window.addEventListener("scroll", onScroll, { passive: true });
    }
    const toggle = document.querySelector(".nav-toggle");
    const menu = document.getElementById("mobileMenu");
    if (toggle && menu) {
      const close = () => { toggle.classList.remove("open"); menu.classList.remove("open"); document.body.style.overflow = ""; };
      toggle.addEventListener("click", () => {
        const open = menu.classList.toggle("open");
        toggle.classList.toggle("open", open);
        document.body.style.overflow = open ? "hidden" : "";
      });
      menu.querySelectorAll("a").forEach(a => a.addEventListener("click", close));
    }
  }

  /* -------------------------------------------------- Smooth anchors */
  function initAnchors() {
    document.querySelectorAll('a[href^="#"]').forEach((a) => {
      a.addEventListener("click", (e) => {
        const id = a.getAttribute("href");
        if (id.length < 2) return;
        const target = document.querySelector(id);
        if (!target) return;
        e.preventDefault();
        const y = target.getBoundingClientRect().top + window.scrollY - 70;
        window.scrollTo({ top: y, behavior: reduceMotion ? "auto" : "smooth" });
      });
    });
  }

  /* -------------------------------------------------- Portfolio mouse-reveal mask */
  function initRevealMask() {
    if (!fine || reduceMotion) return;
    document.querySelectorAll("[data-mask]").forEach((zone) => {
      const img = zone.querySelector(".mask-reveal");
      if (!img) return;
      zone.addEventListener("mouseenter", () => gsap.to(img, { autoAlpha: 1, scale: 1, duration: 0.4, ease: "power2.out" }));
      zone.addEventListener("mouseleave", () => gsap.to(img, { autoAlpha: 0, scale: 0.9, duration: 0.4, ease: "power2.out" }));
      zone.addEventListener("mousemove", (e) => {
        const r = zone.getBoundingClientRect();
        gsap.to(img, { x: e.clientX - r.left, y: e.clientY - r.top, duration: 0.5, ease: "power2.out" });
      });
    });
  }

  /* -------------------------------------------------- Work filters */
  function initFilters() {
    const filters = document.querySelectorAll(".filter");
    if (!filters.length) return;
    const items = document.querySelectorAll("[data-cats]");
    filters.forEach((f) => f.addEventListener("click", () => {
      filters.forEach(x => x.classList.remove("active"));
      f.classList.add("active");
      const cat = f.dataset.filter;
      items.forEach((it) => {
        const show = cat === "all" || it.dataset.cats.split(" ").includes(cat);
        if (hasGSAP && !reduceMotion) {
          gsap.to(it, { autoAlpha: show ? 1 : 0, scale: show ? 1 : 0.96, duration: 0.4, ease: "power2.out",
            onStart() { if (show) it.style.display = ""; },
            onComplete() { if (!show) it.style.display = "none"; } });
        } else { it.style.display = show ? "" : "none"; }
      });
    }));
  }

  /* -------------------------------------------------- Contact form (demo) */
  function initForm() {
    const form = document.getElementById("contactForm");
    if (!form) return;
    const msg = document.getElementById("formMsg");
    form.addEventListener("submit", (e) => {
      e.preventDefault();
      if (!form.checkValidity()) { form.reportValidity(); return; }
      msg.textContent = "Thanks — message sent. We respond within 24 hours.";
      msg.className = "msg-ok";
      form.reset();
      setTimeout(() => { msg.textContent = ""; msg.className = ""; }, 6000);
    });
  }

  /* -------------------------------------------------- Footer year */
  function initYear() {
    document.querySelectorAll("[data-year]").forEach(el => el.textContent = new Date().getFullYear());
  }

  /* -------------------------------------------------- Boot */
  document.addEventListener("DOMContentLoaded", () => {
    initCursor();
    initNetwork();
    initNav();
    initAnchors();
    initReveals();
    initRevealMask();
    initFilters();
    initForm();
    initYear();
    runLoader();
  });
})();
