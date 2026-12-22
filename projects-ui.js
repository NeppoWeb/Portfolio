// Create reusable elements for the project gallery and detail pages.
(() => {
  const make = (tag, cls, text = "") => {
    const n = document.createElement(tag);
    n.className = cls;
    n.textContent = text;
    return n;
  };
  const btn = (label, cls = "pc-btn") => make("button", cls, label);
  // Match project links to the correct detail pages.
  const deck = document.querySelector(".pc-deck");
  const slugs = ["fruit-recognition", "joballey", "nutrivision"];
  if (deck) {
    const [grid, list] = document.querySelectorAll(".pc-bar button");
    const slug = location.hash.slice(1);
    if (slugs.includes(slug)) location.replace("projects/" + slug + ".html");
    // Open the screenshot gallery when a project cover is clicked.
    document
      .querySelectorAll(".cover")
      .forEach(
        (b) =>
          (b.onclick = () =>
            window.projectGallery(
              b.closest(".proj").querySelector(".pc-assets img"),
              b,
            )),
      );
    // Switch between grid and list views and remember the selection.
    if (grid && list) {
      function setMode(value) {
        deck.classList.toggle("rows", value === "list");
        grid.setAttribute("aria-pressed", value !== "list");
        list.setAttribute("aria-pressed", value === "list");
        try {
          localStorage.setItem("projectView", value);
        } catch {}
      }
      grid.onclick = () => setMode("grid");
      list.onclick = () => setMode("list");
      let saved;
      try {
        saved = localStorage.getItem("projectView");
      } catch {}
      setMode(saved);
    }
  }
  // Create the image viewer and its controls.
  const dlg = make("dialog", "pc-gallery");
  dlg.setAttribute("aria-label", "Project gallery");
  dlg.innerHTML =
    '<div class="pc-tools"><button aria-label="Previous image">←</button><button aria-label="Next image">→</button><button aria-label="Zoom out">−</button><button aria-label="Reset zoom">100%</button><button aria-label="Zoom in">+</button><button aria-label="Close gallery">×</button></div><div class="pc-viewport"><img alt="" draggable="false"></div><div class="pc-caption" aria-live="polite"></div>';
  document.body.append(dlg);
  const [prev, next, out, reset, plus, close] = dlg.querySelectorAll("button"),
    viewport = dlg.children[1],
    photo = viewport.firstElementChild;
  let images = [],
    index = 0,
    scale = 1,
    origin,
    drag;
  // Adjust the magnification of the current screenshot.
  function zoom(n) {
    scale = Math.max(1, Math.min(4, n));
    reset.textContent = scale * 100 + "%";
    photo.style.width = scale * 100 + "%";
    photo.style.height = scale * 100 + "%";
    viewport.scrollLeft = (viewport.scrollWidth - viewport.clientWidth) / 2;
    viewport.scrollTop = (viewport.scrollHeight - viewport.clientHeight) / 2;
    out.disabled = scale === 1;
    plus.disabled = scale === 4;
  }
  // Display a screenshot by its position in the gallery.
  function show(n) {
    index = (n + images.length) % images.length;
    photo.src = images[index].src;
    photo.alt = images[index].alt;
    dlg.lastElementChild.textContent =
      index + 1 + " / " + images.length + "   ·   " + photo.alt;
    zoom(1);
  }
  // Collect the images for one project and remember the button that opened it.
  window.projectGallery = (image, trigger) => {
    origin = trigger;
    images = [
      ...trigger
        .closest(".proj")
        .querySelectorAll(
          ".pc-assets img,.ui-tab img,.shot img,.phone-picks img",
        ),
    ];
    dlg.showModal();
    show(Math.max(0, images.indexOf(image)));
    close.focus();
  };
  // Connect the navigation, zoom, reset and close buttons.
  prev.onclick = () => show(index - 1);
  next.onclick = () => show(index + 1);
  plus.onclick = () => zoom(scale + 0.5);
  out.onclick = () => zoom(scale - 0.5);
  reset.onclick = () => zoom(1);
  photo.ondblclick = () => zoom(scale === 1 ? 2 : 1);
  close.onclick = () => dlg.close();
  dlg.onclose = () => origin?.focus({ preventScroll: true });
  // Handle keyboard shortcuts while the gallery is open.
  dlg.onkeydown = (e) => {
    const action = {
      ArrowLeft: prev,
      ArrowRight: next,
      "+": plus,
      "=": plus,
      "-": out,
      0: reset,
    }[e.key];
    if (action) {
      e.preventDefault();
      action.click();
    }
  };
  // Let the visitor drag a magnified image.
  viewport.onpointerdown = (e) => {
    if (e.pointerType !== "mouse" || scale === 1) return;
    drag = [e.clientX + viewport.scrollLeft, e.clientY + viewport.scrollTop];
    viewport.setPointerCapture(e.pointerId);
  };
  viewport.onpointermove = (e) => {
    if (drag) {
      viewport.scrollLeft = drag[0] - e.clientX;
      viewport.scrollTop = drag[1] - e.clientY;
    }
  };
  viewport.onlostpointercapture = () => (drag = null);
  // Build the interactive phone preview for NutriVision.
  function phonePanel() {
    const area = make("div", "pc-phone-area"),
      phone = btn("", "pc-phone"),
      screen = make("img", ""),
      picks = make("div", "phone-picks");
    phone.setAttribute("aria-label", "Open phone screen in gallery");
    phone.append(screen);
    let current;
    for (const [key, label] of [
      ["home", "Home"],
      ["scan", "Food scanner"],
      ["stats", "Progress"],
      ["profile", "Profile"],
    ]) {
      const pick = btn("", "pc-btn"),
        img = make("img", "");
      img.src = "nv-" + key + ".jpg";
      img.alt = label;
      pick.setAttribute("aria-label", label);
      pick.append(img, make("span", "", label));
      picks.append(pick);
      pick.onclick = () => {
        current = img;
        screen.src = img.src;
        screen.alt = label;
        for (const b of picks.children)
          b.setAttribute("aria-pressed", b === pick);
      };
    }
    picks.firstChild.click();
    phone.onclick = () => window.projectGallery(current, phone);
    area.append(phone, picks);
    const tilt = (x, y) => {
      phone.style.transform = "rotateY(" + x + "deg) rotateX(" + y + "deg)";
    };
    if (!matchMedia("(prefers-reduced-motion: reduce)").matches) {
      phone.onpointermove = (e) => {
        if (ui.reduced || e.pointerType === "touch") return;
        const b = phone.getBoundingClientRect();
        tilt(
          ((e.clientX - b.left) / b.width - 0.5) * 38,
          (0.5 - (e.clientY - b.top) / b.height) * 20,
        );
      };
      phone.onpointerleave = () => tilt(-10, 3);
      const angle = make("input", "");
      angle.type = "range";
      angle.min = -28;
      angle.max = 28;
      angle.value = -10;
      angle.setAttribute("aria-label", "Rotate phone");
      angle.oninput = () => tilt(angle.value, 3);
      phone.onpointerleave = () => tilt(angle.value, 3);
      const label = make("label", "angle", "Rotate phone");
      label.append(angle);
      picks.append(label);
    }
    return area;
  }
  // Skip the detail view when the page already contains project cards.
  if (deck) return;
  const mount = document.querySelector("#nv-device");
  if (mount) {
    mount.append(phonePanel());
    return;
  }
  // Read the project content before moving it into tabs.
  const proj = document.querySelector(".proj"),
    i = Number(document.querySelector("[data-project]").dataset.project);
  const nodes = [...proj.querySelector(".acc-b>div").children];
  const tabs = make("div", "pc-tabs");
  proj.className = "proj pc-detail";
  proj.replaceChildren(tabs);
  // Define the tab labels and their display order.
  const sections =
    i === 2
      ? ["Overview", "App screens", "Video"]
      : ["Overview", "Development", "User Interface", "System Design"];
  // Create each tab and its corresponding content panel.
  const panes = sections.map((name, k) => {
    const pane = make("div", "pc-pane"),
      tab = btn(name);
    pane.hidden = k > 0;
    pane.id = "panel-" + i + "-" + k;
    tab.setAttribute("aria-controls", pane.id);
    tab.setAttribute("aria-pressed", k === 0);
    tabs.append(tab);
    proj.append(pane);
    tab.onclick = () => {
      proj.querySelector("video")?.pause();
      panes.forEach((p, j) => {
        p.hidden = j !== k;
        tabs.children[j].setAttribute("aria-pressed", j === k);
      });
    };
    return pane;
  });
  nodes
    .at(-1)
    .querySelectorAll(".tc")
    .forEach((b) => {
      const name = b.getAttribute("aria-label");
      const k =
        i === 2
          ? name === "Powtoon"
            ? 2
            : 1
          : ["DFD", "ERD"].includes(name)
            ? 3
            : 2;
      b.removeAttribute("aria-expanded");
      b.setAttribute("aria-label", name + " — Open " + sections[k]);
      b.title = "Open " + sections[k];
      b.onclick = () => {
        const tab = tabs.children[k];
        tab.click();
        tab.focus({ preventScroll: true });
        proj.scrollIntoView();
      };
    });
  {
    const ui = nodes.findIndex((n) => n.matches(".ui-show")),
      shots = nodes.findIndex((n) => n.matches(".shots"));
    panes[0].append(nodes[0], nodes[1], nodes.at(-1));
    panes[1].append(...nodes.slice(2, ui - 1));
    panes[2].append(nodes[ui]);
    panes[3].append(nodes[shots - 1], nodes[shots]);
    const display = nodes[ui],
      p = panes[2],
      grid = make("div", "plain-grid"),
      mode = btn("Explore in 3D");
    display.hidden = true;
    display.querySelectorAll(".ui-tab img").forEach((im) => {
      const b = btn("", "preview-shot"),
        pic = im.cloneNode();
      pic.alt = "";
      b.append(pic, make("span", "", im.alt));
      b.onclick = () => window.projectGallery(im, b);
      grid.append(b);
    });
    mode.setAttribute("aria-pressed", "false");
    mode.onclick = () => {
      const open = display.hidden;
      display.hidden = !open;
      grid.hidden = open;
      mode.textContent = open ? "Thumbnail gallery" : "Explore in 3D";
      mode.setAttribute("aria-pressed", open);
    };
    p.prepend(mode, grid);
    display.querySelector(".device-toggle")?.click();
  }
})();
