// Fit the name on the Home page to the available width.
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
  // Cycle through the skills shown below the name.
  const motion = matchMedia("(prefers-reduced-motion: reduce)");
  const word = document.querySelector("#focus-word");
  // Edit these phrases to change the rotating text.
  const phrases = [
    "Web development",
    "UI/UX design",
    "Computer vision",
    "Software testing",
  ];
  let phrase = 0;
  // Change the phrase every 4.5 seconds unless motion is limited or the page is hidden.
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
  // Get the canvas that displays the three interactive models.
  const pad = document.querySelector("#shape"),
    canvas = pad.querySelector("canvas"),
    g = canvas.getContext("2d"),
    label = document.querySelector("#shape-name");
  const tau = Math.PI * 2,
    names = ["Artificial Intelligence", "Web Development", "UI/UX Design"];
  // Keep these captions in the same order as the models.
  const captions = [
    "Teaching a model to recognise fruit from photos.",
    "Turning ideas into responsive digital experiences.",
    "Designing a meal tracker around a single photo.",
  ];
  // Store the points and connections that form each 3D model.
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
  // Connect five layers of points to draw the neural network.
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
  // Arrange points in rings around the globe.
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
  // Build three stacked layers for the design model.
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
  // Track the selected model and its rotation.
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
  // Project the 3D points onto the canvas and draw the connecting lines.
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
  // Request the next frame only when the model needs to be drawn.
  function schedule() {
    if (!frame && visible) frame = requestAnimationFrame(draw);
  }
  // Adjust the drawing area when the available space changes.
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
  // Record the pointer position so dragging can rotate the model.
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
  // Switch models on a click or tap after checking for a drag.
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
// Copy the email address and show temporary feedback on the Contact button.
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
  // Create the curved lines behind the Contact section.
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
  // Schedule wave animation only when the section and motion settings allow it.
  function schedule() {
    if (
      visible &&
      !id &&
      !document.documentElement.classList.contains("no-network")
    )
      id = requestAnimationFrame(draw);
  }
  // Move the waves in response to time and pointer position.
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
  // Apply changes to the background animation settings.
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

