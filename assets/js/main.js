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
    inner.style.transform = "rotateY(" + (180 * (1 - e)).toFixed(2) + "deg)";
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
