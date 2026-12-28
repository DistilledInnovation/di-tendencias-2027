/* Escenas 3D · Tendencias 2027 · Distilled Innovation */
import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import { FORCES, TRENDS, REGIONS } from './content.js';

const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
const hasGL = (() => { try { const c = document.createElement('canvas'); return !!(c.getContext('webgl2') || c.getContext('webgl')); } catch { return false; } })();
const lang = () => window.__lang || 'es';
const T = (o) => o[lang()];
const FC = Object.fromEntries(FORCES.map(f => [f.id, f.color]));

/* Fábrica de escenas: tamaño responsivo y render solo cuando la escena es visible */
function stage(canvas, { fov = 45, z = 10, alpha = true, fit = false } = {}) {
  if (!canvas) return null;
  const host = canvas.parentElement;
  if (!hasGL) { const d = document.createElement('div'); d.className = 'nogl'; d.textContent = lang() === 'en' ? '3D view not available in this browser.' : 'La vista 3D no está disponible en este navegador.'; host.appendChild(d); return null; }
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha });
  renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(fov, 1, 0.1, 200);
  camera.position.z = z;
  const S = { renderer, scene, camera, canvas, host, visible: false, tick: null };
  const resize = () => { const w = host.clientWidth, h = host.clientHeight; if (!w || !h) return; renderer.setSize(w, h, false); camera.aspect = w / h; if (fit) camera.fov = w < h ? 2 * Math.atan(Math.tan(fov * Math.PI / 360) / (w / h)) * 180 / Math.PI : fov; camera.updateProjectionMatrix(); };
  new ResizeObserver(resize).observe(host); resize();
  new IntersectionObserver(([e]) => { S.visible = e.isIntersecting; }, { threshold: 0.01 }).observe(host);
  const clock = new THREE.Clock();
  renderer.setAnimationLoop(() => { if (!S.visible) return; const t = clock.getElapsedTime(); S.tick?.(t); renderer.render(scene, camera); });
  return S;
}
const glow = (color, size = 64) => {
  const c = document.createElement('canvas'); c.width = c.height = size; const g = c.getContext('2d');
  const r = g.createRadialGradient(size / 2, size / 2, 0, size / 2, size / 2, size / 2);
  r.addColorStop(0, color); r.addColorStop(0.35, color + '88'); r.addColorStop(1, color + '00');
  g.fillStyle = r; g.fillRect(0, 0, size, size); return new THREE.CanvasTexture(c);
};

/* ---------- 1 · Hero: las cuatro fuerzas orbitando a la empresa ---------- */
(function hero() {
  const S = stage(document.getElementById('scene-hero'), { z: 14 }); if (!S) return;
  const { scene, camera } = S;
  const root = new THREE.Group(); root.position.x = innerWidth > 900 ? 4.2 : 0; root.rotation.x = 0.45; scene.add(root);
  scene.add(new THREE.AmbientLight(0xffffff, 0.7)); const dl = new THREE.DirectionalLight(0xffffff, 1.2); dl.position.set(5, 6, 8); scene.add(dl);
  const core = new THREE.Mesh(new THREE.IcosahedronGeometry(0.9, 2), new THREE.MeshStandardMaterial({ color: 0x00ffcc, emissive: 0x00ffcc, emissiveIntensity: 0.35, flatShading: true }));
  root.add(core);
  const halo = new THREE.Sprite(new THREE.SpriteMaterial({ map: glow('#00FFCC'), transparent: true, depthWrite: false })); halo.scale.setScalar(4); root.add(halo);
  const orbits = FORCES.map((f, i) => {
    const r = 2.2 + i * 1.15;
    const ring = new THREE.Mesh(new THREE.TorusGeometry(r, 0.012, 8, 160), new THREE.MeshBasicMaterial({ color: f.color, transparent: true, opacity: 0.45 }));
    ring.rotation.x = Math.PI / 2; root.add(ring);
    const planet = new THREE.Mesh(new THREE.SphereGeometry(0.28 + (3 - i) * 0.03, 24, 24), new THREE.MeshStandardMaterial({ color: f.color, emissive: f.color, emissiveIntensity: 0.25 }));
    const sp = new THREE.Sprite(new THREE.SpriteMaterial({ map: glow(f.color), transparent: true, depthWrite: false })); sp.scale.setScalar(1.4); planet.add(sp);
    root.add(planet);
    return { planet, r, speed: 0.35 / (i + 1) + 0.08, phase: i * 1.7 };
  });
  const pts = new Float32Array(900 * 3); for (let i = 0; i < pts.length; i++) pts[i] = (Math.random() - 0.5) * 40;
  const dust = new THREE.Points(new THREE.BufferGeometry().setAttribute('position', new THREE.BufferAttribute(pts, 3)), new THREE.PointsMaterial({ color: 0xbcf8ff, size: 0.04, transparent: true, opacity: 0.6 }));
  scene.add(dust);
  let mx = 0, my = 0; addEventListener('pointermove', e => { mx = e.clientX / innerWidth - 0.5; my = e.clientY / innerHeight - 0.5; });
  addEventListener('resize', () => { root.position.x = innerWidth > 900 ? 4.2 : 0; });
  S.tick = (t) => {
    const k = reduce ? 0 : 1;
    orbits.forEach(o => { const a = o.phase + t * o.speed * k; o.planet.position.set(Math.cos(a) * o.r, Math.sin(a * 0.7) * 0.25, Math.sin(a) * o.r); });
    core.rotation.y = t * 0.3 * k; core.rotation.x = t * 0.17 * k;
    dust.rotation.y = t * 0.01 * k;
    camera.position.x += (mx * 1.5 - camera.position.x) * 0.04; camera.position.y += (-my * 1.2 - camera.position.y) * 0.04; camera.lookAt(0, 0, 0);
  };
})();

