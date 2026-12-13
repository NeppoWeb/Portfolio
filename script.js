(function () {
  var rm = matchMedia("(prefers-reduced-motion: reduce)").matches,
    root = document.documentElement,
    arrIn = root.classList.contains("arr");
  /* boot */
  var bt = document.getElementById("bt"),
    boot = document.getElementById("boot");
  var L = [
    "initialising hanif system...",
    "loading neural network... done",
    "scanning visitor... welcome",
  ];
  if (arrIn && boot) boot.style.display = "none";
  if (!rm && boot && !arrIn) {
    var i = 0,
      j = 0;
    (function t() {
      if (i >= L.length) {
        setTimeout(function () {
          boot.classList.add("off");
        }, 350);
        return;
      }
      bt.textContent =
        L.slice(0, i).join("\n") + (i ? "\n" : "") + L[i].slice(0, j);
      if (j++ < L[i].length) {
        setTimeout(t, 22);
      } else {
        i++;
        j = 0;
        setTimeout(t, 160);
      }
    })();
  }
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
  function draw() {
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
    if (!rm) requestAnimationFrame(draw);
  }
  draw();
  /* convolution demo */
  if (document.getElementById("src")) {
    var N = 24,
      img = [],
      s = document.getElementById("src"),
      o = document.getElementById("out"),
      sx = s.getContext("2d"),
      ox = o.getContext("2d");
    for (var r = 0; r < N; r++) {
      img[r] = [];
      for (var q = 0; q < N; q++) {
        var v = 0.1,
          d1 = Math.hypot(q - 12, r - 13.5);
        if (d1 < 8.5) v = 0.7;
        if (Math.hypot(q - 9.5, r - 10.5) < 2) v = 1;
        if (Math.hypot((q - 14) / 2.6, (r - 3.5) / 1.3) < 1 && r < 6) v = 0.45;
        if (q == 12 && r >= 4 && r <= 6) v = 0.3;
        img[r][q] = v;
      }
    }
    var K = [-1, -1, -1, -1, 8, -1, -1, -1, -1],
      E = [],
      seen = [];
    for (r = 0; r < N; r++) {
      E[r] = [];
      seen[r] = [];
      for (q = 0; q < N; q++) {
        var sum = 0,
          n = 0;
        for (var u = -1; u <= 1; u++)
          for (var w = -1; w <= 1; w++) {
            var yy = r + u,
              xx = q + w,
              pv = yy < 0 || xx < 0 || yy >= N || xx >= N ? 0.1 : img[yy][xx];
            sum += pv * K[n++];
          }
        E[r][q] = Math.min(1, Math.abs(sum));
        seen[r][q] = 0;
      }
    }
    var cur = null;
    function paint() {
      sx.clearRect(0, 0, N, N);
      for (var r = 0; r < N; r++)
        for (var q = 0; q < N; q++) {
          var v = img[r][q];
          sx.fillStyle =
            "rgb(" +
            Math.round(20 + v * 200) +
            "," +
            Math.round(30 + v * (r < 6 && q > 12 ? 230 : 80)) +
            "," +
            Math.round(70 + v * (r < 6 && q > 12 ? 60 : 90)) +
            ")";
          sx.fillRect(q, r, 1, 1);
          var e = E[r][q] * seen[r][q];
          ox.fillStyle =
            "rgb(" +
            Math.round(e * 255) +
            "," +
            Math.round(40 + e * 215) +
            ",255)";
          ox.globalAlpha = e > 0 ? 1 : 0;
          ox.clearRect(q, r, 1, 1);
          ox.fillStyle =
            e > 0
              ? "rgb(" +
                Math.round(255 * e) +
                "," +
                Math.round(79 + 160 * e) +
                "," +
                Math.round(216 + 39 * e) +
                ")"
              : "#05072a";
          ox.globalAlpha = 1;
          ox.fillRect(q, r, 1, 1);
        }
      if (cur) {
        sx.strokeStyle = "#5cf2ff";
        sx.lineWidth = 0.15;
        sx.strokeRect(cur.q - 1 + 0.1, cur.r - 1 + 0.1, 2.8, 2.8);
      }
    }
    function at(ev, cv) {
      var b = cv.getBoundingClientRect();
      return {
        q: Math.max(
          0,
          Math.min(N - 1, Math.floor(((ev.clientX - b.left) / b.width) * N)),
        ),
        r: Math.max(
          0,
          Math.min(N - 1, Math.floor(((ev.clientY - b.top) / b.height) * N)),
        ),
      };
    }
    function hit(p) {
      cur = p;
      for (var u = -1; u <= 1; u++)
        for (var w = -1; w <= 1; w++) {
          var yy = p.r + u,
            xx = p.q + w;
          if (yy >= 0 && xx >= 0 && yy < N && xx < N) seen[yy][xx] = 1;
        }
      paint();
    }
    [s, o].forEach(function (cv) {
      cv.addEventListener("pointermove", function (ev) {
        hit(at(ev, cv));
      });
      cv.addEventListener("pointerdown", function (ev) {
        hit(at(ev, cv));
      });
    });
    paint();
    var timer = null;
    document.getElementById("auto").addEventListener("click", function () {
      if (timer) return;
      var k = 0;
      for (var r = 0; r < N; r++) for (var q = 0; q < N; q++) seen[r][q] = 0;
      timer = setInterval(
        function () {
          hit({ q: k % N, r: Math.floor(k / N) });
          k++;
          if (k >= N * N) {
            clearInterval(timer);
            timer = null;
            cur = null;
            paint();
          }
        },
        rm ? 1 : 8,
      );
    });
  }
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
    sp = tr ? tr.querySelectorAll("span") : [],
    T = sp.length * 55;
  for (var z = 0; z < sp.length; z++)
    sp[z].style.transitionDelay = z * 55 + "ms";
  function reveal() {
    tr.classList.add("cover");
    root.classList.remove("arr");
    void tr.offsetWidth;
    tr.classList.remove("cover");
    tr.classList.add("out");
    setTimeout(function () {
      tr.className = "";
    }, T + 650);
  }
  function leave(cb, stay) {
    tr.className = "in";
    setTimeout(function () {
      cb();
      if (stay)
        setTimeout(function () {
          tr.className = "out";
          setTimeout(function () {
            tr.className = "";
          }, T + 650);
        }, 140);
    }, T + 520);
  }
  if (tr && arrIn) setTimeout(reveal, 90);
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
          ? e.target.closest("a,button,canvas.px,.ttl")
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
  /* header title */
  var tt = document.querySelector(".ttl");
  if (tt) {
    var txt = tt.getAttribute("data-t"),
      L = [],
      n = txt.length,
      G = "!<>-_/[]{}=+*^?#%",
      busy = false,
      i;
    function mix(t) {
      var a = [232, 237, 255],
        b = [54, 209, 255];
      return (
        "rgb(" +
        a
          .map(function (v, k) {
            return Math.round(v + (b[k] - v) * t);
          })
          .join(",") +
        ")"
      );
    }
    tt.setAttribute("role", "img");
    tt.setAttribute("aria-label", txt);
    tt.textContent = "";
    for (i = 0; i < n; i++) {
      var s = document.createElement("span");
      s.className = "ch";
      s.setAttribute("aria-hidden", "true");
      s.textContent = txt[i] === " " ? "\u00a0" : txt[i];
      s.dataset.c = txt[i];
      s.style.setProperty("--c", mix(i / (n - 1)));
      s.style.animationDelay = i * 70 + "ms";
      tt.appendChild(s);
      L.push(s);
    }
    function fix() {
      L.forEach(function (s) {
        s.style.width = "";
      });
      L.forEach(function (s) {
        s.style.width = s.getBoundingClientRect().width + "px";
      });
    }
    (document.fonts && document.fonts.ready
      ? document.fonts.ready
      : Promise.resolve()
    ).then(fix);
    addEventListener("resize", fix);
    function scr() {
      if (busy || rm) return;
      busy = true;
      var t0 = Date.now(),
        id = setInterval(function () {
          var el = Date.now() - t0,
            done = 0;
          L.forEach(function (s, k) {
            var c = s.dataset.c;
            if (c === " " || el > 260 + k * 55) {
              s.textContent = c === " " ? "\u00a0" : c;
              done++;
            } else s.textContent = G[Math.floor(Math.random() * G.length)];
          });
          if (done >= n) {
            clearInterval(id);
            busy = false;
          }
        }, 40);
    }
    tt.addEventListener("pointerenter", scr);
    tt.addEventListener("pointerdown", scr);
    setTimeout(scr, 600);
    addEventListener("pointermove", function (e) {
      if (e.pointerType === "touch") return;
      var r = tt.getBoundingClientRect();
      L.forEach(function (s) {
        var d = Math.hypot(
            e.clientX - (r.left + s.offsetLeft + s.offsetWidth / 2),
            e.clientY - (r.top + s.offsetTop + s.offsetHeight / 2),
          ),
          t = rm ? 0 : Math.max(0, 1 - d / 80);
        s.style.transform =
          t > 0
            ? "translateY(" + -t * 5 + "px) scale(" + (1 + t * 0.4) + ")"
            : "";
        s.style.textShadow =
          t > 0 ? "0 0 " + 16 * t + "px rgba(54,209,255," + t + ")" : "";
        s.style.filter = t > 0 ? "brightness(" + (1 + t * 0.6) + ")" : "";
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
        prog: [
          "Python (Flask, Pandas, NumPy)",
          "Java (academic projects)",
          "PHP",
          "JavaScript",
        ],
        db: ["SQL", "MySQL", "Oracle"],
        web: [
          "HTML5",
          "CSS3",
          "REST-style frontend–backend integration",
          "Form handling and input validation",
        ],
        tools: [
          "GitHub",
          "Visual Studio",
          "Anaconda Navigator",
          "Microsoft 365",
        ],
        learn: ["Selenium", "Postman", "pytest"],
      },
      TT = { learn: "Keen to learn: test automation tools" },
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
    show(tabs[0]);
  }
  document.querySelectorAll(".acc-h").forEach(function (h) {
    h.addEventListener("click", function () {
      var a = h.parentNode,
        o = !a.classList.contains("open");
      a.classList.toggle("open", o);
      h.setAttribute("aria-expanded", o);
    });
  });
})();
