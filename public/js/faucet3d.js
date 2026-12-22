// 3D slavina sa kapljicom – početna stranica (Three.js)
import * as THREE from 'three';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';

const box = document.getElementById('faucet3d');
if (box) init();

function init() {
  const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
  renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.15;
  box.prepend(renderer.domElement);

  const scene = new THREE.Scene();
  const pmrem = new THREE.PMREMGenerator(renderer);
  scene.environment = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
  const camera = new THREE.PerspectiveCamera(32, 1, 0.1, 50);
  camera.position.set(0, 0.1, 10.4);

  const key = new THREE.DirectionalLight(0xffffff, 2.2); key.position.set(3, 5, 6); scene.add(key);
  const rim = new THREE.DirectionalLight(0x6bb6ff, 2.5); rim.position.set(-5, 1, -3); scene.add(rim);

  const chrome = new THREE.MeshStandardMaterial({ color: 0xf4f8fc, metalness: 0.92, roughness: 0.16, envMapIntensity: 2.4 });
  const white = new THREE.MeshStandardMaterial({ color: 0xffffff, metalness: 0.15, roughness: 0.35 });
  const blue = new THREE.MeshStandardMaterial({ color: 0x2f8ae6, metalness: 0.3, roughness: 0.3 });
  const water = new THREE.MeshPhysicalMaterial({ color: 0x7cc4ff, roughness: 0.05, metalness: 0, transmission: 0.6, thickness: 0.6, transparent: true, opacity: 0.95, emissive: 0x1769c9, emissiveIntensity: 0.25 });

  const root = new THREE.Group(); scene.add(root);
  const cyl = (r, h, mat, seg = 40) => new THREE.Mesh(new THREE.CylinderGeometry(r, r, h, seg), mat);

  // --- Prsten od cijevi (kao u logotipu) ---
  const ring = new THREE.Group(); root.add(ring);
  const R = 2.35, gap = 0.1, n = 4;
  for (let i = 0; i < n; i++) {
    const arc = (Math.PI * 2) / n - gap;
    const seg = new THREE.Mesh(new THREE.TorusGeometry(R, 0.15, 24, 80, arc), white);
    seg.rotation.z = i * (Math.PI * 2) / n + gap / 2 + 0.6;
    ring.add(seg);
    for (const a of [seg.rotation.z, seg.rotation.z + arc]) {   // spojnice
      const c = cyl(0.2, 0.09, blue); c.position.set(Math.cos(a) * R, Math.sin(a) * R, 0); c.rotation.z = a; ring.add(c);
    }
  }

  // --- Slavina ---
  const tap = new THREE.Group(); root.add(tap);
  const path = new THREE.CurvePath();
  path.add(new THREE.LineCurve3(new THREE.Vector3(2.2, 0, 0), new THREE.Vector3(-0.75, 0, 0)));
  path.add(new THREE.QuadraticBezierCurve3(new THREE.Vector3(-0.75, 0, 0), new THREE.Vector3(-1.2, 0, 0), new THREE.Vector3(-1.2, -0.45, 0)));
  path.add(new THREE.LineCurve3(new THREE.Vector3(-1.2, -0.45, 0), new THREE.Vector3(-1.2, -0.8, 0)));
  tap.add(new THREE.Mesh(new THREE.TubeGeometry(path, 120, 0.24, 40, false), chrome));
  const nozzle = cyl(0.3, 0.16, chrome); nozzle.position.set(-1.2, -0.84, 0); tap.add(nozzle);
  const nut = cyl(0.33, 0.3, chrome, 6); nut.rotation.z = Math.PI / 2; nut.position.set(1.0, 0, 0); tap.add(nut);
  const flange = cyl(0.42, 0.12, chrome); flange.rotation.z = Math.PI / 2; flange.position.set(2.2, 0, 0); tap.add(flange);
  // ventil
  const base = cyl(0.32, 0.3, chrome); base.position.set(0.1, 0.3, 0); tap.add(base);
  const neck = cyl(0.19, 0.5, chrome); neck.position.set(0.1, 0.65, 0); tap.add(neck);
  const hex = cyl(0.26, 0.16, chrome, 6); hex.position.set(0.1, 0.5, 0); tap.add(hex);
  const handle = new THREE.Group(); handle.position.set(0.1, 1.0, 0); tap.add(handle);
  const hub = new THREE.Mesh(new THREE.SphereGeometry(0.2, 32, 24), blue); handle.add(hub);
  for (let i = 0; i < 2; i++) {
    const bar = cyl(0.075, 1.3, chrome); bar.rotation.z = Math.PI / 2; bar.rotation.y = i * Math.PI / 2; handle.add(bar);
    for (const s of [-1, 1]) {
      const knob = new THREE.Mesh(new THREE.SphereGeometry(0.13, 24, 16), chrome);
      knob.position.set(i ? 0 : s * 0.65, 0, i ? s * 0.65 : 0); handle.add(knob);
    }
  }

  // --- Kapljica ---
  const pts = [];
  for (let i = 0; i <= 24; i++) { const t = i / 24, a = t * Math.PI; pts.push(new THREE.Vector2(Math.sin(a) * 0.17 * (1 - 0.55 * t * t), -Math.cos(a) * 0.2 + (t > 0.5 ? (t - 0.5) * 0.36 : 0))); }
  pts[pts.length - 1].x = 0;
  const drop = new THREE.Mesh(new THREE.LatheGeometry(pts, 32), water);
  const dropHome = new THREE.Vector3(-1.2, -1.12, 0); root.add(drop);
  const ripple = new THREE.Mesh(new THREE.RingGeometry(0.9, 1, 64), new THREE.MeshBasicMaterial({ color: 0x9fd0ff, transparent: true, opacity: 0, side: THREE.DoubleSide }));
  ripple.rotation.x = -Math.PI / 2.3; ripple.position.set(-1.2, -2.25, 0); root.add(ripple);

  root.position.y = 0.25;

  function resize() {
    const w = box.clientWidth, h = box.clientHeight;
    renderer.setSize(w, h, false); camera.aspect = w / h;
    camera.position.z = w / h < 1 ? 12.5 : 10.4; camera.updateProjectionMatrix();
  }
  new ResizeObserver(resize).observe(box); resize();

  const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const clock = new THREE.Clock();
  function frame() {
    const t = clock.getElapsedTime();
    // automatska rotacija udesno: puni krug za ~16 s, uz blagi nagib
    root.rotation.set(0.12 + Math.sin(t * 0.4) * 0.05, -0.45 + t * (Math.PI * 2 / 16), 0);
    ring.rotation.z = t * 0.12;
    handle.rotation.y = Math.sin(t * 0.8) * 0.9;
    root.position.y = 0.25 + Math.sin(t * 1.1) * 0.06;

    // ciklus kapljice: raste -> pada -> talas
    const c = (t % 2.6) / 2.6;
    if (c < 0.45) { const g = c / 0.45; drop.scale.setScalar(0.25 + g * 0.75); drop.position.copy(dropHome); drop.material.opacity = 0.95; }
    else if (c < 0.75) { const f = (c - 0.45) / 0.3; drop.scale.set(1 - f * 0.15, 1 + f * 0.35, 1 - f * 0.15); drop.position.set(dropHome.x, dropHome.y - f * f * 1.25, 0); drop.material.opacity = 0.95 * (1 - f * f * f); }
    else { drop.scale.setScalar(0.001); }
    const rp = c > 0.72 ? (c - 0.72) / 0.28 : 0;
    ripple.scale.setScalar(0.15 + rp * 0.75); ripple.material.opacity = rp ? (1 - rp) * 0.6 : 0;

    renderer.render(scene, camera);
    if (!still) requestAnimationFrame(frame);
  }
  frame();
}
