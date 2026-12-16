(function () {
  var rm = ui.reduced,
    root = document.documentElement,
    arrIn = root.classList.contains("arr");
  /* boot: the HA logo builds itself while the system initialises (own scope, so no variable clashes) */
  var boot = document.getElementById("boot");
  let seen = !!location.hash;
  try {
    seen = seen || sessionStorage.getItem("hanif.visit") === "1";
    sessionStorage.setItem("hanif.visit", "1");
  } catch {}
  if (boot && (arrIn || seen || rm)) {
    boot.remove();
    boot = null;
  }
  addEventListener("pageshow", (e) => {
    if (e.persisted && boot) boot.remove();
  });
  addEventListener("prefschange", () => {
    rm = ui.reduced;
    if (rm && boot) boot.remove();
  });

  if (!rm && boot && !arrIn)
    (function () {
      var bt = document.getElementById("bt"),
        LN = [
          "initialising hanif system...",
          "loading neural network... done",
          "Initialising interface... Welcome",
        ],
        bw = boot.querySelector(".bl-w"),
        bl = boot.querySelector(".boot-mark"),
        parts = [].slice.call(boot.querySelectorAll(".bp-part")),
        tip = boot.querySelector(".bl-tip"),
        bar = boot.querySelector(".bpr b"),
        pct = boot.querySelector(".bpn"),
        lens = parts.map(function (x) {
          return x.getTotalLength ? x.getTotalLength() : 1;
        }),
        segs = [
          [0, 0.28],
          [0.28, 0.55],
          [0.55, 0.66],
          [0.66, 0.82],
          [0.82, 1],
        ],
        total = LN.join("").length,
        li = 0,
        ch = 0,
        target = 0,
        p = 0,
        done = false,
        skipped = false,
        px = 0,
        py = 0,
        tx = 0,
        ty = 0,
        live = true;
      function finish() {
        if (done) return;
        done = true;
        boot.classList.add("off");
        setTimeout(function () {
          live = false;
        }, 800);
      }
      const startTime = performance.now(),
        message = LN.join("\n");
      function tick(now) {
        if (done) return;
        target = Math.min(1, (now - startTime) / 1100);
        bt.textContent = message.slice(0, Math.round(target * message.length));
        if (now - startTime >= 1500) finish();
        else requestAnimationFrame(tick);
      }
      requestAnimationFrame(tick);
      function skip() {
        finish();
        boot.remove();
      }
      boot.querySelector("button").onclick = skip;
      boot.addEventListener("keydown", (e) => {
        if (e.key === "Escape") skip();
      });
      boot.querySelector("button").focus({ preventScroll: true });
      boot.addEventListener("pointermove", function (e) {
        px = (e.clientX / innerWidth - 0.5) * 2;
        py = (e.clientY / innerHeight - 0.5) * 2;
      });
      (function frame() {
        if (!live) return;
        p += (target - p) * (skipped ? 0.25 : 0.12);
        if (Math.abs(target - p) < 0.001) p = target;
        var act = -1;
        parts.forEach(function (el, k) {
          var f = Math.max(
            0,
            Math.min(1, (p - segs[k][0]) / (segs[k][1] - segs[k][0])),
          );
          el.style.strokeDashoffset = 1 - f;
          el.style.opacity = f > 0 ? 1 : 0;
          if (f > 0 && f < 0.995) act = k;
        });
        if (act > -1 && parts[act].getPointAtLength) {
          var f2 = (p - segs[act][0]) / (segs[act][1] - segs[act][0]),
            pt = parts[act].getPointAtLength(lens[act] * f2);
          tip.setAttribute("cx", pt.x);
          tip.setAttribute("cy", pt.y);
          tip.style.opacity = 1;
        } else tip.style.opacity = 0;
        bar.style.width = p * 100 + "%";
        pct.textContent = Math.round(p * 100) + "%";
        tx += (px - tx) * 0.1;
        ty += (py - ty) * 0.1;
        bl.style.transform =
          "perspective(700px) rotateY(" +
          tx * 18 +
          "deg) rotateX(" +
          -ty * 18 +
          "deg)";
        bw.style.setProperty("--gx", 50 + tx * 35 + "%");
        bw.style.setProperty("--gy", 50 + ty * 35 + "%");
        if (p >= 0.999 && !boot.classList.contains("full"))
          boot.classList.add("full");
        requestAnimationFrame(frame);
      })();
    })();
  /* network */
  var c = document.getElementById("net"),
    x = c.getContext("2d"),
    W,
    H,
    P = [],
    m = { x: -999, y: -999 },
    D = Math.min(devicePixelRatio || 1, 2);
  function size() {
    W = innerWidth;
    H = innerHeight;
    c.width = W * D;
    c.height = H * D;
    x.setTransform(D, 0, 0, D, 0, 0);
    var n = Math.round(Math.min(90, (W * H) / 14000));
    P = [];
    for (var k = 0; k < n; k++)
      P.push({
        x: Math.random() * W,
        y: Math.random() * H,
        vx: (Math.random() - 0.5) * 0.35,
        vy: (Math.random() - 0.5) * 0.35,
      });
  }
  size();
  addEventListener("resize", size);
  addEventListener("pointermove", function (e) {
    m.x = e.clientX;
    m.y = e.clientY;
  });
  var lastNet = -100;
  let netFrame;
  addEventListener("prefschange", () => {
    cancelAnimationFrame(netFrame);
    lastNet = -100;
    draw();
  });
  function draw(now = 0) {
    if (root.classList.contains("no-network")) return;
    if (!rm && now - lastNet < 32) {
      netFrame = requestAnimationFrame(draw);
      return;
    }
    lastNet = now;
    x.clearRect(0, 0, W, H);
    for (var a = 0; a < P.length; a++) {
      var p = P[a];
      if (!rm) {
        p.x += p.vx;
        p.y += p.vy;
        if (p.x < 0 || p.x > W) p.vx *= -1;
        if (p.y < 0 || p.y > H) p.vy *= -1;
        var dx = m.x - p.x,
          dy = m.y - p.y,
          d = Math.hypot(dx, dy);
        if (d < 180 && d > 1) {
          p.x += (dx / d) * 0.6;
          p.y += (dy / d) * 0.6;
        }
      }
      for (var b = a + 1; b < P.length; b++) {
        var q = P[b],
          e = Math.hypot(p.x - q.x, p.y - q.y);
        if (e < 120) {
          var near =
            Math.hypot((p.x + q.x) / 2 - m.x, (p.y + q.y) / 2 - m.y) < 160;
          x.strokeStyle = near
            ? "rgba(255,79,216," + (1 - e / 120) * 0.8 + ")"
            : "rgba(92,242,255," + (1 - e / 120) * 0.35 + ")";
          x.beginPath();
          x.moveTo(p.x, p.y);
          x.lineTo(q.x, q.y);
          x.stroke();
        }
      }
      x.fillStyle = "#e8edff";
      x.beginPath();
      x.arc(p.x, p.y, 1.6, 0, 6.3);
      x.fill();
    }
    if (!rm) netFrame = requestAnimationFrame(draw);
  }
  draw();
  /* tilt */
  document.querySelectorAll(".card").forEach(function (cd) {
    cd.addEventListener("pointermove", function (e) {
      if (rm) return;
      var b = cd.getBoundingClientRect(),
        px = (e.clientX - b.left) / b.width - 0.5,
        py = (e.clientY - b.top) / b.height - 0.5;
      cd.style.transform =
        "perspective(700px) rotateY(" +
        px * 10 +
        "deg) rotateX(" +
        -py * 10 +
        "deg)";
    });
    cd.addEventListener("pointerleave", function () {
      cd.style.transform = "";
    });
  });
  /* page transition */
  var tr = document.getElementById("tr"),
    leaving = false;
  function leave(cb, stay) {
    if (leaving) return;
    leaving = true;
    tr.className = "in";
    setTimeout(function () {
      cb();
      if (stay) {
        tr.className = "";
        leaving = false;
      }
    }, 220);
  }
  if (arrIn)
    requestAnimationFrame(function () {
      requestAnimationFrame(function () {
        root.classList.remove("arr");
      });
    });
  addEventListener("pageshow", function () {
    leaving = false;
  });
  addEventListener("pageshow", function (e) {
    if (e.persisted && tr) {
      tr.className = "";
      root.classList.remove("arr");
    }
  });
  document.addEventListener("click", function (e) {
    var a = e.target.closest && e.target.closest("a[href]");
    if (
      !tr ||
      !a ||
      rm ||
      e.defaultPrevented ||
      e.button ||
      e.metaKey ||
      e.ctrlKey ||
      e.shiftKey ||
      a.target === "_blank"
    )
      return;
    var href = a.getAttribute("href"),
      sample = !!document.getElementById("v-home"),
      m;
    if (sample) {
      m = href.match(/^#(home|projects|about|contact)$/);
      if (!m) return;
      var to = m[1] === "contact" ? "home" : m[1],
        cur = ["home", "projects", "about"].filter(function (n) {
          return !document.getElementById("v-" + n).hidden;
        })[0];
      if (to === cur) return;
      e.preventDefault();
      leave(function () {
        location.hash = m[1];
      }, true);
    } else {
      m = href.match(/^(index|projects|about)\.html/);
      if (!m) return;
      var cf = (location.pathname.split("/").pop() || "index.html").replace(
        /\.html$/,
        "",
      );
      if (m[1] === cf) return;
      e.preventDefault();
      try {
        sessionStorage.setItem("tr", "1");
      } catch (x) {}
      leave(function () {
        location.href = href;
      });
    }
  });
  /* custom cursor */
  if (matchMedia("(hover:hover) and (pointer:fine)").matches) {
    var cr = document.createElement("div"),
      cd = document.createElement("div"),
      mx = -100,
      my = -100,
      rx = -100,
      ry = -100,
      had = false;
    cr.id = "cr";
    cr.innerHTML = "<i></i>";
    cd.id = "cd";
    document.body.appendChild(cr);
    document.body.appendChild(cd);
    function put() {
      cd.style.transform = "translate(" + mx + "px," + my + "px)";
    }
    function on() {
      if (!had) {
        had = true;
        root.classList.add("cc");
      }
      root.classList.add("cc-on");
    }
    try {
      var cp = sessionStorage.getItem("cp");
      if (cp) {
        cp = cp.split(",");
        mx = rx = +cp[0];
        my = ry = +cp[1];
        put();
        on();
      }
    } catch (e) {}
    addEventListener("pointermove", function (e) {
      if (e.pointerType === "touch") return;
      mx = e.clientX;
      my = e.clientY;
      if (!had) {
        rx = mx;
        ry = my;
      }
      put();
      on();
      var t = e.target.closest
          ? e.target.closest("a,button,canvas.px,video")
          : null,
        sc = !!t && t.matches("canvas.px");
      root.classList.toggle("cc-hot", !!t && !sc);
      root.classList.toggle("cc-scan", sc);
    });
    root.addEventListener("mouseleave", function () {
      root.classList.remove("cc-on");
    });
    addEventListener("pointerdown", function () {
      root.classList.add("cc-down");
    });
    addEventListener("pointerup", function () {
      root.classList.remove("cc-down");
    });
    addEventListener("pagehide", function () {
      try {
        sessionStorage.setItem("cp", mx + "," + my);
      } catch (e) {}
    });
    (function loop() {
      if (rm) {
        rx = mx;
        ry = my;
      } else {
        rx += (mx - rx) * 0.2;
        ry += (my - ry) * 0.2;
      }
      cr.style.transform = "translate(" + rx + "px," + ry + "px)";
      requestAnimationFrame(loop);
    })();
  }
  /* interactive hero buttons */
  var cb = document.querySelectorAll(".btns .cta");
  if (cb.length) {
    addEventListener("pointermove", function (e) {
      if (e.pointerType === "touch") return;
      cb.forEach(function (b) {
        var r = b.getBoundingClientRect(),
          cx = r.left + r.width / 2,
          cy = r.top + r.height / 2,
          d = Math.hypot(e.clientX - cx, e.clientY - cy),
          reach = r.height / 2 + 90;
        b.style.setProperty("--mx", e.clientX - r.left + "px");
        b.style.setProperty("--my", e.clientY - r.top + "px");
        if (rm || d > reach) {
          b.style.transform = "";
          return;
        }
        var s = 1 - d / reach;
        b.style.transform =
          "translate(" +
          Math.max(-12, Math.min(12, (e.clientX - cx) * 0.18 * s * 2)) +
          "px," +
          Math.max(-12, Math.min(12, (e.clientY - cy) * 0.18 * s * 2)) +
          "px)";
      });
    });
    cb.forEach(function (b) {
      b.addEventListener("pointerleave", function () {
        b.style.transform = "";
      });
      b.addEventListener("pointerdown", function (e) {
        var r = b.getBoundingClientRect(),
          s = document.createElement("span");
        s.className = "rp";
        s.style.left = e.clientX - r.left + "px";
        s.style.top = e.clientY - r.top + "px";
        b.appendChild(s);
        setTimeout(function () {
          s.remove();
        }, 650);
      });
    });
  }
  /* skills explorer + accordions */
  var skp = document.getElementById("skp");
  if (skp) {
    var SK = {
        testing: [
          "Functional testing",
          "Regression testing",
          "Integration testing",
          "Performance testing",
          "Test plans",
          "Test cases",
          "Bug reports",
          "Test result reporting",
        ],
        prog: ["JavaScript", "PHP", "Python", "Java (academic projects)"],
        design: ["Figma", "Wireframing", "Interface prototyping"],
        db: ["Flask", "SQL", "MySQL", "Oracle"],
        web: [
          "WordPress",
          "HTML5",
          "CSS3",
          "REST-style frontend–backend integration",
          "Form handling and input validation",
        ],
        tools: [
          "Pandas",
          "NumPy",
          "TensorFlow",
          "Jupyter Notebook",
          "VS Code",
          "XAMPP",
          "GitHub",
          "Visual Studio",
          "Anaconda Navigator",
          "Microsoft 365",
        ],
        learn: ["Selenium", "Postman", "pytest"],
      },
      TT = { learn: "Learning Interests" },
      tabs = [].slice.call(document.querySelectorAll(".rail button"));
    function show(b) {
      tabs.forEach(function (x) {
        var on = x === b;
        x.setAttribute("aria-selected", on);
        x.tabIndex = on ? 0 : -1;
      });
      var k = b.dataset.k,
        a = SK[k];
      skp.setAttribute("aria-labelledby", b.id);
      skp.classList.toggle("learn", k === "learn");
      skp.innerHTML =
        '<div class="skh"><span class="bigico">' +
        b.querySelector("svg").outerHTML +
        "</span><div><h3>" +
        (TT[k] || b.textContent) +
        "</h3><small>" +
        a.length +
        (a.length > 1 ? " items" : " item") +
        '</small></div></div><ul class="chips">' +
        a
          .map(function (c, i) {
            return '<li class="chip" style="--i:' + i + '">' + c + "</li>";
          })
          .join("") +
        "</ul>";
    }
    tabs.forEach(function (b, i) {
      b.addEventListener("click", function () {
        show(b);
      });
      b.addEventListener("keydown", function (e) {
        var d = e.key === "ArrowRight" ? 1 : e.key === "ArrowLeft" ? -1 : 0;
        if (!d) return;
        e.preventDefault();
        var n = tabs[(i + d + tabs.length) % tabs.length];
        n.focus();
        show(n);
      });
    });
    show(document.getElementById("tab-web") || tabs[0]);
  }
  document.querySelectorAll(".acc-h").forEach(function (h) {
    h.addEventListener("click", function () {
      var a = h.parentNode,
        o = !a.classList.contains("open");
      a.classList.toggle("open", o);
      h.setAttribute("aria-expanded", o);
      if (!o)
        a.querySelectorAll("video").forEach(function (v) {
          v.pause();
        });
    });
  });
  /* email: open the compose window (Gmail on desktop, mail app on touch devices) */
  document.querySelectorAll("a[data-mail]").forEach(function (a) {
    a.addEventListener("click", function (e) {
      if (matchMedia("(pointer:coarse)").matches) {
        e.preventDefault();
        location.href = "mailto:" + a.getAttribute("data-mail");
      }
    });
  });
  /* project stats count-up, UI showcase and image viewer */
  var nums = document.querySelectorAll(".num");
  if (nums.length && "IntersectionObserver" in window && !rm) {
    var io = new IntersectionObserver(
      function (es) {
        es.forEach(function (e) {
          if (!e.isIntersecting) return;
          io.unobserve(e.target);
          var n = e.target,
            to = +n.dataset.to,
            d = +n.dataset.dec || 0,
            t0 = performance.now();
          (function f(t) {
            var k = rm ? 1 : Math.min(1, (t - t0) / 1200),
              v = to * (1 - Math.pow(1 - k, 3));
            n.textContent = v.toLocaleString("en-US", {
              minimumFractionDigits: d,
              maximumFractionDigits: d,
            });
            if (k < 1) requestAnimationFrame(f);
          })(t0);
        });
      },
      { threshold: 0.6 },
    );
    nums.forEach(function (n) {
      n.textContent = "0";
      io.observe(n);
    });
  }
  var shows = document.querySelectorAll(".ui-show"),
    gals = document.querySelectorAll(".shots");
  if (shows.length || gals.length) {
    function openLb(list, i, from) {
      window.projectGallery(list[i].querySelector("img"), from);
    }
    gals.forEach(function (g) {
      g.addEventListener("click", function (e) {
        var s = e.target.closest(".shot");
        if (s) window.projectGallery(s.querySelector("img"), s);
      });
    });
    shows.forEach(function (sh) {
      var tabs = [].slice.call(sh.querySelectorAll(".ui-tab")),
        globe = sh.querySelector(".ui-globe"),
        cv = sh.querySelector(".ui-wire"),
        cx = cv.getContext("2d"),
        img = sh.querySelector(".ui-img"),
        url = sh.querySelector(".ui-url"),
        cnt = sh.querySelector(".ui-cnt"),
        view = sh.querySelector(".ui-view"),
        bar = sh.querySelector(".ui-prog b"),
        n = tabs.length,
        i = 0,
        timer = 0,
        tt = 0,
        stopped = true,
        vis = false,
        hov = false,
        hg = false,
        running = false,
        tok = 0,
        W = 0,
        yaw = 0,
        pit = 0.3,
        vy = 0,
        vp = 0,
        ty = null,
        tp = 0,
        drag = null,
        moved = 0,
        hv = -1,
        first = true,
        P = [],
        k,
        F = 3;
      if (stopped) sh.classList.add("stopped");
      for (k = 0; k < n; k++) {
        var y0 = 1 - (2 * (k + 0.5)) / n,
          r0 = Math.sqrt(1 - y0 * y0),
          ph = k * 2.399963;
        P.push([r0 * Math.cos(ph), y0, r0 * Math.sin(ph)]);
      }
      function wrap(a) {
        while (a > Math.PI) a -= 2 * Math.PI;
        while (a < -Math.PI) a += 2 * Math.PI;
        return a;
      }
      function rot(x, y, z) {
        var ca = Math.cos(yaw),
          sa = Math.sin(yaw),
          cb = Math.cos(pit),
          sb = Math.sin(pit),
          x1 = x * ca + z * sa,
          z1 = -x * sa + z * ca;
        return [x1, y * cb - z1 * sb, y * sb + z1 * cb];
      }
      function size() {
        W = globe.clientWidth;
        var d = Math.min(devicePixelRatio || 1, 2);
        cv.width = W * d;
        cv.height = W * d;
        cx.setTransform(d, 0, 0, d, 0, 0);
      }
      function ring(f, R, c) {
        var px = 0,
          py = 0,
          pz = 0,
          t,
          p,
          s,
          X,
          Y;
        for (t = 0; t <= 36; t++) {
          p = f((t / 36) * 6.2832);
          p = rot(p[0], p[1], p[2]);
          s = F / (F - p[2]);
          X = c + p[0] * R * s;
          Y = c - p[1] * R * s;
          if (t) {
            cx.strokeStyle =
              "rgba(54,209,255," + (0.05 + (0.22 * (p[2] + pz + 2)) / 4) + ")";
            cx.beginPath();
            cx.moveTo(px, py);
            cx.lineTo(X, Y);
            cx.stroke();
          }
          px = X;
          py = Y;
          pz = p[2];
        }
      }
      function frame() {
        if (globe.clientWidth && globe.clientWidth !== W) size();
        if (!W) return;
        if (ty !== null) {
          var dy = wrap(ty - yaw),
            dp = tp - pit;
          if (rm) {
            yaw = ty;
            pit = tp;
            ty = null;
          } else {
            yaw += dy * 0.09;
            pit += dp * 0.09;
            if (Math.abs(dy) < 0.003 && Math.abs(dp) < 0.003) ty = null;
          }
        } else if (!drag) {
          yaw += vy + (stopped && !rm ? (hg ? 0.0008 : 0.0035) : 0);
          pit += vp + (stopped ? (0.28 - pit) * 0.02 : 0);
          vy *= 0.94;
          vp *= 0.94;
        }
        pit = Math.max(-1.1, Math.min(1.1, pit));
        var R = W * 0.34,
          c = W / 2,
          g = cx.createRadialGradient(c, c, 0, c, c, R * 1.15),
          q,
          p,
          s,
          z01,
          op;
        cx.clearRect(0, 0, W, W);
        g.addColorStop(0, "rgba(255,79,216,.3)");
        g.addColorStop(0.45, "rgba(30,167,255,.16)");
        g.addColorStop(1, "rgba(30,167,255,0)");
        cx.fillStyle = g;
        cx.beginPath();
        cx.arc(c, c, R * 1.15, 0, 6.3);
        cx.fill();
        cx.lineWidth = 1;
        [-60, -30, 0, 30, 60].forEach(function (d) {
          var y1 = Math.sin((d * Math.PI) / 180),
            r1 = Math.cos((d * Math.PI) / 180);
          ring(
            function (t) {
              return [r1 * Math.cos(t), y1, r1 * Math.sin(t)];
            },
            R,
            c,
          );
        });
        for (q = 0; q < 6; q++)
          (function (a) {
            ring(
              function (t) {
                return [
                  Math.cos(t) * Math.cos(a),
                  Math.sin(t),
                  Math.cos(t) * Math.sin(a),
                ];
              },
              R,
              c,
            );
          })((q * Math.PI) / 6);
        for (q = 0; q < n; q++) {
          p = rot(P[q][0], P[q][1], P[q][2]);
          s = F / (F - p[2]);
          z01 = (p[2] + 1) / 2;
          op = Math.min(1, 0.15 + 0.95 * Math.pow(z01, 1.4));
          if (q === i && p[2] > -0.2) op = Math.max(op, 0.9);
          tabs[q].style.transform =
            "translate(-50%,-50%) translate(" +
            p[0] * R * s +
            "px," +
            -p[1] * R * s +
            "px) scale(" +
            (0.55 + 0.45 * z01) *
              s *
              (q === hv ? 1.15 : 1) *
              (q === i ? 1.1 : 1) +
            ")";
          tabs[q].style.opacity = op;
          tabs[q].style.zIndex = Math.round(z01 * 100);
          tabs[q].style.pointerEvents = p[2] > -0.05 ? "auto" : "none";
        }
      }
      function start() {
        if (running) return;
        running = true;
        var my = ++tok;
        (function f() {
          if (!running || my !== tok) return;
          frame();
          requestAnimationFrame(f);
        })();
      }
      function type(t) {
        clearInterval(tt);
        if (rm) {
          url.textContent = t;
          return;
        }
        var m = 0;
        tt = setInterval(function () {
          url.textContent = t.slice(0, ++m);
          if (m >= t.length) clearInterval(tt);
        }, 22);
      }
      function restart() {
        clearTimeout(timer);
        bar.classList.remove("run");
        void bar.offsetWidth;
        if (!stopped && vis && !hov && !drag) {
          bar.classList.add("run");
          timer = setTimeout(function () {
            sel(i + 1);
          }, 4200);
        }
      }
      function sel(m) {
        i = (m + n) % n;
        tabs.forEach(function (t, j) {
          if (j === i) t.setAttribute("aria-current", "true");
          else t.removeAttribute("aria-current");
        });
        var im = tabs[i].querySelector("img");
        img.src = im.currentSrc || im.src;
        img.alt = im.alt;
        img.classList.remove("in");
        void img.offsetWidth;
        if (!rm) img.classList.add("in");
        type(im.alt);
        cnt.textContent = i + 1 + " / " + n;
        var pp = P[i];
        ty = Math.atan2(-pp[0], pp[2]);
        tp = Math.max(
          -1.1,
          Math.min(1.1, Math.atan2(pp[1], Math.hypot(pp[0], pp[2]))),
        );
        if (first) {
          yaw = ty;
          pit = tp;
          ty = null;
          first = false;
        }
        restart();
      }
      function user(m) {
        stopped = true;
        sh.classList.add("stopped");
        sel(m);
      }
      tabs.forEach(function (t, j) {
        t.addEventListener("click", function () {
          if (moved > 5) return;
          user(j);
        });
        t.addEventListener("pointerenter", function () {
          hv = j;
        });
        t.addEventListener("pointerleave", function () {
          hv = -1;
        });
      });
      sh.addEventListener("keydown", function (e) {
        if (e.key === "ArrowRight") {
          e.preventDefault();
          user(i + 1);
        } else if (e.key === "ArrowLeft") {
          e.preventDefault();
          user(i - 1);
        }
      });
      sh.addEventListener("mouseenter", function () {
        hov = true;
        restart();
      });
      sh.addEventListener("mouseleave", function () {
        hov = false;
        restart();
      });
      globe.addEventListener("pointerenter", function () {
        hg = true;
      });
      globe.addEventListener("pointerleave", function () {
        hg = false;
      });
      function mv(e) {
        if (!drag) return;
        var dx = e.clientX - drag.x,
          dy = e.clientY - drag.y;
        drag.x = e.clientX;
        drag.y = e.clientY;
        moved += Math.abs(dx) + Math.abs(dy);
        if (moved > 5) {
          ty = null;
          if (!stopped) {
            stopped = true;
            sh.classList.add("stopped");
            restart();
          }
        }
        yaw += dx * 0.009;
        pit += dy * 0.009;
        vy = dx * 0.0009;
        vp = dy * 0.0009;
      }
      function up() {
        drag = null;
        removeEventListener("pointermove", mv);
        removeEventListener("pointerup", up);
        removeEventListener("pointercancel", up);
        restart();
      }
      globe.addEventListener("pointerdown", function (e) {
        if (e.button) return;
        drag = { x: e.clientX, y: e.clientY };
        moved = 0;
        vy = vp = 0;
        addEventListener("pointermove", mv);
        addEventListener("pointerup", up);
        addEventListener("pointercancel", up);
      });
      view.addEventListener("click", function () {
        openLb(tabs, i, view);
      });
      if ("IntersectionObserver" in window)
        new IntersectionObserver(
          function (es) {
            vis = es[0].isIntersecting;
            if (vis) start();
            else running = false;
            restart();
          },
          { threshold: 0.2 },
        ).observe(sh);
      else {
        vis = true;
        start();
      }
      sel(0);
    });
  }
  /* flip card: press to reveal the photo */
  var fl = document.getElementById("flip");
  if (fl) {
    var fb = fl.querySelector(".flip-btn"),
      bb = fl.querySelector(".flip-back"),
      ff = fl.querySelector(".flip-f"),
      fk = fl.querySelector(".flip-b");
    function setOn(o) {
      fl.classList.toggle("on", o);
      fb.tabIndex = o ? -1 : 0;
      bb.tabIndex = o ? 0 : -1;
      ff.setAttribute("aria-hidden", o);
      fk.setAttribute("aria-hidden", !o);
      fb.setAttribute("aria-pressed", o);
      if (!o) fb.classList.remove("un");
    }
    fb.addEventListener("click", function () {
      fb.classList.add("un");
      setTimeout(
        function () {
          setOn(true);
          bb.focus();
        },
        rm ? 0 : 420,
      );
    });
    bb.addEventListener("click", function () {
      setOn(false);
      fb.focus();
    });
    setOn(false);
  }
})();
