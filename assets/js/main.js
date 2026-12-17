/* Shoaib Akhtar — Portfolio interactions (no dependencies) */
(function () {
  "use strict";

  var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var clamp = function (v, a, b) { return Math.min(b, Math.max(a, v)); };
  var lerp = function (a, b, t) { return a + (b - a) * t; };
  var easeOut = function (t) { return 1 - (1 - t) * (1 - t); };

  /* ---------- Navbar menu ---------- */
  var nav = document.querySelector(".nav");
  if (nav) {
    var toggle = nav.querySelector(".nav-toggle");
    toggle.addEventListener("click", function () {
      var open = nav.classList.toggle("open");
      toggle.setAttribute("aria-expanded", open ? "true" : "false");
    });
    nav.querySelectorAll(".nav-menu a").forEach(function (a) {
      a.addEventListener("click", function () {
        nav.classList.remove("open");
        toggle.setAttribute("aria-expanded", "false");
      });
    });
    document.addEventListener("click", function (e) {
      if (!nav.contains(e.target)) { nav.classList.remove("open"); toggle.setAttribute("aria-expanded", "false"); }
    });
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape") { nav.classList.remove("open"); toggle.setAttribute("aria-expanded", "false"); }
    });
  }

  /* ---------- Letter-roll hover text ---------- */
  document.querySelectorAll("[data-roll]").forEach(function (el) {
    var text = el.textContent;
    el.textContent = "";
    el.classList.add("roll");
    el.setAttribute("aria-label", text);
    Array.prototype.forEach.call(text, function (c, i) {
      var s = document.createElement("span");
      s.className = "ch";
      s.setAttribute("aria-hidden", "true");
      s.setAttribute("data-c", c);
      s.textContent = c;
      s.style.transitionDelay = (i * 0.018) + "s";
      el.appendChild(s);
    });
  });

  /* ---------- Split headings into words / letters ---------- */
  document.querySelectorAll("[data-split]").forEach(function (el) {
    var mode = el.getAttribute("data-split"); // "words" | "letters"
    var lines = el.innerHTML.split(/<br\s*\/?>/i);
    var i = 0;
    el.innerHTML = lines.map(function (line) {
      var tmp = document.createElement("div");
      tmp.innerHTML = line;
      var text = tmp.textContent.trim();
      return text.split(/\s+/).map(function (word) {
        if (mode !== "letters") {
          return '<span class="unit"><span style="transition-delay:' + (i++ * 0.06).toFixed(3) + 's">' + word + "</span></span>";
        }
        // letters: keep each word together so it never breaks mid-word
        return '<span style="display:inline-block;white-space:nowrap">' + Array.from(word).map(function (c) {
          return '<span class="unit"><span style="transition-delay:' + (i++ * 0.025).toFixed(3) + 's">' + c + "</span></span>";
        }).join("") + "</span>";
      }).join(" ");
    }).join("<br>");
    el.classList.add("split");
  });

  /* ---------- Reveal on scroll ---------- */
  var revealEls = document.querySelectorAll(".reveal, .split");
  if ("IntersectionObserver" in window && !reduceMotion) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) { en.target.classList.add("in"); io.unobserve(en.target); }
      });
    }, { rootMargin: "0px 0px -8% 0px", threshold: 0.12 });
    revealEls.forEach(function (el) { io.observe(el); });
  } else {
    revealEls.forEach(function (el) { el.classList.add("in"); });
  }

  /* ---------- Statement: words light up while scrolling ---------- */
  var statement = document.querySelector(".statement p");
  var words = [];
  if (statement) {
    statement.innerHTML = statement.textContent.trim().split(/\s+/).map(function (w) {
      return '<span class="w">' + w + "</span>";
    }).join(" ");
    words = Array.prototype.slice.call(statement.querySelectorAll(".w"));
  }
  function updateStatement() {
    if (!statement) return;
    var r = statement.getBoundingClientRect();
    var vh = window.innerHeight;
    // 0 when the paragraph enters at 85% of the screen, 1 when it reaches 35%
    var p = clamp((vh * 0.85 - r.top) / (vh * 0.5 + r.height * 0.5), 0, 1);
    var lit = Math.round(p * words.length);
    for (var k = 0; k < words.length; k++) words[k].classList.toggle("lit", k < lit);
  }

  /* ---------- Hero → About 3D flip card ---------- */
  var track = document.querySelector(".flip-track");
  var card = document.querySelector(".flip-card");
  var inner = card && card.querySelector(".flip-inner");
  var heroSlot = document.querySelector(".hero-slot");
  var aboutSlot = document.querySelector(".about-slot");
  var geo = null;
  var tilt = { x: 0, y: 0 };

  function docRect(el) {
    var r = el.getBoundingClientRect();
    var t = track.getBoundingClientRect();
    return { left: r.left - t.left, top: r.top - t.top, width: r.width, height: r.height, docTop: r.top + window.scrollY };
  }

  function measureCard() {
    if (!card) return;
    var a = docRect(aboutSlot);
    var w = a.width, h = a.height;
    // hero slot is a transformed (scale .5) element — use its untransformed box centre
    var hs = heroSlot.getBoundingClientRect();
    var t = track.getBoundingClientRect();
    var heroCx = hs.left - t.left + hs.width / 2;
    var heroCy = hs.top - t.top + hs.height / 2;
    var aboutCx = a.left + w / 2, aboutCy = a.top + h / 2;
    var vh = window.innerHeight;
    card.style.width = w + "px";
    card.style.height = h + "px";
    card.style.left = a.left + "px";
    card.style.top = a.top + "px";
    geo = {
      dx: heroCx - aboutCx,
      dy: heroCy - aboutCy,
      startScale: (hs.width / w) || 0.5,
      range: Math.max(1, a.docTop - Math.max(0, (vh - h) / 2))
    };
  }

  function updateCard() {
    if (!card || !geo) return;
    var p = reduceMotion ? 1 : clamp(window.scrollY / geo.range, 0, 1);
    var e = easeOut(p);
    var s = lerp(geo.startScale, 1, e);
    card.style.transform = "translate3d(" + (geo.dx * (1 - e)).toFixed(2) + "px," + (geo.dy * (1 - e)).toFixed(2) + "px,0) scale(" + s.toFixed(4) + ")";
    var k = 1 - e; // tilt only while the card sits in the hero
    inner.style.transform = "rotateY(" + (180 * (1 - e) + tilt.y * k).toFixed(2) + "deg) rotateX(" + (tilt.x * k).toFixed(2) + "deg)";
  }


  /* ==========================================================
     HERO — role scramble, magnetic letters, sticker parallax,
     card tilt and live counters
     ========================================================== */
  var heroTitle = document.querySelector(".hero-title");
  if (heroTitle) {
    var ROLES = [
      ["SOFTWARE", "ENGINEER"],
      ["DIGITAL", "MARKETER"],
      ["AI APP", "BUILDER"],
      ["META ADS", "EXPERT"]
    ];
    var GLYPHS = "ABCDEFGHIJKLMNOPQRSTUVWXYZ#%&*+=/<>0123456789";
    var lines = heroTitle.querySelectorAll(".line");
    var offsets = [[], []]; // per-letter magnet offsets, survive re-renders
    var roleIndex = 0;

    var render = function (lineEl, chars) {
      // chars: [{c, s}] s = still scrambling
      var spans = lineEl.children;
      while (spans.length < chars.length) { var sp = document.createElement("span"); sp.className = "c"; lineEl.appendChild(sp); }
      while (spans.length > chars.length) lineEl.removeChild(lineEl.lastChild);
      for (var i = 0; i < chars.length; i++) {
        var el = spans[i], ch = chars[i];
        var txt = ch.c === " " ? "\u00a0" : ch.c;
        if (el.textContent !== txt) el.textContent = txt;
        el.className = "c" + (ch.s ? " s" : "") + (ch.c === " " ? " sp" : "");
      }
    };

    // Fit: shrink the title just enough that the longest role fits the screen
    var fitTitle = function () {
      heroTitle.style.setProperty("--fit", 1);
      var probe = document.createElement("span");
      probe.style.cssText = "position:absolute;visibility:hidden;white-space:nowrap;font:inherit;letter-spacing:inherit";
      heroTitle.appendChild(probe);
      var max = 0;
      ROLES.forEach(function (r) { r.forEach(function (t) { probe.textContent = t; max = Math.max(max, probe.getBoundingClientRect().width); }); });
      heroTitle.removeChild(probe);
      var avail = Math.min(window.innerWidth, 1440) - 48;
      heroTitle.style.setProperty("--fit", Math.min(1, avail / max).toFixed(3));
    };

    var scrambleTo = function (role, done) {
      var start = performance.now();
      var plans = [0, 1].map(function (li) {
        var from = lines[li].textContent.replace(/\u00a0/g, " ");
        var to = role[li];
        var n = Math.max(from.length, to.length);
        var p = [];
        for (var i = 0; i < n; i++) p.push({ to: to[i] || "", at: 120 + i * 55 + Math.random() * 260 });
        return p;
      });
      var tick = function (now) {
        var t = now - start, busy = false;
        plans.forEach(function (plan, li) {
          var chars = [];
          plan.forEach(function (q) {
            if (t >= q.at) { if (q.to) chars.push({ c: q.to, s: false }); }
            else {
              busy = true;
              chars.push(q.to === " " ? { c: " ", s: false } : { c: GLYPHS[(Math.random() * GLYPHS.length) | 0], s: true });
            }
          });
          render(lines[li], chars);
        });
        if (busy) requestAnimationFrame(tick); else if (done) done();
      };
      requestAnimationFrame(tick);
    };

    fitTitle();
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(function () { fitTitle(); onResize(); });
    window.addEventListener("resize", fitTitle);

    // Initial state: render first role as letters, then decode it in
    render(lines[0], Array.from(ROLES[0][0]).map(function (c) { return { c: c, s: false }; }));
    render(lines[1], Array.from(ROLES[0][1]).map(function (c) { return { c: c, s: false }; }));

    var heroVisible = true, cycleTimer = null;
    var cycle = function () {
      clearTimeout(cycleTimer);
      cycleTimer = setTimeout(function () {
        if (!heroVisible || document.hidden) { cycle(); return; }
        roleIndex = (roleIndex + 1) % ROLES.length;
        scrambleTo(ROLES[roleIndex], cycle);
      }, roleIndex === 0 ? 3200 : 2400);
    };
    if (!reduceMotion) {
      // decode-in on load
      lines.forEach(function (l) { l.textContent = ""; });
      scrambleTo(ROLES[0], cycle);
      if ("IntersectionObserver" in window) {
        new IntersectionObserver(function (en) { heroVisible = en[0].isIntersecting; }).observe(document.querySelector(".hero"));
      }
    }

    /* ---- pointer: magnetic letters, sticker parallax, card tilt ---- */
    var ptr = { x: -9999, y: -9999, active: false };
    var norm = { x: 0, y: 0 }, normT = { x: 0, y: 0 };
    var stickersEls = document.querySelectorAll(".sticker");
    var R = 230, PUSH = 34;

    var onMove = function (x, y) {
      ptr.x = x; ptr.y = y; ptr.active = true;
      normT.x = x / window.innerWidth - 0.5;
      normT.y = y / window.innerHeight - 0.5;
    };
    window.addEventListener("pointermove", function (e) { onMove(e.clientX, e.clientY); }, { passive: true });
    document.addEventListener("pointerleave", function () { ptr.active = false; normT.x = normT.y = 0; });
    window.addEventListener("touchend", function () { ptr.active = false; });

    // Phones: tilt the device to move things (where allowed without a prompt)
    if (window.DeviceOrientationEvent && typeof DeviceOrientationEvent.requestPermission !== "function") {
      window.addEventListener("deviceorientation", function (e) {
        if (e.gamma == null) return;
        normT.x = Math.max(-0.5, Math.min(0.5, e.gamma / 60));
        normT.y = Math.max(-0.5, Math.min(0.5, (e.beta - 45) / 60));
      });
    }

    var heroLoop = function () {
      requestAnimationFrame(heroLoop);
      if (reduceMotion || !heroVisible) return;
      norm.x += (normT.x - norm.x) * 0.08;
      norm.y += (normT.y - norm.y) * 0.08;

      // magnetic letters
      [0, 1].forEach(function (li) {
        var spans = lines[li].children, off = offsets[li];
        for (var i = 0; i < spans.length; i++) {
          var o = off[i] || (off[i] = { x: 0, y: 0 });
          var tx = 0, ty = 0;
          if (ptr.active) {
            var r = spans[i].getBoundingClientRect();
            var cx = r.left + r.width / 2 - o.x, cy = r.top + r.height / 2 - o.y;
            var dx = cx - ptr.x, dy = cy - ptr.y, d = Math.sqrt(dx * dx + dy * dy) || 1;
            if (d < R) { var f = Math.pow(1 - d / R, 2) * PUSH; tx = dx / d * f; ty = dy / d * f; }
          }
          o.x += (tx - o.x) * 0.18; o.y += (ty - o.y) * 0.18;
          spans[i].style.transform = Math.abs(o.x) + Math.abs(o.y) < 0.05 ? "" : "translate(" + o.x.toFixed(2) + "px," + o.y.toFixed(2) + "px)";
        }
      });

      // stickers drift against the pointer
      stickersEls.forEach(function (st, i) {
        var depth = i % 2 ? 46 : 30;
        st.style.transform = "translate(" + (-norm.x * depth).toFixed(1) + "px," + (-norm.y * depth).toFixed(1) + "px) rotate(" + (norm.x * (i % 2 ? -14 : 10)).toFixed(2) + "deg)";
      });

      // photo card tilts toward the pointer
      tilt.y = norm.x * 26;
      tilt.x = -norm.y * 18;
      updateCard();
    };
    requestAnimationFrame(heroLoop);
  }

  /* ---------- Hero counters ---------- */
  var statsRow = document.querySelector(".hero-stats");
  if (statsRow) {
    var nums = statsRow.querySelectorAll("b[data-to]");
    var runCounters = function () {
      statsRow.classList.add("in");
      if (reduceMotion) return;
      var t0 = performance.now(), dur = 1800;
      var step = function (now) {
        var p = Math.min(1, (now - t0) / dur), e = 1 - Math.pow(1 - p, 3);
        nums.forEach(function (b) {
          var to = +b.getAttribute("data-to");
          b.textContent = Math.round(to * e).toLocaleString("en-US") + (b.getAttribute("data-suffix") || "");
        });
        if (p < 1) requestAnimationFrame(step);
      };
      requestAnimationFrame(step);
    };
    setTimeout(runCounters, reduceMotion ? 0 : 700);
  }

  /* ---------- Frame loop ---------- */
  var ticking = false;
  function frame() {
    ticking = false;
    updateCard();
    updateStatement();
  }
  function onScroll() { if (!ticking) { ticking = true; requestAnimationFrame(frame); } }
  function onResize() { measureCard(); frame(); }

  window.addEventListener("scroll", onScroll, { passive: true });
  window.addEventListener("resize", onResize);
  window.addEventListener("load", onResize);
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(onResize);
  onResize();

  /* ---------- Screenshot lightbox ---------- */
  var lb = document.querySelector(".lightbox");
  if (lb) {
    var lbImg = lb.querySelector("img");
    var closeLb = function () { lb.hidden = true; lbImg.src = ""; document.body.style.overflow = ""; };
    document.querySelectorAll("[data-zoom]").forEach(function (b) {
      b.addEventListener("click", function () {
        lbImg.src = b.getAttribute("data-zoom");
        lbImg.alt = b.querySelector("img").alt;
        lb.hidden = false;
        document.body.style.overflow = "hidden";
      });
    });
    lb.addEventListener("click", closeLb);
    document.addEventListener("keydown", function (e) { if (e.key === "Escape" && !lb.hidden) closeLb(); });
  }

  /* ---------- Contact form ---------- */
  var form = document.querySelector("#contact-form");
  if (form) {
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var status = form.querySelector(".form-status");
      var data = new FormData(form);
      var endpoint = form.getAttribute("data-endpoint");
      if (!endpoint) {
        // No form service configured yet → open the visitor's email app instead
        var to = form.getAttribute("data-email");
        var subject = encodeURIComponent("Portfolio enquiry from " + (data.get("name") || ""));
        var body = encodeURIComponent((data.get("message") || "") + "\n\n— " + (data.get("name") || "") + " (" + (data.get("email") || "") + ")");
        window.location.href = "mailto:" + to + "?subject=" + subject + "&body=" + body;
        return;
      }
      status.textContent = "Sending…";
      fetch(endpoint, { method: "POST", body: data, headers: { Accept: "application/json" } })
        .then(function (r) {
          if (!r.ok) throw new Error();
          form.reset();
          status.textContent = "Thanks! Your message has been sent.";
        })
        .catch(function () { status.textContent = "Something went wrong — please email me directly."; });
    });
  }

})();
