/* Interactive 3D viewer for PCB (.glb from KiCad) and enclosure (.stl) models.
   One renderer per model file, created when it first scrolls into view and reused when
   the page re-renders (language switch), so WebGL contexts never pile up. */
import * as THREE from "../../vendor/three/three.module.min.js";
import { OrbitControls } from "../../vendor/three/OrbitControls.js";
import { GLTFLoader } from "../../vendor/three/GLTFLoader.js";
import { STLLoader } from "../../vendor/three/STLLoader.js";

const cache = new Map();          // src -> { canvas, renderer, visible }
const still = matchMedia("(prefers-reduced-motion: reduce)").matches;

function fit(camera, controls, obj) {
  const box = new THREE.Box3().setFromObject(obj);
  const size = box.getSize(new THREE.Vector3()), centre = box.getCenter(new THREE.Vector3());
  obj.position.sub(centre);
  const r = size.length() / 2;
  camera.near = r / 100; camera.far = r * 100;
  camera.position.set(r * .9, r * 1.1, r * 1.5);
  camera.updateProjectionMatrix();
  controls.target.set(0, 0, 0);
  controls.minDistance = r * .5; controls.maxDistance = r * 5;
  controls.update();
}

function create(src, host) {
  const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
  renderer.setPixelRatio(Math.min(devicePixelRatio || 1, 2));
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  const canvas = renderer.domElement;
  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(35, 1, .01, 100);
  scene.add(new THREE.HemisphereLight(0xdfefff, 0x1a2028, 2.2));
  const key = new THREE.DirectionalLight(0xffffff, 2.4); key.position.set(3, 5, 4); scene.add(key);
  const rim = new THREE.DirectionalLight(0x66ccff, 1.2); rim.position.set(-4, 2, -3); scene.add(rim);

  const controls = new OrbitControls(camera, canvas);
  controls.enableDamping = true; controls.enablePan = false;
  controls.autoRotate = !still; controls.autoRotateSpeed = 1.2;
  controls.addEventListener("start", () => { controls.autoRotate = false; });

  const v = { canvas, renderer, visible: true, loaded: false };
  cache.set(src, v);

  const done = (obj) => { scene.add(obj); fit(camera, controls, obj); v.loaded = true; v.host.querySelector(".load")?.remove(); };
  const fail = () => { const l = v.host.querySelector(".load"); if (l) l.textContent = t("viewer.fail"); v.failed = true; };
  if (/\.stl$/i.test(src)) {
    new STLLoader().load(src, (geo) => {
      geo.computeVertexNormals();
      const m = new THREE.Mesh(geo, new THREE.MeshStandardMaterial({ color: 0x3a4652, metalness: .1, roughness: .55 }));
      m.rotation.x = -Math.PI / 2;
      const edges = new THREE.LineSegments(new THREE.EdgesGeometry(geo, 30), new THREE.LineBasicMaterial({ color: 0x00aaff, transparent: true, opacity: .35 }));
      m.add(edges);
      const g = new THREE.Group(); g.add(m); done(g);
    }, undefined, fail);
  } else {
    new GLTFLoader().load(src, (gltf) => done(gltf.scene), undefined, fail);
  }

  const resize = () => {
    const w = v.host.clientWidth, h = v.host.clientHeight;
    if (!w || !h) return;
    renderer.setSize(w, h, false); camera.aspect = w / h; camera.updateProjectionMatrix();
  };
  v.resize = resize;
  new ResizeObserver(resize).observe(canvas);
  const loop = () => {
    if (v.visible && !document.hidden) { controls.update(); renderer.render(scene, camera); }
    requestAnimationFrame(loop);
  };
  attach(v, host);
  requestAnimationFrame(loop);
}

const seen = new IntersectionObserver((es) => es.forEach((e) => {
  const src = e.target.dataset.src, v = cache.get(src);
  if (v) { if (v.host === e.target) v.visible = e.isIntersecting; return; }
  if (e.isIntersecting) create(src, e.target);
}), { rootMargin: "200px 0px" });

function attach(v, host) {
  v.host = host;
  host.dataset.ready = "1";
  if (v.canvas.parentNode !== host) host.prepend(v.canvas);
  if (v.loaded) host.querySelector(".load")?.remove();
  if (v.failed) { const l = host.querySelector(".load"); if (l) l.textContent = t("viewer.fail"); }
  v.resize && v.resize();
}

function scan() {
  document.querySelectorAll(".viewer[data-src]:not([data-ready])").forEach((host) => {
    const v = cache.get(host.dataset.src);
    if (v) {                       // re-render: move the existing canvas over
      attach(v, host);
    }
    seen.observe(host);
  });
}

// WebGL check: without it, leave the static figures and say so
const ok = (() => { try { return !!document.createElement("canvas").getContext("webgl2"); } catch (_) { return false; } })();
if (ok) { document.addEventListener("rendered", scan); scan(); }
else document.querySelectorAll(".viewer .load").forEach((l) => { l.textContent = t("viewer.fail"); });
