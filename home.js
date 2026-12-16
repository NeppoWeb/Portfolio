(() => {
  const title = document.querySelector("#hero .name"),
    first = title.querySelector("span");
  function fitTitle() {
    title.style.removeProperty("font-size");
    const ratio = (title.clientWidth - 3) / first.getBoundingClientRect().width;
    if (ratio < 1)
      title.style.fontSize =
        parseFloat(getComputedStyle(title).fontSize) * ratio + "px";
  }
  fitTitle();
  document.fonts.ready.then(fitTitle);
  new ResizeObserver(fitTitle).observe(title.parentElement);
  const motion = matchMedia("(prefers-reduced-motion: reduce)");
  const word = document.querySelector("#focus-word");
  const phrases = [
    "Web development",
    "UI/UX design",
    "Computer vision",
    "Software testing",
  ];
  let phrase = 0;
  setInterval(() => {
    if (ui.reduced || document.hidden || document.querySelector("dialog[open]"))
      return;
    phrase = (phrase + 1) % phrases.length;
    word.textContent = phrases[phrase];
    if (!ui.reduced)
      word.animate(
        [
          { opacity: 0, transform: "translateY(8px)" },
          { opacity: 1, transform: "translateY(0)" },
        ],
        { duration: 460 },
      );
  }, 4500);
  const pad = document.querySelector("#shape"),
    canvas = pad.querySelector("canvas"),
    g = canvas.getContext("2d"),
    label = document.querySelector("#shape-name");
  const tau = Math.PI * 2,
    names = ["Artificial Intelligence", "Web Development", "UI/UX Design"];
  const captions = [
    "Teaching a model to recognise fruit from photos.",
    "Turning ideas into responsive digital experiences.",
    "Designing a meal tracker around a single photo.",
  ];
  const models = [];
  function model() {
    const m = { nodes: [], edges: [] };
    models.push(m);
    return m;
  }
  const neural = model(),
    globe = model(),
    cube = model();
  function point(m, ...xyz) {
    return m.nodes.push(xyz) - 1;
  }
  const link = (m, a, b) => m.edges.push([a, b]);
  let previous = [];
  for (let l = 0; l < 5; l++) {
    const layer = [],
      n = [4, 7, 9, 7, 3][l];
    for (let j = 0; j < n; j++) {
      const a = point(
        neural,
        (l - 2) * 0.37,
        (j - (n - 1) / 2) * 0.18,
        0.13 * Math.sin(j * 2 + l),
      );
      for (const b of previous) link(neural, b, a);
      layer.push(a);
    }
    previous = layer;
  }
  for (let r = 0; r <= 18; r++)
    for (let j = 0; j < 36; j++) {
      const a = (r * Math.PI) / 18,
        b = (j * tau) / 36,
        d = 0.84 * Math.sin(a);
      const k = point(
        globe,
        d * Math.cos(b),
        0.84 * Math.cos(a),
        d * Math.sin(b),
      );
      if (r) link(globe, k, k - 36);
      if (r && r < 18) link(globe, k, j ? k - 1 : k + 35);
    }
  for (let i = 0; i < 3; i++) {
    const base = cube.nodes.length;
    for (const h of [-0.08, 0.08])
      for (const [a, b] of [
        [-1, -1],
        [1, -1],
        [1, 1],
        [-1, 1],
      ])
        point(cube, a * 0.57, (i - 1) * 0.43 + h, b * 0.57);
    for (let j = 0; j < 4; j++)
      for (const k of [0, 4]) {
        link(cube, base + k + j, base + k + ((j + 1) % 4));
        if (!k) link(cube, base + j, base + j + 4);
      }
  }
  let id = 0,
    x = 0.42,
    y = 0.15,
    tx = x,
    ty = y,
    down,
    dragged = false,
    auto = 0,
    visible = true,
    frame,
    last = 0;
  function draw(time = 0) {
    frame = 0;
    if (!visible || document.documentElement.classList.contains("reading"))
      return;
    if (!ui.reduced && time - last < 30) {
      schedule();
      return;
    }
    last = time;
    if (!ui.reduced && !down) auto += 0.006;
    x += (tx - x) * (ui.reduced ? 1 : 0.12);
    y += (ty - y) * (ui.reduced ? 1 : 0.12);
    const c = Math.cos(x + auto),
      s = Math.sin(x + auto),
      u = Math.cos(y),
      v = Math.sin(y);
    g.setTransform(canvas.width / 480, 0, 0, canvas.height / 480, 0, 0);
    g.clearRect(0, 0, 480, 480);
    g.strokeStyle = "#65e4ff38";
    g.lineWidth = 1;
    g.beginPath();
    g.arc(240, 240, 222, 0, tau);
    g.stroke();
    for (let i = 0; i < 60; i++) {
      const a = (i * tau) / 60,
        r = i % 5 ? 219 : 212;
      g.beginPath();
      g.moveTo(240 + r * Math.cos(a), 240 + r * Math.sin(a));
      g.lineTo(240 + 222 * Math.cos(a), 240 + 222 * Math.sin(a));
      g.stroke();
    }
    g.globalCompositeOperation = "lighter";
    const m = models[id],
      tone = g.createLinearGradient(80, 70, 380, 410);
    tone.addColorStop(0, "#53faff");
    tone.addColorStop(0.57, "#68bfff");
    tone.addColorStop(1, "#fc64d7");
    const coords = m.nodes.map(([a, b, d]) => {
      const z = c * d - s * a,
        depth = z * u + b * v,
        k = 206 / (1 - depth * 0.15);
      return [240 + (a * c + d * s) * k, 240 + (b * u - z * v) * k, depth];
    });
    g.strokeStyle = tone;
    g.lineWidth = [1, 1.15, 2.4][id];
    for (const [a, b] of m.edges) {
      const [ax, ay, az] = coords[a],
        [bx, by, bz] = coords[b];
      g.globalAlpha = [0.23, 0.43, 0.79][id] + (az + bz) * 0.11;
      g.beginPath();
      g.moveTo(ax, ay);
      g.lineTo(bx, by);
      g.stroke();
      if (id === 2 && a % 4 === 0) {
        g.globalAlpha = 0.1;
        for (let j = 1; j < 4; j++) g.lineTo(...coords[a + j].slice(0, 2));
        g.fillStyle = tone;
        g.fill();
      }
    }
    for (const [a, b, d] of coords) {
      g.globalAlpha = 0.8 + d * 0.19;
      g.fillStyle = tone;
      const radius = [6, 1.5, 3.9][id] * (1 + d * 0.22);
      g.beginPath();
      g.arc(a, b, radius, 0, tau);
      g.fill();
      if (!id) {
        g.globalAlpha = 0.17;
        g.beginPath();
        g.arc(a, b, 11, 0, tau);
        g.fill();
      }
    }
    g.globalAlpha = 1;
    g.globalCompositeOperation = "source-over";
    if (!ui.reduced) schedule();
  }
  function schedule() {
    if (!frame && visible) frame = requestAnimationFrame(draw);
  }
  function resize() {
    canvas.width = canvas.height = Math.round(
      pad.clientWidth * Math.min(devicePixelRatio, 2),
    );
    schedule();
  }
  new ResizeObserver(resize).observe(pad);
  new IntersectionObserver(([e]) => {
    visible = e.isIntersecting;
    schedule();
  }).observe(pad);
  pad.onpointerdown = (e) => {
    down = [e.clientX, e.clientY, tx, ty];
    dragged = false;
    pad.setPointerCapture(e.pointerId);
  };
  pad.onpointermove = (e) => {
    if (down) {
      const dx = e.clientX - down[0],
        dy = e.clientY - down[1];
      if (Math.hypot(dx, dy) > 6) dragged = true;
      tx = down[2] + dx * 0.014;
      ty = down[3] + dy * 0.014;
    } else if (e.pointerType === "mouse") {
      const rect = pad.getBoundingClientRect();
      tx = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      ty = ((e.clientY - rect.top) / rect.height) * 2 - 1;
    }
    schedule();
  };
  pad.onpointerup = pad.onpointercancel = () => {
    down = null;
  };
  pad.onclick = (e) => {
    if (e.detail && dragged) return;
    id = (id + 1) % 3;
    label.textContent = "0" + (id + 1) + " / 03 — " + names[id];
    document.querySelector("#shape-description").textContent = captions[id];
    auto = 0;
    tx = id === 2 ? 0.67 : 0.28;
    ty = id === 2 ? 0.48 : 0.18;
    schedule();
  };
  addEventListener("prefschange", schedule);
  resize();
})();
(() => {
  const area = document.querySelector("#contact"),
    copy = area.querySelector("#copy-email"),
    address = area.querySelector("input"),
    status = area.querySelector("#copy-result");
  address.value = area.querySelector("[data-mail]").dataset.mail;
  address.onclick = () => address.select();
  let timeout;
  copy.onclick = async () => {
    clearTimeout(timeout);
    let ok = false;
    try {
      await navigator.clipboard.writeText(address.value);
      ok = true;
    } catch {
      address.focus();
      address.select();
      try {
        ok = document.execCommand("copy");
      } catch {}
      if (ok) copy.focus({ preventScroll: true });
    }
    copy.classList.toggle("done", ok);
    copy.querySelector("span").textContent = ok ? "Copied!" : "Copy email";
    status.textContent = ok
      ? "Email copied to clipboard."
      : "Email selected. Use Copy or press Ctrl/Cmd + C.";
    if (ok)
      timeout = setTimeout(() => {
        copy.classList.remove("done");
        copy.querySelector("span").textContent = "Copy email";
        status.textContent = "";
      }, 2300);
  };
  const svg = area.querySelector(".tide"),
    reduce = matchMedia("(prefers-reduced-motion: reduce)");
  const lines = Array.from({ length: 25 }, (_, i) => {
    const line = document.createElementNS(svg.namespaceURI, "path");
    line.setAttribute("stroke", i < 13 ? "#47dfff" : "#f463ec");
    line.setAttribute("opacity", 0.13 + (0.25 * Math.abs(i - 12)) / 12);
    svg.append(line);
    return line;
  });
  let px = 500,
    py = 320,
    tx = 500,
    ty = 320,
    visible = false,
    id = 0,
    last = -100;
  function schedule() {
    if (
      visible &&
      !id &&
      !document.documentElement.classList.contains("no-network")
    )
      id = requestAnimationFrame(draw);
  }
  function draw(t) {
    id = 0;
    if (!visible || document.documentElement.classList.contains("reading"))
      return;
    if (!ui.reduced && t - last < 40) {
      schedule();
      return;
    }
    last = t;
    px += (tx - px) * 0.15;
    py += (ty - py) * 0.15;
    const phase = ui.reduced ? 0 : t * 0.00065;
    lines.forEach((line, i) => {
      let d = "";
      for (let x = 0; x <= 1000; x += 10) {
        const y =
          301 +
          i * 3 +
          Math.sin(x * 0.007 + phase + i * 0.12) * 34 +
          Math.cos(x * 0.012 - phase + i * 0.06) * 15 +
          Math.exp(-(((x - px) / 168) ** 2)) * (py - 320) * 0.55;
        d += (x ? "L" : "M") + x + " " + y.toFixed(1);
      }
      line.setAttribute("d", d);
    });
    if (!ui.reduced) schedule();
  }
  area.onpointermove = area.onpointerdown = (e) => {
    if (ui.reduced) return;
    const r = area.getBoundingClientRect();
    tx = ((e.clientX - r.left) * 1000) / r.width;
    ty = ((e.clientY - r.top) * 400) / r.height;
  };
  area.onpointerleave = () => {
    tx = 500;
    ty = 320;
  };
  addEventListener("prefschange", () => {
    px = tx = 500;
    py = ty = 320;
    schedule();
  });
  new IntersectionObserver(([e]) => {
    visible = e.isIntersecting;
    schedule();
  }).observe(area);
})();