/* ---------- 2 · Constelación: impacto × urgencia × madurez ---------- */
(function constellation() {
  const S = stage(document.getElementById('scene-const'), { z: 13, fov: 50, fit: true }); if (!S) return;
  const { scene, camera, renderer, canvas } = S;
  const controls = new OrbitControls(camera, canvas); controls.enableDamping = true; controls.autoRotate = !reduce; controls.autoRotateSpeed = 0.6; controls.minDistance = 6; controls.maxDistance = 24; if (matchMedia('(pointer:coarse)').matches) { controls.enabled = false; canvas.style.touchAction = 'pan-y'; } 
  camera.position.set(7, 4, 10);
  scene.add(new THREE.AmbientLight(0xffffff, 0.8)); const dl = new THREE.DirectionalLight(0xffffff, 1); dl.position.set(4, 8, 6); scene.add(dl);
  const map = (v) => (v - 3.5) * 3.2; // escala 1–5 centrada
  const box = new THREE.LineSegments(new THREE.EdgesGeometry(new THREE.BoxGeometry(9.6, 9.6, 9.6)), new THREE.LineBasicMaterial({ color: 0x469de6, transparent: true, opacity: 0.18 })); scene.add(box);
  const grid = new THREE.GridHelper(9.6, 6, 0x469de6, 0x1d6cb0); grid.position.y = -4.8; grid.material.transparent = true; grid.material.opacity = 0.25; scene.add(grid);
  const axisLabel = (txt, pos, color = '#BCF8FF') => {
    const c = document.createElement('canvas'); c.width = 512; c.height = 96; const g = c.getContext('2d');
    g.font = '700 40px Montserrat, sans-serif'; g.fillStyle = color; g.textAlign = 'center'; g.fillText(txt, 256, 62);
    const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: new THREE.CanvasTexture(c), transparent: true, depthWrite: false })); s.scale.set(3.2, 0.6, 1); s.position.copy(pos); scene.add(s); return s;
  };
  let labels = [];
  const drawAxes = () => {
    labels.forEach(l => scene.remove(l));
    const en = lang() === 'en';
    labels = [axisLabel(en ? 'IMPACT →' : 'IMPACTO →', new THREE.Vector3(0, -5.4, 5.4)), axisLabel(en ? 'URGENCY ↑' : 'URGENCIA ↑', new THREE.Vector3(-5.6, 0, 5.4), '#FECB28'), axisLabel(en ? 'MATURITY →' : 'MADUREZ →', new THREE.Vector3(5.6, -5.4, 0), '#00FFCC')];
  };
  drawAxes();
  const meshes = TRENDS.map(t => {
    const col = new THREE.Color(FC[t.force]);
    const m = new THREE.Mesh(new THREE.SphereGeometry(0.22 + t.sc.imp * 0.06, 32, 32), new THREE.MeshStandardMaterial({ color: col, emissive: col, emissiveIntensity: 0.35, roughness: 0.35 }));
    m.position.set(map(t.sc.imp), map(t.sc.urg), map(t.sc.mad)); m.userData = t;
    const sp = new THREE.Sprite(new THREE.SpriteMaterial({ map: glow('#' + col.getHexString()), transparent: true, depthWrite: false, opacity: 0.7 })); sp.scale.setScalar(1.5); m.add(sp);
    const stem = new THREE.Line(new THREE.BufferGeometry().setFromPoints([new THREE.Vector3(0, 0, 0), new THREE.Vector3(0, -4.8 - m.position.y, 0)]), new THREE.LineBasicMaterial({ color: col, transparent: true, opacity: 0.25 }));
    m.add(stem); scene.add(m); return m;
  });
  const tip = document.getElementById('const-tip');
  const ray = new THREE.Raycaster(), ptr = new THREE.Vector2();
  let hover = null, forced = null;
  const setHover = (m) => {
    hover = m; meshes.forEach(x => x.scale.setScalar(x === m ? 1.6 : 1)); canvas.style.cursor = m ? 'pointer' : 'grab';
    document.querySelectorAll('#const-legend button').forEach(b => b.classList.toggle('on', m && b.dataset.hover === m.userData.id));
    if (!m) { tip.style.opacity = 0; return; }
    const t = m.userData, en = lang() === 'en';
    tip.innerHTML = `${t.code} · ${T(t.title)}<small>${en ? 'Impact' : 'Impacto'} ${t.sc.imp} · ${en ? 'Urgency' : 'Urgencia'} ${t.sc.urg} · ${en ? 'Maturity' : 'Madurez'} ${t.sc.mad}</small><small>${en ? 'Click to see the analysis' : 'Clic para ver el análisis'}</small>`;
    tip.style.opacity = 1;
  };
  const place = () => {
    if (!hover) return; const v = hover.position.clone().project(camera);
    tip.style.left = Math.min((v.x * 0.5 + 0.5) * canvas.clientWidth + 14, canvas.clientWidth - 250) + 'px'; tip.style.top = ((-v.y * 0.5 + 0.5) * canvas.clientHeight - 20) + 'px';
  };
  canvas.addEventListener('pointermove', e => {
    const r = canvas.getBoundingClientRect(); ptr.set(((e.clientX - r.left) / r.width) * 2 - 1, -((e.clientY - r.top) / r.height) * 2 + 1);
    ray.setFromCamera(ptr, camera); const hit = ray.intersectObjects(meshes, false)[0];
    forced = null; setHover(hit ? hit.object : null); controls.autoRotate = !hit && !reduce;
  });
  canvas.addEventListener('pointerleave', () => { if (!forced) setHover(null); controls.autoRotate = !reduce; });
  canvas.addEventListener('click', () => { if (hover) window.dispatchEvent(new CustomEvent('di:goto', { detail: hover.userData.id })); });
  window.addEventListener('di:hover', e => { const id = e.detail; if (!id) { if (forced) { forced = null; setHover(null); } return; } const m = meshes.find(x => x.userData.id === id); if (m) { forced = m; setHover(m); } });
  window.addEventListener('di:lang', () => { drawAxes(); if (hover) setHover(hover); });
  S.tick = (t) => { controls.update(); meshes.forEach((m, i) => m.children[0].material.opacity = 0.55 + Math.sin(t * 2 + i) * 0.2); place(); };
})();

