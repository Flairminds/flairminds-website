import { useEffect, useRef, useState } from "react";
import * as T from "three";
import s from "./GccOffering.module.css";

const clamp = (v, a, b) => (v < a ? a : v > b ? b : v);
const lerp = (a, b, t) => a + (b - a) * t;
const range = (t, a, b) => clamp((t - a) / (b - a), 0, 1);
const inOut = (u) => u * u * (3 - 2 * u);
const outBack = (u) => { const c1 = 1.5; const c3 = c1 + 1; return 1 + c3 * Math.pow(u - 1, 3) + c1 * Math.pow(u - 1, 2); };
const pulse = (t, a, b, c, d) => range(t, a, b) * (1 - range(t, c, d));

const Fallback = () => (
  <svg viewBox="0 0 400 400" width="100%" height="100%" focusable="false" aria-hidden="true">
    <defs>
      <linearGradient id="fgV" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#0B1F3A" /><stop offset="1" stopColor="#1E3A8A" /></linearGradient>
      <radialGradient id="fgP"><stop offset="0" stopColor="#0B1F3A" /><stop offset="1" stopColor="#2563EB" stopOpacity=".6" /></radialGradient>
    </defs>
    <ellipse cx="200" cy="330" rx="130" ry="30" fill="url(#fgP)" /><ellipse cx="200" cy="330" rx="130" ry="30" fill="none" stroke="#93C5FD" strokeWidth="3" />
    <rect x="196" y="40" width="8" height="34" rx="4" fill="#0B1F3A" /><circle cx="200" cy="38" r="9" fill="#34D399" />
    <rect x="110" y="72" width="180" height="120" rx="58" fill="#F4F7FF" stroke="#C7D2FE" strokeWidth="3" />
    <rect x="130" y="98" width="140" height="70" rx="34" fill="url(#fgV)" /><ellipse cx="172" cy="133" rx="9" ry="14" fill="#6EE7D0" /><ellipse cx="228" cy="133" rx="9" ry="14" fill="#6EE7D0" />
    <rect x="140" y="196" width="120" height="100" rx="52" fill="#F4F7FF" stroke="#C7D2FE" strokeWidth="3" /><circle cx="200" cy="236" r="17" fill="#7DD3FC" />
  </svg>
);

