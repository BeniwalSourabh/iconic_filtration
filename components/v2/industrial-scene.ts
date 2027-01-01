import * as THREE from "three";
import { OrbitControls } from "three/addons/controls/OrbitControls.js";
import { RoomEnvironment } from "three/addons/environments/RoomEnvironment.js";
import type { EquipmentModelKind } from "./industrial-model";

const V = (x: number, y: number, z: number) => new THREE.Vector3(x, y, z);

export function mountIndustrialScene(host: HTMLDivElement, kind: EquipmentModelKind, onLost: () => void) {
  const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: false, powerPreference: "low-power" });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.75));
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.0;
  renderer.domElement.setAttribute("aria-hidden", "true");
  renderer.domElement.style.touchAction = "none";
  host.appendChild(renderer.domElement);

  const scene = new THREE.Scene();
  scene.background = new THREE.Color("#e6edf1");
  const room = new RoomEnvironment();
  const pmrem = new THREE.PMREMGenerator(renderer);
  const env = pmrem.fromScene(room, 0.06);
  scene.environment = env.texture;
  room.dispose();
  pmrem.dispose();

  const camera = new THREE.PerspectiveCamera(37, 1, 0.1, 300);
  const target = V(0, kind === "skid" ? 1.4 : 0.65, 0);
  camera.position.set(kind === "skid" ? 5.8 : 3.7, kind === "skid" ? 4.4 : 2.5, kind === "skid" ? 6.3 : 4.4);
  const orbit = new OrbitControls(camera, renderer.domElement);
  orbit.target.copy(target);
  orbit.minDistance = kind === "skid" ? 5 : 2.6;
  orbit.maxDistance = kind === "skid" ? 19 : 11;
  orbit.maxPolarAngle = Math.PI / 2.05;
  orbit.enablePan = false;
  orbit.enableZoom = false; // Explicit buttons keep touch and page scroll predictable.
  orbit.update();
  orbit.saveState();

  const steel = new THREE.MeshStandardMaterial({ color: "#aabac6", metalness: 0.88, roughness: 0.26 });
  const dark = new THREE.MeshStandardMaterial({ color: "#182a39", metalness: 0.45, roughness: 0.35 });
  const blue = new THREE.MeshStandardMaterial({ color: "#1265a0", metalness: 0.48, roughness: 0.32 });
  const white = new THREE.MeshStandardMaterial({ color: "#f0f1e6", metalness: 0.05, roughness: 0.45 });
  const aqua = new THREE.MeshStandardMaterial({ color: "#319eac", metalness: 0.18, roughness: 0.4 });
  const black = new THREE.MeshStandardMaterial({ color: "#0a141b", roughness: 0.72 });
  const green = new THREE.MeshStandardMaterial({ color: "#6aa291", roughness: 0.65 });
  const model = new THREE.Group();
  scene.add(model);

  function mesh(geo: THREE.BufferGeometry, mat: THREE.Material, x: number, y: number, z: number, parent: THREE.Object3D = model) {
    const part = new THREE.Mesh(geo, mat);
    part.position.set(x, y, z);
    parent.add(part);
    return part;
  }
  function block(x: number, y: number, z: number, w: number, h: number, d: number, mat = steel, parent: THREE.Object3D = model) {
    return mesh(new THREE.BoxGeometry(w, h, d), mat, x, y, z, parent);
  }
  function tube(start: THREE.Vector3, end: THREE.Vector3, r: number, mat = steel, parent: THREE.Object3D = model, segments = 36) {
    const delta = end.clone().sub(start);
    const middle = end.clone().add(start).multiplyScalar(0.5);
    const m = mesh(new THREE.CylinderGeometry(r, r, delta.length(), segments, 1), mat, middle.x, middle.y, middle.z, parent);
    m.quaternion.setFromUnitVectors(V(0, 1, 0), delta.normalize());
    return m;
  }
  function ring(x: number, y: number, z: number, radius: number, thickness: number, mat = steel, parent: THREE.Object3D = model) {
    const m = mesh(new THREE.TorusGeometry(radius, thickness, 10, 48), mat, x, y, z, parent);
    m.rotation.y = Math.PI / 2;
    return m;
  }
  function cylinderSystem(x: number, y: number, z: number, length: number, radius: number, mat = white, membrane = false) {
    const g = new THREE.Group(); g.position.set(x, y, z); model.add(g);
    const half = length / 2;
    tube(V(-half, 0, 0), V(half, 0, 0), radius, mat, g, 64);
    for (const s of [-1, 1]) {
      tube(V(s * (half - .13), 0, 0), V(s * (half + .04), 0, 0), radius * 1.05, membrane ? blue : dark, g);
      ring(s * (half + .015), 0, 0, radius * .98, .025, steel, g);
      tube(V(s * (half + .04), 0, 0), V(s * (half + .15), 0, 0), radius * .58, steel, g);
      tube(V(s * (half + .12), 0, 0), V(s * (half + .30), 0, 0), radius * .28, steel, g);
      if (membrane) {
        for (let i = 0; i < 8; i++) {
          const a = i * Math.PI / 4;
          tube(V(s * (half + .05), 0, 0), V(s * (half + .05), Math.cos(a) * radius * .88, Math.sin(a) * radius * .88), .015, dark, g, 10);
        }
      }
    }
    for (const offset of [-.31, .31]) ring(length * offset, 0, 0, radius * 1.01, .022, steel, g);
    return g;
  }
  function verticalPump(x: number, y: number, z: number) {
    tube(V(x, y, z), V(x, y + 1.04, z), .22);
    tube(V(x, y + 1.02, z), V(x, y + 1.62, z), .27, dark);
    for (let i = 0; i < 16; i++) {
      const a = i * Math.PI / 8;
      block(x + Math.cos(a) * .27, y + 1.30, z + Math.sin(a) * .27, .044, .47, .044, dark);
    }
    tube(V(x, y + .1, z), V(x + .44, y + .1, z), .13);
    tube(V(x - .38, y + .30, z), V(x, y + .30, z), .12);
    block(x, y + 1.30, z - .32, .28, .27, .18, black);
  }

  if (kind === "skid") {
    for (const z of [-.95, .95]) block(0, .12, z, 4.8, .24, .23, blue);
    for (const x of [-2.27, 0, 2.27]) block(x, .12, 0, .22, .24, 2.02, blue);
    for (const x of [-2.16, 2.16]) for (const z of [-.72, .72]) {
      block(x, 1.42, z, .11, 2.6, .11);
      block(x, .24, z, .32, .13, .32);
    }
    for (const z of [-.72, .72]) block(0, 2.68, z, 4.4, .11, .11);
    for (const x of [-2.16, 2.16]) block(x, 2.68, 0, .11, .12, 1.5);
    for (const y of [.76, 1.48, 2.2]) {
      cylinderSystem(-.53, y, -.5, 3.0, .245);
      block(-.54, y - .3, -.5, 3.4, .08, .17, dark);
      tube(V(1.12, y, -.5), V(1.66, y, -.5), .09);
      tube(V(-2.18, y, -.5), V(-2.35, y, -.5), .09);
    }
    tube(V(-2.35, .64, -.5), V(-2.35, 2.36, -.5), .10);
    tube(V(1.66, .55, -.5), V(1.66, 2.36, -.5), .10);
    verticalPump(-.84, .25, .52);
    verticalPump(-.02, .25, .52);
    verticalPump(.80, .25, .52);
    tube(V(-1.2, .48, .52), V(1.7, .48, .52), .1);
    tube(V(1.7, .48, .52), V(1.7, .48, -.5), .1);
    tube(V(1.67, 2.36, -.5), V(1.67, 2.60, -.5), .13);
    block(-1.76, 1.3, .53, .62, 1.92, .53, steel);
    block(-1.76, 1.74, .808, .33, .42, .035, dark);
    block(-1.76, 1.80, .833, .24, .15, .018, aqua);
    for (const x of [-1.89, -1.76, -1.63]) {
      mesh(new THREE.SphereGeometry(.035, 12, 8), green, x, 1.61, .85);
    }
  } else if (kind === "membrane" || kind === "housing") {
    cylinderSystem(0, .63, 0, 3.55, .39, kind === "membrane" ? aqua : white, kind === "membrane");
    if (kind === "housing") for (const x of [-1.15, 1.15]) {
      ring(x, .63, 0, .42, .037, dark);
      block(x, .12, 0, .38, .20, .82, steel);
      block(x, .30, 0, .20, .30, .56, dark);
    }
  } else if (kind === "ultrafiltration") {
    for (const x of [-.75, .75]) {
      const g = cylinderSystem(x, 1.10, 0, 1.85, .29, white);
      g.rotation.z = Math.PI / 2;
    }
    tube(V(-.75, .17, 0), V(.75, .17, 0), .10, aqua);
    tube(V(-.75, 2.30, 0), V(.75, 2.30, 0), .09, blue);
    block(0, .05, 0, 2.4, .1, .8, steel);
  } else {
    block(0, .16, 0, 2.7, .22, 1.45, steel);
    tube(V(-.65, .64, 0), V(.94, .64, 0), .45, dark);
    for (let i = 0; i < 23; i++) {
      const a = i * Math.PI * 2 / 23;
      const fin = block(.28, .64 + Math.cos(a) * .46, Math.sin(a) * .46, 1.12, .065, .12, dark);
      fin.rotation.x = a;
    }
    tube(V(.89, .64, 0), V(1.15, .64, 0), .45, blue);
    tube(V(-1.22, .64, 0), V(-.63, .64, 0), .55, blue);
    tube(V(-1.38, .64, 0), V(-1.2, .64, 0), .39, steel);
    for (let i = 0; i < 8; i++) {
      const a = i * Math.PI / 4;
      tube(V(-1.42, .64 + .29 * Math.cos(a), .29 * Math.sin(a)), V(-1.36, .64 + .29 * Math.cos(a), .29 * Math.sin(a)), .036);
    }
    tube(V(-.95, 1.1, 0), V(-.95, 1.46, 0), .15);
    tube(V(-.95, .06, 0), V(-.95, .27, 0), .15);
    block(.28, 1.16, 0, .57, .22, .37, black);
  }
  const ground = new THREE.Mesh(new THREE.PlaneGeometry(500, 500), new THREE.MeshStandardMaterial({ color: "#d2dee5", roughness: 0.94, metalness: 0 }));
  ground.rotation.x = -Math.PI / 2;
  ground.position.y = -.02;
  scene.add(ground);
  scene.add(new THREE.HemisphereLight("#f5fcff", "#728898", 1.15));
  const light = new THREE.DirectionalLight("#ffffff", 2.4);
  light.position.set(4, 8, 5);
  light.castShadow = true;
  light.shadow.mapSize.set(1024, 1024);
  light.shadow.camera.left = -5;
  light.shadow.camera.right = 5;
  light.shadow.camera.top = 5;
  light.shadow.camera.bottom = -5;
  light.shadow.normalBias = 0.035;
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFShadowMap;
  scene.add(light);
  ground.receiveShadow = true;
  model.traverse((o) => { if (o instanceof THREE.Mesh) { o.castShadow = true; o.receiveShadow = true; } });
  const fill = new THREE.DirectionalLight("#87dfff", 1.0);
  fill.position.set(-5, 3, -4); scene.add(fill);

  function render() { renderer.render(scene, camera); }
  function resize() {
    const { clientWidth: width, clientHeight: height } = host;
    if (!width || !height) return;
    camera.aspect = width / height;
    camera.fov = camera.aspect < 1.2 ? 43 : 37;
    camera.updateProjectionMatrix();
    renderer.setSize(width, height, false);
    render();
  }
  const ro = new ResizeObserver(resize);
  ro.observe(host);
  const lost = (event: Event) => { event.preventDefault(); onLost(); };
  renderer.domElement.addEventListener("webglcontextlost", lost);
  orbit.addEventListener("change", render);
  resize();
  return {
    rotate(angle: number) {
      const offset = camera.position.clone().sub(orbit.target);
      offset.applyAxisAngle(V(0, 1, 0), angle);
      camera.position.copy(orbit.target).add(offset);
      orbit.update(); render();
    },
    zoom(factor: number) {
      const offset = camera.position.clone().sub(orbit.target);
      offset.setLength(THREE.MathUtils.clamp(offset.length() * factor, orbit.minDistance, orbit.maxDistance));
      camera.position.copy(orbit.target).add(offset);
      orbit.update(); render();
    },
    reset() { orbit.reset(); render(); },
    dispose() {
      ro.disconnect();
      orbit.removeEventListener("change", render);
      orbit.dispose();
      renderer.domElement.removeEventListener("webglcontextlost", lost);
      scene.traverse((object) => { if (object instanceof THREE.Mesh) { object.geometry.dispose(); } });
      [steel, dark, blue, white, aqua, black, green, ground.material].forEach(mat => mat.dispose());
      env.dispose();
      renderer.dispose();
      renderer.domElement.remove();
    },
  };
}
