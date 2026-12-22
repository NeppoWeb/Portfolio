// Build the optional portfolio terminal and its command input.
(() => {
  const $ = (s) => document.querySelector(s),
    el = (tag, cls, txt = "") => {
      const n = document.createElement(tag);
      n.className = cls;
      n.textContent = txt;
      return n;
    };
  const launch = el("button", "launch", ">_"),
    box = el("dialog", "console");
  launch.setAttribute("aria-label", "Open terminal");
  launch.setAttribute("aria-keyshortcuts", "/");
  box.setAttribute("aria-label", "Portfolio terminal");
  box.innerHTML =
    '<header><b>HANIF / TERMINAL</b><button aria-label="Close terminal">×</button></header><div class="output" role="log"></div><div class="shortcuts"></div><form><label for="cmd">hanif ~ $</label><input id="cmd" autocomplete="off" autocapitalize="none" spellcheck="false" maxlength="100" aria-label="Command"><button>Run</button></form>';
  document.body.append(box);
  const input = $("#cmd"),
    log = $(".output");
  // Define the shortcuts available to visitors in the terminal.
  const commands = {
    theme: [],
    socials: [],
    journey: [
      "Experience and education",
      "View timeline",
      "about.html#journey",
    ],
    certificates: [
      "Google AI Professional Certificate and individual courses",
      "View certificates",
      "about.html#certificates",
    ],
    reset: [],
    help: [
      "Choose a command below or type it here. Use ↑ and ↓ for history. Esc closes the terminal. Try typing orbit.",
    ],
    whoami: [
      "Muhammad Hanif bin Adnan • Kelantan, Malaysia\nComputer Science graduate interested in web development, UI design and testing.",
      "About me",
      "about.html",
    ],
    projects: [
      "Fruit Recognition System — Python, Flask & CNN\nJobAlley — WordPress & MySQL\nNutriVision — iOS prototype in Figma",
      "Explore projects",
      "projects.html",
    ],
    skills: [
      "HTML, CSS, JavaScript, PHP, Python and SQL.\nFunctional, regression and integration testing.",
      "Technical skills",
      "about.html#skills",
    ],
    education: [
      "Bachelor of Computer Science (Hons.)\nUiTM Shah Alam · 2022–2024",
      "View timeline",
      "about.html#journey",
    ],
    contact: ["hanifadnan3003@gmail.com", "Get in touch", "index.html#contact"],
    clear: [],
  };
  // Add a line to the terminal output.
  function print(msg, cls = "") {
    const row = el("div", cls, msg);
    log.append(row);
    log.scrollTop = log.scrollHeight;
    return row;
  }
  // Save previous commands and process new input.
  const history = [];
  let pos = 0;
  function run(value) {
    const cmd = value.trim().toLowerCase();
    input.value = "";
    input.focus();
    if (!cmd) return;
    history.push(cmd);
    pos = history.length;
    if (cmd === "clear") {
      log.replaceChildren();
      return;
    }
    print("$ " + cmd, "prompt");
    if (cmd === "reset") {
      ui.reset();
      return print("Preferences reset.");
    }
    if (cmd === "theme") {
      ui.toggle("theme");
      return print(ui.on("theme") ? "Teal theme" : "Midnight theme");
    }

    if (cmd === "socials") {
      const row = print("Contact Hanif");
      for (const [name, url] of [
        [
          "LinkedIn",
          "https://www.linkedin.com/in/muhammad-hanif-bin-adnan-009912313",
        ],
        ["Email", "mailto:hanifadnan3003@gmail.com"],
      ]) {
        const a = el("a", "", name + " ↗");
        a.href = url;
        a.target = "_blank";
        a.rel = "noopener";
        row.append(a);
      }
      log.scrollTop = log.scrollHeight;
      return;
    }
    if (cmd === "matrix" || cmd === "orbit") {
      if (ui.reduced || !ui.on("network"))
        return print(
          "Enable background animation and disable reduced motion and reading mode to use this effect.",
        );
      if (cmd === "matrix") {
        box.close();
        ui.matrix();
        return;
      }
      document.body.classList.toggle("orbit");
      box.close();
      return;
    }
    const [msg, label, url] = Object.hasOwn(commands, cmd)
      ? commands[cmd]
      : ["Unknown command. Type help."];
    const row = print(msg);
    if (url) {
      const a = el("a", "", label + " →");
      a.href = (document.querySelector("[data-project]") ? "../" : "") + url;
      a.onclick = () => box.close();
      row.append(a);
    }
    log.scrollTop = log.scrollHeight;
  }
  for (const name of Object.keys(commands)) {
    const b = el("button", "", name);
    b.onclick = () => run(name);
    $(".shortcuts").append(b);
  }
  print("Welcome to Hanif’s portfolio. Choose a shortcut or type help.");
  // Open the terminal from Settings.
  document.addEventListener("show-terminal", () => launch.click());
  launch.onclick = () => {
    box.showModal();
    input.focus();
  };
  box.querySelector("header button").onclick = () => box.close();
  box.querySelector("form").onsubmit = (e) => {
    e.preventDefault();
    run(input.value);
  };
  input.onkeydown = (e) => {
    if (["ArrowUp", "ArrowDown"].includes(e.key)) {
      e.preventDefault();
      pos = Math.min(
        history.length,
        Math.max(0, pos + (e.key === "ArrowUp" ? -1 : 1)),
      );
      input.value = history[pos] || "";
    }
  };
  // Handle keyboard shortcuts for the terminal.
  document.addEventListener("keydown", (e) => {
    if (
      e.key === "/" &&
      !box.open &&
      !$("dialog[open]") &&
      !e.ctrlKey &&
      !e.metaKey &&
      !e.altKey &&
      !e.target.matches("input,textarea,[contenteditable]")
    ) {
      e.preventDefault();
      launch.click();
    }
  });
  // Create the stars and exit button for orbit mode.
  const stars = el("div", "starfield");
  stars.setAttribute("aria-hidden", "true");
  for (let i = 0; i < 95; i++) {
    const star = el("i", "");
    star.style.cssText =
      "left:" +
      Math.random() * 100 +
      "%;top:" +
      Math.random() * 100 +
      "%;animation-delay:-" +
      Math.random() * 5 +
      "s";
    stars.append(star);
  }
  const stop = el("button", "exit-orbit", "Exit orbit");
  stop.onclick = () => document.body.classList.remove("orbit");
  document.body.append(stars, stop);
  // Mark education and internship cards as timeline entries.
  const entries = [...document.querySelectorAll("#m-about section > .acc")];
  if (entries.length) {
    $(".sk").previousElementSibling.id = "skills";
    const title = entries[0].previousElementSibling;
    title.id = "journey";
    entries.forEach((n, i) => {
      n.classList.add("milestone");
      n.id = "event-" + i;
    });
  }
  // Add a button to switch a project preview between flat and laptop views.
  document.querySelectorAll(".ui-stage").forEach((stage) => {
    const mount = el("div", "mount"),
      device = el("div", "device"),
      btn = el("button", "device-toggle", "3D laptop");
    stage.before(mount);
    mount.append(device, btn);
    device.append(stage);
    btn.setAttribute("aria-pressed", "false");
    btn.onclick = () => {
      const active = mount.classList.toggle("laptop");
      btn.setAttribute("aria-pressed", active);
      btn.textContent = active ? "Flat view" : "3D laptop";
    };
    device.onpointermove = (e) => {
      if (
        ui.reduced ||
        !mount.classList.contains("laptop") ||
        e.pointerType === "touch" ||
        matchMedia("(prefers-reduced-motion: reduce)").matches
      )
        return;
      const r = mount.getBoundingClientRect();
      device.style.setProperty(
        "--turn",
        ((e.clientX - r.left) / r.width - 0.5) * 20 + "deg",
      );
    };
    device.onpointerleave = () => device.style.removeProperty("--turn");
  });
})();
// Find the navigation links and the current page.
(() => {
  const nav = document.querySelector(".glass nav");
  const items = [...nav.querySelectorAll("a")];
  const contact = document.getElementById("contact");
  const current = items.find((a) => a.classList.contains("act")) || items[0];
  // Highlight Contact when the visitor scrolls to the bottom of Home.
  function highlight() {
    const atContact =
      contact &&
      scrollY > 2 &&
      (contact.getBoundingClientRect().top < innerHeight * 0.6 ||
        scrollY + innerHeight >= document.documentElement.scrollHeight - 2);
    const selected = atContact
      ? items.find((a) => a.hash === "#contact")
      : current;
    for (const a of items) {
      if (a === selected) {
        a.classList.add("act");
        a.setAttribute("aria-current", atContact ? "location" : "page");
      } else {
        a.classList.remove("act");
        a.removeAttribute("aria-current");
      }
    }
  }
  highlight();
  if (contact) {
    addEventListener("scroll", highlight, { passive: true });
    addEventListener("pageshow", highlight);
  }
  // Create the sound toggle and its speaker icon.
  const control = document.createElement("button");
  control.type = "button";
  control.className = "sound-toggle";
  control.setAttribute("aria-label", "Navigation sound");
  control.innerHTML =
    '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 9h4l5-4v14l-5-4H3Z"/><path class="muted" d="m16 10 5 5m0-5-5 5"/><path class="waves" d="M15.5 8.5a5 5 0 0 1 0 7M18.5 5.5a9 9 0 0 1 0 13"/></svg>';
  // Add the Settings button and its expandable panel.
  const actions = document.createElement("div");
  actions.className = "nav-actions";
  actions.innerHTML =
    '<button class="sound-toggle preferences-toggle" type="button" aria-label="Settings" aria-expanded="false" aria-controls="prefs"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M10 2h4l.6 2.7 2 .9L19 4.2 21.8 7l-1.4 2.4.9 2 2.2.6v3l-2.7.6-.8 1.8 1 2-2.7 2.4-2.2-1.4-2 .7-.6 2h-3l-.6-2.6-2-.9-2.3 1.1-2.5-2.5 1.2-2.3-.9-2L1 13.4v-3l2.6-.6.9-2-1.1-2.2L6 3.2l2.1 1.4 1.4-.4Z"/><circle cx="12" cy="12" r="3.6"/></svg></button><div id="prefs" hidden><strong>Settings</strong></div>';
  nav.append(actions);
  const settings = actions.firstElementChild,
    prefs = actions.lastElementChild;

  // Keep the panel visibility and button state in sync.
  function menu(open) {
    prefs.hidden = !open;
    settings.setAttribute("aria-expanded", String(open));
  }
  settings.onclick = () => menu(prefs.hidden);
  // Close Settings when the visitor clicks outside it or presses Escape.
  document.addEventListener("pointerdown", (e) => {
    if (!prefs.contains(e.target) && !settings.contains(e.target)) menu(false);
  });
  document.addEventListener("focusin", (e) => {
    if (!prefs.contains(e.target) && e.target !== settings) menu(false);
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && !prefs.hidden) {
      menu(false);
      settings.focus();
    }
  });
  // Add the terminal shortcut inside Settings.
  const shortcut = document.createElement("button");
  shortcut.className = "sound-toggle nav-terminal";
  shortcut.textContent = ">_";
  shortcut.setAttribute("aria-label", "Open terminal");
  shortcut.title = "Terminal ( / )";
  shortcut.onclick = () => {
    menu(false);
    document.dispatchEvent(new Event("show-terminal"));
  };
  prefs.append(shortcut);
  shortcut.textContent = ">_  Open terminal";
  nav.before(control);
  ui.setup(prefs, control);
  // Read the saved sound preference.
  let active = false,
    ctx;
  const key = "hanif.nav.audio";
  try {
    active = localStorage.getItem(key) === "on";
  } catch {}
  function render() {
    control.setAttribute("aria-pressed", String(active));
    prefs.querySelector("[data-option=audio]").checked = active;
    control.title = active ? "Turn sound off" : "Turn sound on";
  }
  // Generate a short navigation tone when sound is enabled.
  function ping(start, end) {
    if (!active) return;
    try {
      ctx ??= new (window.AudioContext || window.webkitAudioContext)();
      if (ctx.state === "suspended") ctx.resume().catch(() => {});
      const t = ctx.currentTime,
        o = ctx.createOscillator(),
        g = ctx.createGain();
      o.frequency.setValueAtTime(start, t);
      o.frequency.exponentialRampToValueAtTime(end, t + 0.13);
      g.gain.setValueAtTime(0, t);
      g.gain.linearRampToValueAtTime(0.045, t + 0.012);
      g.gain.exponentialRampToValueAtTime(0.0001, t + 0.165);
      o.connect(g).connect(ctx.destination);
      o.start(t);
      o.stop(t + 0.17);
    } catch {
      active = false;
      render();
      control.title = "Audio unavailable";
    }
  }
  control.onclick = () => {
    active = !active;
    render();
    if (active) ping(440, 1046);
    else if (ctx) {
      ctx.close().catch(() => {});
      ctx = null;
    }
    try {
      localStorage.setItem(key, active ? "on" : "off");
    } catch {}
  };
  render();
  addEventListener("pageshow", () => {
    try {
      active = localStorage.getItem(key) === "on";
      render();
    } catch {}
  });
  // Handle Home and Contact links without reloading the Home page.
  document.addEventListener(
    "click",
    (e) => {
      const a = e.target.closest(".glass a,.btns a");
      if (!a || e.ctrlKey || e.metaKey || e.shiftKey || e.altKey) return;
      ping(760, 420);
      if (contact && a.pathname.endsWith("/index.html")) {
        e.preventDefault();
        history.pushState(
          null,
          "",
          location.pathname + location.search + a.hash,
        );
        if (a.hash) contact.scrollIntoView();
        else window.scrollTo(0, 0);
      }
    },
    true,
  );
})();

