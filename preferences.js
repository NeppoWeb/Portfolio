// Define the default display and accessibility settings.
window.ui = (() => {
  const root = document.documentElement,
    system = matchMedia("(prefers-reduced-motion: reduce)");
  const defaults = {
    network: true,
    cursor: true,
    reduced: false,
    contrast: false,
    reading: false,
    theme: false,
  };
  const state = { ...defaults };
  let panel, audioButton, player, beat;
  // Load preferences saved by this browser.
  function read() {
    for (const k in defaults)
      try {
        const v = localStorage.getItem("hanif.ui." + k);
        state[k] = v === null ? defaults[k] : v === "on";
      } catch {}
    apply();
  }
  // Apply the settings as CSS classes and notify the animations.
  function apply() {
    const quiet = state.reading || state.reduced || system.matches;
    for (const [cls, flag] of Object.entries({
      "no-network": !state.network || state.reading,
      "no-cursor": !state.cursor || state.reading,
      reduced: quiet,
      contrast: state.contrast,
      reading: state.reading,
      teal: state.theme,
    }))
      root.classList.toggle(cls, flag);
    if (quiet || !state.network) {
      document.body?.classList.remove("orbit");
      document.querySelector(".matrix-layer")?.remove();
    }
    panel?.querySelectorAll("[data-option]").forEach((input) => {
      const key = input.dataset.option;
      if (key === "audio" || key === "music") return;
      input.checked = state[key];
      input.disabled = false;
      if (state.reading && ["network", "cursor", "reduced"].includes(key)) {
        input.checked = key === "reduced";
        input.disabled = true;
      }
      if (system.matches && key === "reduced") {
        input.checked = true;
        input.disabled = true;
      }
      input.previousElementSibling.querySelector("small").textContent =
        input.disabled
          ? state.reading
            ? "Managed by Reading Mode."
            : "Set by your device."
          : input.dataset.desc;
    });
    dispatchEvent(new Event("prefschange"));
  }
  // Change a single preference and save the choice.
  function toggle(k) {
    state[k] = !state[k];
    try {
      localStorage.setItem("hanif.ui." + k, state[k] ? "on" : "off");
    } catch {}
    apply();
  }
  // Build the Settings panel and connect each switch to its action.
  function setup(prefs, control) {
    panel = prefs;
    audioButton = control;
    for (const [group, items] of [
      [
        "Appearance",
        [
          [
            "reading",
            "Reading Mode",
            "Simplify visuals for comfortable reading.",
          ],
          [
            "contrast",
            "High Contrast",
            "Increase contrast between text and backgrounds.",
          ],
        ],
      ],
      [
        "Motion & Interaction",
        [
          [
            "network",
            "Background Animation",
            "Show the moving network and waves.",
          ],
          ["cursor", "Custom Cursor", "Use a custom pointer on desktop."],
          ["reduced", "Reduced Motion", "Minimise movement and transitions."],
        ],
      ],
      [
        "Audio",
        [
          ["audio", "Sound Effects", "Play short sounds when navigating."],
          ["music", "Music", "Play a melody on this page only."],
        ],
      ],
    ]) {
      const heading = document.createElement("h3");
      heading.textContent = group;
      prefs.append(heading);
      for (const [key, label, desc] of items) {
        const row = document.createElement("label"),
          input = document.createElement("input");
        row.innerHTML = "<span>" + label + "<small>" + desc + "</small></span>";
        input.type = "checkbox";
        input.dataset.option = key;
        input.dataset.desc = desc;
        row.append(input);
        prefs.append(row);
        input.onchange = () =>
          key === "audio"
            ? control.click()
            : key === "music"
              ? music()
              : toggle(key);
      }
    }
    const resetBtn = document.createElement("button");
    resetBtn.textContent = "Reset Preferences";
    resetBtn.onclick = reset;
    prefs.append(resetBtn);
    document.querySelector(".top-link").onclick = () => {
      window.scrollTo({ top: 0, behavior: "instant" });
      document.querySelector(".brand").focus({ preventScroll: true });
      if (location.hash)
        history.replaceState(null, "", location.pathname + location.search);
    };
    apply();
  }
  // Stop the music and release audio resources.
  function stopMusic() {
    clearInterval(beat);
    if (player) player.close().catch(() => {});
    player = null;
    if (panel) panel.querySelector("[data-option=music]").checked = false;
  }
  // Play a repeating melody while the page is open.
  function music() {
    if (player) {
      stopMusic();
      return;
    }
    try {
      player = new AudioContext();
      let step = 0;
      function tone() {
        if (!player || document.hidden) return;
        const now = player.currentTime,
          osc = player.createOscillator(),
          gain = player.createGain();
        osc.frequency.value = [
          220, 329.63, 440, 493.88, 392, 329.63, 293.66, 246.94,
        ][step++ % 8];
        gain.gain.setValueAtTime(0, now);
        gain.gain.linearRampToValueAtTime(0.026, now + 0.14);
        gain.gain.exponentialRampToValueAtTime(0.0001, now + 1.9);
        osc.connect(gain).connect(player.destination);
        osc.start();
        osc.stop(now + 2);
      }
      tone();
      beat = setInterval(tone, 850);
      panel.querySelector("[data-option=music]").checked = true;
    } catch {
      stopMusic();
    }
  }
  // Create the temporary falling characters effect.
  function matrix() {
    document.querySelector(".matrix-layer")?.remove();
    const layer = document.createElement("div");
    layer.className = "matrix-layer";
    layer.setAttribute("aria-hidden", "true");
    for (let i = 0; i < 38; i++) {
      const col = document.createElement("span");
      col.style.cssText =
        "left:" + i * 2.7 + "%;animation-delay:" + Math.random() * 1.8 + "s";
      col.textContent = Array.from({ length: 26 }, () =>
        Math.random() > 0.5 ? "1" : "0",
      ).join("");
      layer.append(col);
    }
    document.body.append(layer);
    setTimeout(() => layer.remove(), 6500);
  }
  // Clear saved options and restore the defaults.
  function reset() {
    stopMusic();
    document.querySelector(".matrix-layer")?.remove();
    document.body.classList.remove("orbit");
    if (audioButton?.getAttribute("aria-pressed") === "true")
      audioButton.click();
    for (const k in defaults)
      try {
        localStorage.removeItem("hanif.ui." + k);
      } catch {}
    try {
      localStorage.removeItem("projectView");
      localStorage.removeItem("hanif.nav.audio");
    } catch {}
    Object.assign(state, defaults);
    apply();
  }
  system.addEventListener("change", apply);
  addEventListener("pageshow", read);
  addEventListener("pagehide", stopMusic);
  read();
  return {
    get reduced() {
      return root.classList.contains("reduced");
    },
    get musicOn() {
      return !!player;
    },
    setup,
    toggle,
    on: (k) => state[k],
    reset,
    music,
    matrix,
  };
})();
// Cross-document transitions. The URL order matches the main navigation.
// Animate page changes in the order of the navigation links.
(() => {
  if (!window.navigation || !('onpagereveal' in window) ||
      !CSS.supports('view-transition-name: content')) return;
  const root = document.documentElement;
  // Identify the page represented by each URL.
  function route(url) {
    const path = new URL(url).pathname.replace(/\.html$/, '');
    if (/\/projects\/[^/]+$/.test(path)) return 1.5;
    return ({'':0,'index':0,'projects':1,'about':2})[path.split('/').pop()];
  }
  // Choose the direction of the transition between pages.
  function prepare(event, from, to) {
    const transition = event.viewTransition;
    if (!transition) return;
    const a = from && route(from.url), b = to && route(to.url);
    if (a == null || b == null || a === b || ui.reduced) {
      transition.skipTransition();
      return;
    }
    const mode = b === 1.5 ? 'open' : a === 1.5 ? 'close' : b > a ? 'next' : 'prev';
    root.dataset.travel = mode;
    transition.finished.finally(() => {
      if (root.dataset.travel === mode) delete root.dataset.travel;
    });
  }
  window.addEventListener('pageswap', e => prepare(e,e.activation?.from,e.activation?.entry));
  window.addEventListener('pagereveal', e => prepare(e,navigation.activation?.from,navigation.currentEntry));
})();