const HeroRobot = () => {
  const stageRef = useRef(null);
  const canvasRef = useRef(null);
  const [failed, setFailed] = useState(false);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const stage = stageRef.current;
    const canvas = canvasRef.current;
    if (!stage || !canvas) return undefined;
    const motionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");

    // keep the look of the original (three r128): no colour management, legacy light units
    T.ColorManagement.enabled = false;
    let renderer;
    try {
      renderer = new T.WebGLRenderer({ canvas, antialias: true, alpha: true, powerPreference: "high-performance" });
    } catch (e) { setFailed(true); return undefined; }
    renderer.outputColorSpace = T.LinearSRGBColorSpace;
    renderer.useLegacyLights = true;
    const small = window.innerWidth < 700 || window.matchMedia("(pointer: coarse)").matches;
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, small ? 1.5 : 2));
    renderer.setClearColor(0x000000, 0);
    renderer.localClippingEnabled = true;

    const scene = new T.Scene();
    const camera = new T.PerspectiveCamera(32, 1, 1, 200);
    const disposables = [];
    const track = (o) => { disposables.push(o); return o; };

    /* reflections */
    let env = null;
    try {
      const pm = new T.PMREMGenerator(renderer);
      const es = new T.Scene();
      es.background = new T.Color(0xcfd9ee);
      [[0, 24, 0, 34, 0xffffff, 4], [-22, 8, 14, 22, 0xffffff, 3], [22, 4, -8, 18, 0xbcd0ff, 2.4], [0, -20, 0, 30, 0x8da2e8, 1.2]].forEach((p) => {
        const m = new T.Mesh(new T.PlaneGeometry(p[3], p[3]), new T.MeshBasicMaterial({ color: new T.Color(p[4]).multiplyScalar(p[5]), side: T.DoubleSide }));
        m.position.set(p[0], p[1], p[2]); m.lookAt(0, 0, 0); es.add(m);
      });
      const rt = pm.fromScene(es, 0.04);
      env = rt.texture; disposables.push(rt); pm.dispose();
    } catch (e) { env = null; }

    const PORTAL_Y = -2.12;
    const clip = new T.Plane(new T.Vector3(0, 1, 0), -PORTAL_Y);
    const M = (color, o) => track(new T.MeshPhysicalMaterial({ color, roughness: 0.34, metalness: 0.04, clearcoat: 0.8, clearcoatRoughness: 0.18, envMap: env, envMapIntensity: 0.4, clippingPlanes: [clip], ...(o || {}) }));
    const B = (color, o) => track(new T.MeshBasicMaterial({ color, clippingPlanes: [clip], ...(o || {}) }));
    const shell = M(0xEEF3FF); const shell2 = M(0xD3DEF7, { roughness: 0.45 });
    const navy = M(0x0B1F3A, { roughness: 0.14, clearcoat: 1, metalness: 0.35, envMapIntensity: 1.1 });
    const blueM = M(0x2563EB, { emissive: 0x1D4ED8, emissiveIntensity: 0.55 });
    const eyeM = B(0x6EE7D0); const greenM = B(0x34D399); const coreM = B(0x7DD3FC);

    const mesh = (g, m, x, y, z) => { track(g); const o = new T.Mesh(g, m); o.position.set(x || 0, y || 0, z || 0); return o; };
    const ell = (sx, sy, sz, m, x, y, z) => { const o = mesh(new T.SphereGeometry(1, 48, 32), m, x, y, z); o.scale.set(sx, sy, sz); return o; };

    /* agent */
    const bot = new T.Group(); scene.add(bot);
    const inner = new T.Group(); bot.add(inner);
    inner.add(ell(1.05, 1.2, 0.95, shell, 0, 0, 0));
    const neck = mesh(new T.TorusGeometry(0.56, 0.09, 16, 48), navy, 0, 1.2, 0); neck.rotation.x = Math.PI / 2; inner.add(neck);
    inner.add(mesh(new T.CylinderGeometry(0.62, 0.36, 0.32, 40), navy, 0, -1.34, 0));
    const chestRing = mesh(new T.TorusGeometry(0.34, 0.055, 16, 48), navy, 0, 0.12, 0.93); inner.add(chestRing);
    const core = mesh(new T.CircleGeometry(0.27, 40), coreM, 0, 0.12, 0.945); inner.add(core);
    const thrust = mesh(new T.ConeGeometry(0.5, 1.1, 32, 1, true), track(new T.MeshBasicMaterial({ color: 0x60A5FA, transparent: true, opacity: 0.35, blending: T.AdditiveBlending, depthWrite: false, side: T.DoubleSide, clippingPlanes: [clip] })), 0, -2.05, 0);
    thrust.rotation.x = Math.PI; inner.add(thrust);

    const head = new T.Group(); head.position.y = 2.15; inner.add(head);
    head.add(ell(1.35, 1.05, 1.15, shell, 0, 0, 0));
    head.add(ell(1.0, 0.66, 0.42, navy, 0, 0.05, 0.88));
    const eyeL = ell(0.15, 0.23, 0.06, eyeM, -0.38, 0.08, 1.27); const eyeR = ell(0.15, 0.23, 0.06, eyeM, 0.38, 0.08, 1.27);
    head.add(eyeL); head.add(eyeR);
    [-1, 1].forEach((sd) => {
      const pod = mesh(new T.CylinderGeometry(0.3, 0.3, 0.3, 32), navy, sd * 1.38, 0, 0); pod.rotation.z = Math.PI / 2; head.add(pod);
      const cap = mesh(new T.CylinderGeometry(0.19, 0.19, 0.34, 32), blueM, sd * 1.38, 0, 0); cap.rotation.z = Math.PI / 2; head.add(cap);
    });
    head.add(mesh(new T.CylinderGeometry(0.04, 0.06, 0.55, 16), navy, 0, 1.28, 0));
    const tip = mesh(new T.SphereGeometry(0.14, 24, 16), greenM, 0, 1.62, 0); head.add(tip);

    const arm = (side) => {
      const g = new T.Group(); g.position.set(side * 1.28, 0.55, 0.05);
      g.add(mesh(new T.SphereGeometry(0.3, 32, 24), navy, 0, 0, 0));
      g.add(mesh(new T.CylinderGeometry(0.17, 0.15, 0.8, 24), shell2, 0, -0.5, 0));
      g.add(mesh(new T.SphereGeometry(0.27, 32, 24), shell, 0, -1.0, 0));
      inner.add(g); return g;
    };
    const armL = arm(-1); const armR = arm(1);

    /* portal */
    const gradTex = (w, h, draw) => { const c = document.createElement("canvas"); c.width = w; c.height = h; draw(c.getContext("2d"), w, h); return track(new T.CanvasTexture(c)); };
    const portal = new T.Group(); portal.position.y = PORTAL_Y; scene.add(portal);
    const discTex = gradTex(256, 256, (g, w, h) => {
      const r = g.createRadialGradient(w / 2, h / 2, 0, w / 2, h / 2, w / 2);
      r.addColorStop(0, "rgba(11,31,58,0.95)"); r.addColorStop(0.7, "rgba(23,48,110,0.85)"); r.addColorStop(1, "rgba(37,99,235,0.55)");
      g.fillStyle = r; g.fillRect(0, 0, w, h);
    });
    const disc = mesh(new T.CircleGeometry(2.6, 64), track(new T.MeshBasicMaterial({ map: discTex, transparent: true, depthWrite: false })), 0, 0.001, 0); disc.rotation.x = -Math.PI / 2; portal.add(disc);
    const rim = mesh(new T.TorusGeometry(2.6, 0.065, 12, 96), track(new T.MeshBasicMaterial({ color: 0x93C5FD })), 0, 0.01, 0); rim.rotation.x = Math.PI / 2; portal.add(rim);
    const rim2 = mesh(new T.TorusGeometry(3.0, 0.025, 8, 96), track(new T.MeshBasicMaterial({ color: 0x34D399, transparent: true, opacity: 0.85 })), 0, 0.01, 0); rim2.rotation.x = Math.PI / 2; portal.add(rim2);
    const dashes = new T.Group(); portal.add(dashes);
    for (let di = 0; di < 44; di++) {
      const a = (di / 44) * Math.PI * 2;
      const dm = mesh(new T.BoxGeometry(0.26, 0.02, 0.06), track(new T.MeshBasicMaterial({ color: di % 5 === 0 ? 0x34D399 : 0x60A5FA })), Math.cos(a) * 3.3, 0.01, Math.sin(a) * 3.3);
      dm.rotation.y = -a; dashes.add(dm);
    }
    const beamTex = gradTex(8, 128, (g, w, h) => { const l = g.createLinearGradient(0, 0, 0, h); l.addColorStop(0, "rgba(255,255,255,0)"); l.addColorStop(1, "rgba(255,255,255,0.95)"); g.fillStyle = l; g.fillRect(0, 0, w, h); });
    const beam = mesh(new T.CylinderGeometry(2.3, 2.55, 5.4, 48, 1, true), track(new T.MeshBasicMaterial({ map: beamTex, color: 0x60A5FA, transparent: true, opacity: 0, blending: T.AdditiveBlending, depthWrite: false, side: T.DoubleSide })), 0, 2.7, 0);
    portal.add(beam);
    const under = new T.PointLight(0x3B82F6, 0, 9, 2); under.position.set(0, PORTAL_Y + 0.4, 1.2); scene.add(under);

    /* UI cards */
    const rr = (w, h, r) => {
      const sh = new T.Shape(); const x = -w / 2; const y = -h / 2;
      sh.moveTo(x + r, y); sh.lineTo(x + w - r, y); sh.quadraticCurveTo(x + w, y, x + w, y + r); sh.lineTo(x + w, y + h - r); sh.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
      sh.lineTo(x + r, y + h); sh.quadraticCurveTo(x, y + h, x, y + h - r); sh.lineTo(x, y + r); sh.quadraticCurveTo(x, y, x + r, y); return new T.ShapeGeometry(sh, 10);
    };
    const flat = (c) => track(new T.MeshBasicMaterial({ color: c }));
    const card = (w, h) => {
      const g = new T.Group();
      g.add(mesh(rr(w + 0.1, h + 0.1, 0.3), flat(0xC7D2FE), 0, 0, -0.01));
      g.add(mesh(rr(w, h, 0.26), flat(0xFFFFFF), 0, 0, 0));
      return g;
    };
    const chat = card(2.05, 1.2); chat.position.set(-2.55, 2.35, 0.9); chat.rotation.y = 0.28; scene.add(chat);
    chat.add(mesh(rr(1.35, 0.14, 0.07), flat(0xDBE4F5), -0.22, 0.32, 0.02));
    chat.add(mesh(rr(0.95, 0.14, 0.07), flat(0xDBE4F5), -0.42, 0.08, 0.02));
    const dots = [];
    for (let k = 0; k < 3; k++) { const d = mesh(new T.CircleGeometry(0.075, 20), flat([0x2563EB, 0x4F46E5, 0x10B981][k]), -0.3 + k * 0.24, -0.3, 0.03); chat.add(d); dots.push(d); }
    const tail = new T.Shape(); tail.moveTo(0, 0); tail.lineTo(0.3, 0.05); tail.lineTo(0.2, 0.3); tail.lineTo(0, 0);
    chat.add(mesh(new T.ShapeGeometry(tail), flat(0xFFFFFF), 0.95, -0.5, 0));

    const chart = card(1.95, 1.55); chart.position.set(2.65, 0.3, 0.7); chart.rotation.y = -0.28; scene.add(chart);
    chart.add(mesh(rr(0.9, 0.13, 0.065), flat(0xDBE4F5), -0.4, 0.58, 0.02));
    const bars = []; const bcol = [0x2563EB, 0x4F46E5, 0x7C3AED, 0x10B981]; const bh = [0.45, 0.8, 0.62, 1.0];
    for (let q = 0; q < 4; q++) {
      const bar = mesh(new T.BoxGeometry(0.28, 1, 0.05), flat(bcol[q]), -0.66 + q * 0.44, -0.62, 0.04); bar.userData.h = bh[q] * 0.85; chart.add(bar); bars.push(bar);
    }

    /* lights */
    scene.add(new T.HemisphereLight(0xffffff, 0xaebcff, 0.5));
    const key = new T.DirectionalLight(0xffffff, 0.8); key.position.set(-6, 10, 9); scene.add(key);
    const fill = new T.DirectionalLight(0x9db4ff, 0.55); fill.position.set(8, 2, -4); scene.add(fill);

    /* animation */
    const LOOP = 12.5; const STATIC_T = 4.4; const mouse = { x: 0, y: 0, tx: 0, ty: 0 };
    const update = (time) => {
      const t = time % LOOP;
      mouse.x += (mouse.tx - mouse.x) * 0.05; mouse.y += (mouse.ty - mouse.y) * 0.05;
      const open = inOut(range(t, 0, 0.9)) * (1 - inOut(range(t, 11.0, 12.2)));
      portal.scale.setScalar(Math.max(open, 0.0001)); portal.visible = open > 0.001;
      dashes.rotation.y = time * 0.5; rim2.rotation.z = time * 0.3;

      const rise = outBack(range(t, 0.7, 2.5)); const sink = inOut(range(t, 9.6, 11.0));
      const p = rise * (1 - sink); const pc = clamp(p, 0, 1);
      bot.visible = pc > 0.002;
      bot.position.y = lerp(-3.9, 0, p) + Math.sin(time * 1.6) * 0.13 * pc;
      bot.scale.setScalar(lerp(0.6, 1, pc));
      bot.rotation.y = (1 - pc) * (t < 6 ? -1.7 : 1.7) + mouse.x * 0.45 + Math.sin(time * 0.5) * 0.08;
      inner.rotation.z = Math.sin(time * 1.1) * 0.03;
      head.rotation.y = mouse.x * 0.35 + Math.sin(time * 0.8) * 0.1; head.rotation.x = mouse.y * 0.25 - 0.02;

      const b = time % 3.4; const eyeY = b < 0.13 ? 1 - Math.sin((b / 0.13) * Math.PI) * 0.92 : 1;
      eyeL.scale.y = 0.23 * eyeY; eyeR.scale.y = 0.23 * eyeY;
      tip.scale.setScalar(1 + 0.28 * Math.sin(time * 4));
      core.scale.setScalar(1 + 0.12 * Math.sin(time * 3)); chestRing.scale.setScalar(1 + 0.04 * Math.sin(time * 3));
      thrust.scale.set(1, 0.85 + 0.2 * Math.sin(time * 7), 1);

      const w = inOut(range(t, 3.2, 3.9)) * (1 - inOut(range(t, 6.6, 7.3)));
      armR.rotation.z = lerp(0.18, 2.4, w) + w * Math.sin(time * 9) * 0.2;
      armL.rotation.z = -0.18 + Math.sin(time * 1.3) * 0.05;

      const a1 = pulse(t, 0.4, 1.0, 2.1, 3.4) * 0.2 + pulse(t, 9.2, 9.8, 10.6, 11.6) * 0.2;
      beam.material.opacity = a1; under.intensity = a1 * 10;

      const sA = Math.max(outBack(range(t, 2.4, 3.2)) * (1 - inOut(range(t, 8.8, 9.5))), 0.0001);
      const sB = Math.max(outBack(range(t, 2.8, 3.6)) * (1 - inOut(range(t, 9.0, 9.7))), 0.0001);
      chat.scale.setScalar(sA); chat.visible = sA > 0.001; chat.position.y = 2.35 + Math.sin(time * 1.2 + 1) * 0.08;
      chart.scale.setScalar(sB); chart.visible = sB > 0.001; chart.position.y = 0.3 + Math.sin(time * 1.1) * 0.08;
      dots.forEach((d, i) => { const sc = 1 + 0.45 * Math.max(0, Math.sin(time * 5 - i * 0.9)); d.scale.setScalar(sc); d.position.y = -0.3 + 0.05 * Math.max(0, Math.sin(time * 5 - i * 0.9)); });
      const gr = inOut(range(t, 3.3, 4.6));
      bars.forEach((br, i) => { const hh = Math.max(0.001, br.userData.h * clamp(gr * 1.4 - i * 0.12, 0, 1)); br.scale.y = hh; br.position.y = -0.62 + hh / 2; });
    };

    let running = false; let onScreen = true; let raf = 0; let t0 = performance.now(); let isReady = false;
    const draw = () => {
      const time = running ? (performance.now() - t0) / 1000 : STATIC_T;
      update(time);
      renderer.render(scene, camera);
      if (!isReady) { isReady = true; setReady(true); }
    };
    const frame = () => { raf = requestAnimationFrame(frame); draw(); };
    const resize = () => {
      const w = stage.clientWidth; const h = stage.clientHeight;
      if (!w || !h) return;
      renderer.setSize(w, h, false);
      camera.aspect = w / h; camera.updateProjectionMatrix();
      const dist = 14.4 * Math.max(1, 0.95 / camera.aspect);
      camera.position.set(0, 1.0, dist); camera.lookAt(0, 0.55, 0);
      if (!running) draw();
    };
    const sync = () => {
      const shouldRun = onScreen && !motionQuery.matches && !document.hidden;
      if (shouldRun && !running) { running = true; t0 = performance.now(); raf = requestAnimationFrame(frame); }
      else if (!shouldRun && running) { running = false; cancelAnimationFrame(raf); draw(); }
    };
    const ro = new ResizeObserver(resize); ro.observe(stage);
    const io = new IntersectionObserver((es) => { onScreen = es[0].isIntersecting; sync(); }, { threshold: 0 }); io.observe(stage);
    const onMove = (e) => { if (motionQuery.matches) return; mouse.tx = e.clientX / window.innerWidth - 0.5; mouse.ty = e.clientY / window.innerHeight - 0.5; };
    if (!small) window.addEventListener("pointermove", onMove, { passive: true });
    document.addEventListener("visibilitychange", sync);
    motionQuery.addEventListener("change", sync);
    const onLost = (e) => { e.preventDefault(); running = false; cancelAnimationFrame(raf); setFailed(true); };
    canvas.addEventListener("webglcontextlost", onLost);
    resize(); draw(); sync();

    return () => {
      running = false; cancelAnimationFrame(raf);
      ro.disconnect(); io.disconnect();
      window.removeEventListener("pointermove", onMove);
      document.removeEventListener("visibilitychange", sync);
      motionQuery.removeEventListener("change", sync);
      canvas.removeEventListener("webglcontextlost", onLost);
      disposables.forEach((d) => d.dispose && d.dispose());
      renderer.dispose();
    };
  }, []);

  return (
    <div className={`${s.stage} ${ready ? s.stageReady : ""}`} ref={stageRef} role="img" aria-label="Animated 3D AI agent robot rising out of a glowing portal and waving">
      {failed ? <div className={s.stageFallback}><Fallback /></div> : <canvas ref={canvasRef} />}
    </div>
  );
};

export default HeroRobot;