/* ---------- 3 · Globo de intensidad por región ---------- */
(async function globe() {
  const S = stage(document.getElementById('scene-globe'), { z: 3.4, fov: 45 }); if (!S) return;
  const { scene, camera, canvas } = S;
  const controls = new OrbitControls(camera, canvas); controls.enableDamping = true; controls.enablePan = false; controls.minDistance = 2.2; controls.maxDistance = 6; controls.autoRotateSpeed = 0.5;
  scene.add(new THREE.AmbientLight(0xffffff, 0.9)); const dl = new THREE.DirectionalLight(0xffffff, 0.8); dl.position.set(-3, 2, 4); scene.add(dl);
  const R = 1;
  const earth = new THREE.Group(); scene.add(earth);
  earth.add(new THREE.Mesh(new THREE.SphereGeometry(R * 0.995, 64, 64), new THREE.MeshPhongMaterial({ color: 0x0f3b49, emissive: 0x08232c, shininess: 12, transparent: true, opacity: 0.96 })));
  const atm = new THREE.Sprite(new THREE.SpriteMaterial({ map: glow('#469DE6', 128), transparent: true, depthWrite: false, opacity: 0.5 })); atm.scale.setScalar(3.1); scene.add(atm); atm.renderOrder = -1;
  const ll = (lat, lon, r = R) => { const p = (90 - lat) * Math.PI / 180, l = (lon + 180) * Math.PI / 180; return new THREE.Vector3(-r * Math.sin(p) * Math.cos(l), r * Math.cos(p), r * Math.sin(p) * Math.sin(l)); };

  // Puntos de tierra: se rasteriza el mapa de Natural Earth (world-atlas) y se muestrea
  try {
    const [{ geoEquirectangular, geoPath }, topo, world] = await Promise.all([
      import('https://cdn.jsdelivr.net/npm/d3-geo@3/+esm'),
      import('https://cdn.jsdelivr.net/npm/topojson-client@3/+esm'),
      fetch('https://cdn.jsdelivr.net/npm/world-atlas@2/land-110m.json').then(r => r.json())
    ]);
    const W = 720, H = 360, c = document.createElement('canvas'); c.width = W; c.height = H; const g = c.getContext('2d', { willReadFrequently: true });
    const proj = geoEquirectangular().scale(W / (2 * Math.PI)).translate([W / 2, H / 2]);
    g.fillStyle = '#fff'; g.beginPath(); geoPath(proj, g)(topo.feature(world, world.objects.land)); g.fill();
    const data = g.getImageData(0, 0, W, H).data, pos = [];
    for (let lat = -84; lat <= 84; lat += 1.6) {
      const step = 1.6 / Math.max(Math.cos(lat * Math.PI / 180), 0.2);
      for (let lon = -180; lon < 180; lon += step) {
        const x = Math.floor((lon + 180) / 360 * W), y = Math.floor((90 - lat) / 180 * H);
        if (data[(y * W + x) * 4 + 3] > 128) { const v = ll(lat, lon, R * 1.002); pos.push(v.x, v.y, v.z); }
      }
    }
    earth.add(new THREE.Points(new THREE.BufferGeometry().setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)), new THREE.PointsMaterial({ color: 0xbcf8ff, size: 0.012, transparent: true, opacity: 0.85 })));
  } catch (e) {
    earth.add(new THREE.LineSegments(new THREE.WireframeGeometry(new THREE.SphereGeometry(R * 1.001, 24, 16)), new THREE.LineBasicMaterial({ color: 0x469de6, transparent: true, opacity: 0.25 })));
  }

  // Columnas por región
  const cols = REGIONS.map(r => {
    const base = ll(r.lat, r.lon, R);
    const geo = new THREE.CylinderGeometry(0.022, 0.022, 1, 20); geo.translate(0, 0.5, 0);
    const mat = new THREE.MeshStandardMaterial({ color: 0x00ffcc, emissive: 0x00ffcc, emissiveIntensity: 0.5, transparent: true, opacity: 0.9 });
    const m = new THREE.Mesh(geo, mat); m.position.copy(base); m.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), base.clone().normalize());
    const disc = new THREE.Mesh(new THREE.CircleGeometry(0.07, 32), new THREE.MeshBasicMaterial({ color: 0xfecb28, transparent: true, opacity: 0.8, side: THREE.DoubleSide }));
    disc.position.copy(ll(r.lat, r.lon, R * 1.004)); disc.lookAt(base.clone().multiplyScalar(2));
    earth.add(m, disc);
    return { r, m, h: 0.01, target: 0.01 };
  });
  const labels = document.getElementById('globe-labels'), title = document.getElementById('globe-title');
  labels.innerHTML = REGIONS.map(r => `<div data-r="${r.id}"></div>`).join('');
  const color = (v) => new THREE.Color(['#BCF8FF', '#BCF8FF', '#469DE6', '#00FFCC', '#FECB28', '#FECB28'][v]);
  let cur = 't11';
  const select = (id) => {
    cur = id; const t = TRENDS.find(x => x.id === id); if (!t) return;
    cols.forEach(c => { const v = t.geo[c.r.id]; c.target = 0.03 + v * 0.055; c.m.material.color = color(v); c.m.material.emissive = color(v); c.v = v; });
    const en = lang() === 'en';
    title.innerHTML = `${t.code} · ${T(t.title)}<small>${en ? 'Intensity by region (1–5) · drag to rotate' : 'Intensidad por región (1–5) · arrastra para girar'}</small>`;
    const best = [...cols].sort((a, b) => b.v - a.v)[0].r; focus(best.lat, best.lon);
  };
  let focusTo = null;
  const focus = (lat, lon) => { focusTo = ll(lat, lon, 3.6); };
  window.addEventListener('di:geo', e => select(e.detail));
  window.addEventListener('di:lang', () => select(cur));
  canvas.addEventListener('pointerdown', () => { focusTo = null; });
  select(cur);
  const v3 = new THREE.Vector3();
  S.tick = () => {
    if (focusTo) { camera.position.lerp(focusTo, 0.04); if (camera.position.distanceTo(focusTo) < 0.02) focusTo = null; }
    controls.update();
    cols.forEach(c => {
      c.h += (c.target - c.h) * 0.08; c.m.scale.set(1, c.h, 1);
      const el = labels.querySelector(`[data-r="${c.r.id}"]`);
      v3.copy(c.m.position).normalize().multiplyScalar(R + c.h).applyMatrix4(earth.matrixWorld);
      const facing = v3.clone().normalize().dot(camera.position.clone().normalize()) > 0.15;
      v3.project(camera);
      el.style.left = (v3.x * 0.5 + 0.5) * canvas.clientWidth + 'px'; el.style.top = (-v3.y * 0.5 + 0.5) * canvas.clientHeight + 'px';
      el.style.opacity = facing ? 1 : 0; el.innerHTML = `${T(c.r.name)} <b>${c.v}</b>`;
    });
  };
})();
