/* Point scan. Called from the browser after the page paints. */
let attachClouds = null;

export function mountClouds() {
  if (typeof document === "undefined") return;
  if (!attachClouds) attachClouds = createRuntime();
  attachClouds();
}

function createRuntime() {
  const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const root = document.documentElement;

  const rand = (() => {
    let a = 0xC0DE;
    return () => {
      a |= 0;
      a = (a + 0x6d2b79f5) | 0;
      let t = Math.imul(a ^ (a >>> 15), 1 | a);
      t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  })();

  const pts = [];
  const push = (x, y, z, kind) => pts.push(x, y, z, kind);

  function edge(a, b, n, kind) {
    for (let i = 0; i <= n; i++) {
      const t = i / n;
      push(
        a[0] + (b[0] - a[0]) * t + (rand() - 0.5) * 0.03,
        a[1] + (b[1] - a[1]) * t + (rand() - 0.5) * 0.03,
        a[2] + (b[2] - a[2]) * t + (rand() - 0.5) * 0.03,
        kind
      );
    }
  }

  function knot(c, r, n, kind) {
    for (let i = 0; i < n; i++) {
      const a = rand() * Math.PI * 2;
      const u = rand() * 2 - 1;
      const ring = Math.sqrt(1 - u * u) * r * (0.35 + rand() * 0.65);
      push(c[0] + Math.cos(a) * ring, c[1] + u * r, c[2] + Math.sin(a) * ring, kind);
    }
  }

  function block(c, s, kind, n) {
    const [cx, cy, cz] = c;
    const hx = s[0] / 2, hy = s[1] / 2, hz = s[2] / 2;
    for (let i = 0; i < n; i++) {
      const face = (rand() * 6) | 0;
      let x = (rand() - 0.5) * s[0];
      let y = (rand() - 0.5) * s[1];
      let z = (rand() - 0.5) * s[2];
      if (face === 0) x = -hx;
      else if (face === 1) x = hx;
      else if (face === 2) y = -hy;
      else if (face === 3) y = hy;
      else if (face === 4) z = -hz;
      else z = hz;
      push(cx + x, cy + y, cz + z, kind);
    }
  }

  const spineTop = 7.5;
  const spineBot = -7.5;
  edge([0, spineBot, 0], [0, spineTop, 0], 110, 1);
  for (let i = 0; i < 520; i++) {
    const y = spineBot + rand() * (spineTop - spineBot);
    const a = rand() * Math.PI * 2;
    const r = 0.05 + rand() * 0.16;
    push(Math.cos(a) * r, y, Math.sin(a) * r, 0);
  }

  const placed = [
    { y: 6.1, ang: 0.35, r: 2.9, s: [2.3, 1.05, 1.55] },
    { y: 3.35, ang: 2.05, r: 3.15, s: [1.7, 1.35, 2.05] },
    { y: 0.7, ang: 3.55, r: 2.55, s: [2.15, 0.9, 1.45] },
    { y: -1.85, ang: 4.7, r: 3.05, s: [1.65, 1.2, 1.45], live: true },
    { y: -4.45, ang: 5.7, r: 2.7, s: [2.05, 1.0, 1.85] },
    { y: -6.7, ang: 1.15, r: 2.35, s: [2.4, 0.8, 1.35] },
  ].map((m) => ({
    ...m,
    c: [Math.cos(m.ang) * m.r, m.y, Math.sin(m.ang) * m.r],
  }));

  placed.forEach((m) => {
    const kind = m.live ? 2 : 0;
    block(m.c, m.s, kind, 720);
    knot([0, m.y, 0], 0.22, 70, 1);
  });

  const joinA = placed[0].c;
  const joinB = placed[1].c;
  const live = placed.find((m) => m.live).c;

  const data = new Float32Array(pts);
  const anchors = {
    join: [(joinA[0] + joinB[0]) / 2, (joinA[1] + joinB[1]) / 2, (joinA[2] + joinB[2]) / 2],
    live: [live[0], live[1], live[2]],
  };

  function lookAt(e, c) {
    let zx = e[0] - c[0], zy = e[1] - c[1], zz = e[2] - c[2];
    let l = Math.hypot(zx, zy, zz);
    zx /= l; zy /= l; zz /= l;
    let xx = zz, xy = 0, xz = -zx;
    l = Math.hypot(xx, xy, xz) || 1;
    xx /= l; xz /= l;
    const yx = zy * xz - zz * xy, yy = zz * xx - zx * xz, yz = zx * xy - zy * xx;
    return [
      xx, yx, zx, 0,
      xy, yy, zy, 0,
      xz, yz, zz, 0,
      -(xx * e[0] + xy * e[1] + xz * e[2]),
      -(yx * e[0] + yy * e[1] + yz * e[2]),
      -(zx * e[0] + zy * e[1] + zz * e[2]),
      1,
    ];
  }
  function persp(fov, asp, n, f) {
    const t = 1 / Math.tan(fov / 2);
    return [t / asp, 0, 0, 0, 0, t, 0, 0, 0, 0, (f + n) / (n - f), -1, 0, 0, (2 * f * n) / (n - f), 0];
  }
  function mul(a, b) {
    const o = new Array(16);
    for (let i = 0; i < 4; i++) {
      for (let j = 0; j < 4; j++) {
        let s = 0;
        for (let k = 0; k < 4; k++) s += a[k * 4 + j] * b[i * 4 + k];
        o[i * 4 + j] = s;
      }
    }
    return o;
  }
  function rotY(a) {
    const c = Math.cos(a), s = Math.sin(a);
    return [c, 0, -s, 0, 0, 1, 0, 0, s, 0, c, 0, 0, 0, 0, 1];
  }
  function rotX(a) {
    const c = Math.cos(a), s = Math.sin(a);
    return [1, 0, 0, 0, 0, c, s, 0, 0, -s, c, 0, 0, 0, 0, 1];
  }

  const VS = `
    attribute vec4 aPos;
    uniform mat4 uMvp;
    uniform float uDpr;
    uniform float uSweep;
    varying vec3 vCol;
    varying float vLit;
    void main() {
      vec3 p = aPos.xyz;
      float kind = aPos.w;
      vec4 clip = uMvp * vec4(p, 1.0);
      gl_Position = clip;
      float ang = atan(p.z, p.x);
      float d = abs(atan(sin(ang - uSweep), cos(ang - uSweep)));
      vLit = smoothstep(0.28, 0.0, d);
      float h = clamp((p.y + 21.0) / 42.0, 0.0, 1.0);
      vec3 steel = mix(vec3(0.50, 0.58, 0.66), vec3(0.90, 0.93, 0.96), h);
      vec3 col = kind > 1.5 ? vec3(0.93, 0.34, 0.28) : kind > 0.5 ? mix(steel, vec3(0.94, 0.96, 0.98), 0.72) : steel;
      vCol = col;
      float boost = kind > 1.5 ? 1.15 : kind > 0.5 ? 1.2 : 1.0;
      gl_PointSize = boost * clamp(78.0 / max(clip.w, 0.001), 0.85, 1.85) * uDpr;
    }
  `;
  const FS = `
    precision mediump float;
    varying vec3 vCol;
    varying float vLit;
    void main() {
      vec2 p = gl_PointCoord - vec2(0.5);
      if (dot(p, p) > 0.25) discard;
      vec3 c = mix(vCol, vec3(0.94, 0.95, 0.96), vLit * 0.32);
      gl_FragColor = vec4(c, 1.0);
    }
  `;

  function program(gl) {
    const sh = (type, src) => {
      const s = gl.createShader(type);
      gl.shaderSource(s, src);
      gl.compileShader(s);
      if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) {
        console.error(gl.getShaderInfoLog(s));
        return null;
      }
      return s;
    };
    const v = sh(gl.VERTEX_SHADER, VS);
    const f = sh(gl.FRAGMENT_SHADER, FS);
    if (!v || !f) return null;
    const p = gl.createProgram();
    gl.attachShader(p, v);
    gl.attachShader(p, f);
    gl.bindAttribLocation(p, 0, "aPos");
    gl.linkProgram(p);
    if (!gl.getProgramParameter(p, gl.LINK_STATUS)) {
      console.error(gl.getProgramInfoLog(p));
      return null;
    }
    return p;
  }


  const views = [];
  let yaw = 0.36;
  let tilt = 0;
  let sweep = 0.8;
  let running = false;
  let last = 0;

  function size(view) {
    const dpr = Math.min(devicePixelRatio || 1, 2);
    const w = view.canvas.clientWidth;
    const h = view.canvas.clientHeight;
    if (w < 2 || h < 2) return null;
    const Wpx = Math.round(w * dpr);
    const Hpx = Math.round(h * dpr);
    if (view.canvas.width !== Wpx || view.canvas.height !== Hpx) {
      view.canvas.width = Wpx;
      view.canvas.height = Hpx;
    }
    return { w, h, dpr };
  }

  function mvpFor(view, box) {
    const model = mul(rotY(view.mode === "hero" ? yaw : view.yaw), rotX(view.mode === "hero" ? tilt : -0.08));
    const eye = view.mode === "hero" ? [32, 2, 28] : [48, 2.2, 8];
    const viewM = lookAt(eye, view.mode === "hero" ? [0, 0, 0] : [0, 0.4, 0]);
    const proj = persp(view.mode === "hero" ? 0.6 : 0.52, box.w / box.h, 8, 200);
    return { mvp: mul(proj, mul(viewM, model)) };
  }

  function project(mvp, p, w, h) {
    const x = p[0], y = p[1], z = p[2];
    const c0 = mvp[0] * x + mvp[4] * y + mvp[8] * z + mvp[12];
    const c1 = mvp[1] * x + mvp[5] * y + mvp[9] * z + mvp[13];
    const c2 = mvp[2] * x + mvp[6] * y + mvp[10] * z + mvp[14];
    const c3 = mvp[3] * x + mvp[7] * y + mvp[11] * z + mvp[15];
    if (c3 <= 0.1) return null;
    const ndx = c0 / c3;
    const ndy = c1 / c3;
    const ndz = c2 / c3;
    if (ndz < -1 || ndz > 1 || ndx < -1.1 || ndx > 1.1) return null;
    return [(ndx * 0.5 + 0.5) * w, (1 - (ndy * 0.5 + 0.5)) * h];
  }

  function placeCallouts() {}

  function draw(view, box) {
    const { gl } = view;
    gl.viewport(0, 0, view.canvas.width, view.canvas.height);
    gl.clearColor(0, 0, 0, 0);
    gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT);
    const { mvp } = mvpFor(view, box);
    gl.useProgram(view.prog);
    gl.uniformMatrix4fv(view.uMvp, false, mvp);
    gl.uniform1f(view.uDpr, box.dpr);
    gl.uniform1f(view.uSweep, reduce ? 1.1 : sweep);
    gl.drawArrays(gl.POINTS, 0, data.length / 4);
    placeCallouts(view, mvp, box);
  }

  function frame(now) {
    const dt = Math.min(0.05, (now - last) / 1000);
    last = now;
    if (!reduce) {
      yaw += dt * ((Math.PI * 2) / 70);
      sweep += dt * ((Math.PI * 2) / 7.5);
    }
    let live = false;
    views.forEach((view) => {
      if (!view.on || !view.canvas.isConnected) return;
      const box = size(view);
      if (!box) return;
      live = true;
      draw(view, box);
    });
    if (live && !reduce) requestAnimationFrame(frame);
    else running = false;
  }

  function kick() {
    if (running) return;
    running = true;
    last = performance.now();
    requestAnimationFrame(frame);
  }

  const io = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      const view = views.find((v) => v.canvas === entry.target);
      if (!view) return;
      view.on = entry.isIntersecting;
    });
    if (views.some((v) => v.on)) kick();
  }, { threshold: 0.05 });

  function bind(canvas) {
    if (canvas.dataset.bound) return;
    const gl = canvas.getContext("webgl", { alpha: true, antialias: false, premultipliedAlpha: false, powerPreference: "high-performance" });
    if (!gl) return;
    const prog = program(gl);
    if (!prog) return;
    const buf = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buf);
    gl.bufferData(gl.ARRAY_BUFFER, data, gl.STATIC_DRAW);
    gl.useProgram(prog);
    gl.enableVertexAttribArray(0);
    gl.vertexAttribPointer(0, 4, gl.FLOAT, false, 16, 0);
    gl.enable(gl.DEPTH_TEST);
    canvas.dataset.bound = "1";
    views.push({
      gl, canvas, prog,
      mode: canvas.dataset.cloud,
      uMvp: gl.getUniformLocation(prog, "uMvp"),
      uDpr: gl.getUniformLocation(prog, "uDpr"),
      uSweep: gl.getUniformLocation(prog, "uSweep"),
      on: true,
      yaw: canvas.dataset.cloud === "profile" ? -0.06 : 0.36,
      tilt: 0,
    });
    io.observe(canvas);
  }

  function attach() {
    for (let i = views.length - 1; i >= 0; i--) {
      if (!views[i].canvas.isConnected) views.splice(i, 1);
    }
    document.querySelectorAll("[data-cloud]").forEach(bind);
    if (views.length) root.classList.add("cloud-on");
    const hero = document.querySelector(".hero");
    if (hero && !reduce && !hero.dataset.cloudTilt) {
      hero.dataset.cloudTilt = "1";
      hero.addEventListener("pointermove", (e) => {
        const r = hero.getBoundingClientRect();
        const nx = (e.clientX - r.left) / r.width - 0.5;
        const ny = (e.clientY - r.top) / r.height - 0.5;
        tilt += ((ny * -0.1) - tilt) * 0.08;
        yaw += nx * 0.002;
      }, { passive: true });
    }
    if (views.some((v) => v.on)) kick();
  }

  addEventListener("resize", () => { if (!running) kick(); });
  return attach;
}