// Stylised 3D portrait, built from cross-sections of the head and shoulders.
// Draw the interactive human portrait next to About Me on the Home page.
(() => {
  const pad=document.querySelector('#avatar'), ctx=pad.querySelector('canvas').getContext('2d');
  const {sin,cos,PI,exp}=Math, vertices=[],faces=[];
  const peak=(v,w)=>exp(-((v/w)**2));
  // Connect rings of vertices to form a 3D surface.
  function mesh(rows,n,kind,fn){
    const start=vertices.length;
    rows.forEach((row,i)=>{
      for(let j=0;j<n;j++){
        const a=2*PI*j/n;
        vertices.push([...fn(row,sin(a),cos(a),a),kind]);
        if(!i)continue;
        const u=start+i*n+j,v=start+i*n+(j+1)%n;
        faces.push([u-n,u,v,kind],[u-n,v,v-n,kind]);
      }
    });
  }
  // Define the outline of the face from the crown to the chin.
  // height, width, front, rear, nose projection
  mesh([[-101,2,1,4],[-98,19,18,22],[-91,31,29,34],[-80,40,36,45],
    [-70,44,41,49],[-60,45,44,51],[-52,45,45,52],[-46,45,46,52,1],
    [-42,45,44,52,4],[-38,45,43,51,7],[-34,45,43,50,10],[-29,45,44,49,12],
    [-24,44,45,47,14],[-21,44,45,45,15],[-18,43,45,44,13],[-15,42,46,42,5],
    [-11,41,47,40,1],[-7,40,48,37],[-4,39,47,34],[-1,38,48,30],
    [4,36,46,26],[10,32,46,20],[16,26,45,11],[21,19,42,1],[24,10,37,-15],[25,1,31,-29]],
    48,0,([y,w,f,b,nose=0],s,c)=>{
      const x=w*s, dx=Math.abs(x)-18;
      let z=(f-b)/2+c*(f+b)/2;
      if(c>0){
        z+=nose*peak(x,y<-24?6:8)+4*peak(dx,12)*peak(y+46,4)
          -7*peak(dx,11)*peak(y+37,5)+4*peak(dx-6,10)*peak(y+24,8)
          +2*peak(x,13)*peak(y+7,2)-2*peak(x,14)*peak(y+4,1.8);
      }
      return [x,y,z];
    });
  // Build the neck, shoulders, collar, ears and hair.
  const sections=([y,w,d,z],s,c)=>[w*s,y,z+d*c];
  mesh([[0,29,28,-6],[25,26,27,-6],[44,28,28,-5],[60,36,31,-3]],30,1,sections);
  mesh([[37,31,32,-6],[44,41,37,-6],[52,61,41,-5],[62,88,45,-4],[73,105,47,-3],[88,114,49,-3],[114,121,49,-2],[139,128,49,-1]],40,2,
    (row,s,c)=>{let [x,y,z]=sections(row,s,c);return [x,y+Math.max(0,c)**6*12,z]});
  mesh([[36,31,31,-5],[39,35,35,-5],[46,37,36,-5]],36,3,
    (row,s,c)=>{let [x,y,z]=sections(row,s,c);return [x,y+12*Math.max(c,0)**4,z]});
  for(const sign of [-1,1])mesh([-1.55,-1,-.55,0,.45,.9,1.55],12,0,(a,s,c)=>[sign*(44+6*s*cos(a)), -22+15*sin(a),1+9*c*cos(a)]);
  mesh([0,.15,.3,.48,.64,.78,.9,1],36,4,(t,s,c,a)=>{
    const edge=-26-47*Math.max(c,0)**.45+3*sin(3*a)+2*sin(6*a);
    const r=cos(t*PI/2)*(1+.07*sin(5*a+t*3)*sin(t*PI));
    return [51*s*r-5*t,edge+(-112-edge)*sin(t*PI/2)-5*s*sin(t*PI),-4+59*c*r+9*t];
  });
  // Scatter dots across the surface and use its angle to calculate brightness.
  const dots=[],rand=Math.random,clamp=x=>Math.max(0,Math.min(1,x));
  // Sample each surface in proportion to its area, retaining its lighting normal.
  for(const [i,j,k,m] of faces){
    const a=vertices[i],b=vertices[j],d=vertices[k];
    const [x,y,z]=b.map((v,h)=>v-a[h]),[u,v,w]=d.map((t,h)=>t-a[h]);
    let X=y*w-z*v,Y=z*u-x*w,Z=x*v-y*u;
    const len=Math.hypot(X,Y,Z);
    if(!len)continue;
    const sign=(m===4?1:-1)/len;
    X*=sign;Y*=sign;Z*=sign;
    if(Z<-.55)continue;
    for(let n=Math.floor(len*.135+rand());n--;){
      const t=Math.sqrt(rand()),p=rand()*t,q=t-p;
      const xx=a[0]+x*p+u*q,yy=a[1]+y*p+v*q,zz=a[2]+z*p+w*q;
      if(m===0&&yy<-74&&zz>0)continue;
      const shade=m===0&&zz>25?1-.84*peak(Math.abs(xx)-17,10)*peak(yy+37,3)-.82*peak(xx,13)*peak(yy+4,1.6):1;
      dots.push({x:xx,y:yy,z:zz,m,X,Y,Z,r:.58+rand()*.96,shade,delay:rand()*.33,
        sx:rand()*320-160,sy:rand()*280-140,dx:0,dy:0});
    }
  }
  // Store the display mode, pointer position and animation timing.
  let wire=false,shown=false,frame=0,last=0,time=0,age=0,mx=0,my=0,inside=false,yaw=0,tilt=0;
  // Edit these colours to change the portrait particles.
  const colors=['#76edff','#60caff','#749aff','#b9faff','#9fafff'];
  const glow=document.createElement('canvas');glow.width=160;glow.height=140;
  const blur=glow.getContext('2d');
  function schedule(){if(shown&&!frame&&!document.hidden)frame=requestAnimationFrame(draw)}
  // Animate the portrait as it forms, breathes and follows the pointer.
  function draw(now){
    frame=0;if(!shown)return;
    const still=ui.reduced;
    if(!still&&now-last<31)return schedule();
    const dt=Math.min(.05,(now-last)/1000);last=now;
    time+=dt;age+=dt;
    yaw+=((inside?mx*.0017:0)-yaw)*.13;
    tilt+=((inside?my*.00086:0)-tilt)*.13;
    const angle=.37+(still?0:yaw+.045*sin(time*.65)),c=cos(angle),s=sin(angle);
    const breath=still?0:sin(time*1.6);
    ctx.setTransform(2,0,0,2,320,280);ctx.clearRect(-160,-140,320,280);
    function project(x,y,z,m){
      const head=m===0||m===4,depth=head?z*c-x*s:z;
      const f=600/(600-depth);
      return [(head?x*c+z*s:x)*f,(y+(head&&!still?tilt*depth:0))*f-breath*(head?1:2.1),depth];
    }
    if(wire){
      const pts=vertices.map(a=>project(...a));
      ctx.lineWidth=.65;
      for(let i=0;i<faces.length;i+=2){
        const [a,b,d,m]=faces[i],e=faces[i+1][2];
        if(pts[a][2]<0||pts[a][1]>118)continue;
        ctx.strokeStyle=colors[m];ctx.globalAlpha=.44*clamp((125-pts[a][1])/47);
        ctx.beginPath();ctx.moveTo(...pts[b]);ctx.lineTo(...pts[a]);ctx.lineTo(...pts[e]);ctx.stroke();
      }
    }else for(const o of dots){
      const {x,y,z,m,X,Y,Z,r}=o;
      const [px,py,pz]=project(x,y,z,m);
      const nz=m===0||m===4?Z*c-X*s:Z;
      if(nz<-.12||pz<-12)continue;
      const progress=still?1:clamp((age-o.delay)*1.06);
      const scatter=(1-progress)**3;
      const dx=px-mx,dy=py-my,dist=Math.sqrt(dx*dx+dy*dy)+.01;
      const push=inside&&!still?32*clamp(1-dist/39)**2/dist:0;
      o.dx=still?0:o.dx*.82+dx*push*.18;o.dy=still?0:o.dy*.82+dy*push*.18;
      const light=.23+.48*clamp(.5*Z-.48*X-.65*Y)+.57*(1-Math.abs(nz))**3;
      ctx.globalAlpha=clamp(light*o.shade*clamp((138-py)/60)*clamp((152-Math.abs(px))/38)*clamp(progress*3));
      ctx.fillStyle=r>1.43?'#dbffff':colors[m];
      ctx.fillRect(px+(o.sx-px)*scatter+o.dx,py+(o.sy-py)*scatter+o.dy,r,r);
    }
    ctx.globalAlpha=1;blur.clearRect(0,0,160,140);blur.drawImage(ctx.canvas,0,0,160,140);
    ctx.save();ctx.globalAlpha=.57;ctx.filter='blur(7px)';ctx.globalCompositeOperation='lighter';
    ctx.drawImage(glow,-160,-140,320,280);ctx.restore();
    if(!still)schedule();
  }
  // Convert pointer coordinates to the coordinate system of the portrait.
  pad.onpointermove=e=>{
    const b=pad.getBoundingClientRect();
    mx=(e.clientX-b.left)*320/b.width-160;my=(e.clientY-b.top)*280/b.height-140;
    inside=e.pointerType!=='touch';
  };
  pad.onpointerleave=pad.onpointercancel=()=>inside=false;
  // Switch between particles and wireframe when the portrait is clicked.
  pad.onclick=()=>{wire=!wire;pad.setAttribute('aria-pressed',String(wire));schedule()};
  // Stop drawing outside the viewport and restart when the portrait returns.
  new IntersectionObserver(([e])=>{
    shown=e.isIntersecting;
    if(shown){age=0;last=0;schedule()}
    else{cancelAnimationFrame(frame);frame=0;inside=false}
  }).observe(pad);
  addEventListener('prefschange',schedule);
  document.addEventListener('visibilitychange',schedule);
})();