// Rotate both HA logos slowly and speed up on hover or keyboard focus.
(() => {
  const nav = document.querySelector('.glass nav');
  for(const host of document.querySelectorAll('.glass .brand,.flip-f')){
    const ring=host.querySelector('.ha-ring');
    const spin=ring.animate([{transform:'rotate(0deg)'},{transform:'rotate(360deg)'}],{duration:32000,iterations:Infinity});
    function motion(){
      if(ui.reduced){spin.pause();spin.currentTime=0}
      else spin.play();
    }
    motion();
    addEventListener('prefschange',motion);
    for(const ev of ['pointerenter','focusin'])host.addEventListener(ev,()=>spin.updatePlaybackRate(1.8));
    for(const ev of ['pointerleave','focusout'])host.addEventListener(ev,()=>spin.updatePlaybackRate(1));
    // Play the letter animation once per session for each logo.
    const key=host.matches('.brand')?'ha-header':'ha-card';
    function introduce(){
      if(ui.reduced)return;
      try{if(sessionStorage.getItem(key))return;sessionStorage.setItem(key,'1')}catch{}
      host.querySelectorAll('.lt path').forEach((path,i)=>{
        const n=path.getTotalLength();
        path.animate([{strokeDasharray:'0 '+n,opacity:0},{strokeDasharray:n+' '+n,opacity:1}],
          {duration:720,delay:120+i*135,easing:'ease-out',fill:'backwards'});
      });
    }
    const observer=new IntersectionObserver(([entry])=>{
      if(!entry.isIntersecting)return;
      observer.disconnect();
      const boot=document.querySelector('#boot:not(.off)');
      if(!boot)return introduce();
      const watch=new MutationObserver(()=>{
        if(!boot.isConnected||boot.classList.contains('off')){
          watch.disconnect();setTimeout(introduce,380);
        }
      });
      watch.observe(document.body,{childList:true});watch.observe(boot,{attributes:true});
    });
    observer.observe(ring);
  }
  // Create the sliding highlight behind the active menu item.
  const pill=document.createElement('span');
  pill.className='active-pill';
  pill.setAttribute('aria-hidden','true');
  nav.append(pill);
  const links=[...nav.querySelectorAll(':scope > a')];
  // Match the highlight to the position and size of the current link.
  function position(){
    const active=nav.querySelector(':scope > a.act');
    if(!active)return;
    pill.style.transform='translateX('+active.offsetLeft+'px)';
    pill.style.width=active.offsetWidth+'px';
    pill.style.height=active.offsetHeight+'px';
  }
  // Reposition the highlight when the menu changes size or selection.
  const resize=new ResizeObserver(position);
  const changed=new MutationObserver(position);
  for(const link of links){resize.observe(link);changed.observe(link,{attributes:true,attributeFilter:['class']})}
  resize.observe(nav);position();
  nav.classList.add('has-pill');
  requestAnimationFrame(()=>requestAnimationFrame(()=>pill.classList.add('ready')));
  // Compact the menu on downward scroll and restore it on upward scroll.
  let previous=scrollY;
  addEventListener('scroll',()=>{
    const y=Math.max(scrollY,0);
    if(Math.abs(y-previous)<8 && y>10)return;
    nav.classList.toggle('compact', y>90 && y>previous);
    previous=y;
  },{passive:true});
  nav.addEventListener('click',e=>{
    const item=e.target.closest('a');
    if(!item||e.ctrlKey||e.metaKey||e.shiftKey||e.altKey)return;
    nav.classList.remove('compact');
    nav.querySelectorAll('a').forEach(a=>a.classList.toggle('act',a===item));
  });
  addEventListener('pageshow',e=>{
    if(e.persisted)nav.querySelectorAll('a').forEach(a=>a.classList.toggle('act',a.hasAttribute('aria-current')));
  });
})();
