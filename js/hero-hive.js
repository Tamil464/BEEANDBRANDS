/**
 * Bee and Brands — Interactive Creative Hive (Fullscreen 3D Hero)
 * Real-time WebGL (Three.js 0.170) + Rigid-Body Physics (Cannon-es 0.20) + GSAP 3.12
 *
 * Inspired by Lusion's velocity-driven 3D mouse physics & Apple's warm-white
 * studio material presentation (#FFB800 glossy gold, porcelain white, clear glass,
 * floating portfolio photo panels, sculptural bee-wing forms, and honeycomb cells).
 */
import * as THREE from './vendor/three.module.min.js';
import { RoomEnvironment } from './vendor/RoomEnvironment.js';
import * as CANNON from './vendor/cannon-es.js';

const PORTFOLIO_TEXTURES = [
  'assets/work-coffee.jpg',
  'assets/work-skincare.jpg',
  'assets/work-audio.jpg',
  'assets/work-web.jpg',
  'assets/work-graphic.jpg',
  'assets/work-motion.jpg',
];

function supportsWebGL() {
  try {
    const c = document.createElement('canvas');
    return Boolean(window.WebGLRenderingContext && (c.getContext('webgl2') || c.getContext('webgl')));
  } catch {
    return false;
  }
}

/* Reusable Extruded Beveled Hexagon (Honeycomb Cell) */
function createHexGeometry(radius, depth, bevel = 0.08) {
  const shape = new THREE.Shape();
  for (let i = 0; i < 6; i++) {
    const a = (Math.PI / 3) * i + Math.PI / 6;
    const x = Math.cos(a) * radius;
    const y = Math.sin(a) * radius;
    if (i === 0) shape.moveTo(x, y);
    else shape.lineTo(x, y);
  }
  shape.closePath();
  const geo = new THREE.ExtrudeGeometry(shape, {
    depth,
    bevelEnabled: true,
    bevelSegments: 4,
    steps: 1,
    bevelSize: bevel,
    bevelThickness: bevel,
  });
  geo.center();
  return geo;
}

/* Hollow Honeycomb Ring Cell (Architectural Frame) */
function createHexRingGeometry(outerR, innerR, depth) {
  const shape = new THREE.Shape();
  for (let i = 0; i < 6; i++) {
    const a = (Math.PI / 3) * i + Math.PI / 6;
    const x = Math.cos(a) * outerR;
    const y = Math.sin(a) * outerR;
    if (i === 0) shape.moveTo(x, y);
    else shape.lineTo(x, y);
  }
  shape.closePath();
  const hole = new THREE.Path();
  for (let i = 0; i < 6; i++) {
    const a = (Math.PI / 3) * i + Math.PI / 6;
    const x = Math.cos(a) * innerR;
    const y = Math.sin(a) * innerR;
    if (i === 0) hole.moveTo(x, y);
    else hole.lineTo(x, y);
  }
  hole.closePath();
  shape.holes.push(hole);
  const geo = new THREE.ExtrudeGeometry(shape, {
    depth,
    bevelEnabled: true,
    bevelSegments: 3,
    steps: 1,
    bevelSize: 0.045,
    bevelThickness: 0.045,
  });
  geo.center();
  return geo;
}

/* Rounded Rectangular Slab for Floating Portfolio Panels */
function createRoundedSlab(w, h, r, depth) {
  const x = -w / 2;
  const y = -h / 2;
  const shape = new THREE.Shape();
  shape.moveTo(x + r, y);
  shape.lineTo(x + w - r, y);
  shape.quadraticCurveTo(x + w, y, x + w, y + r);
  shape.lineTo(x + w, y + h - r);
  shape.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
  shape.lineTo(x + r, y + h);
  shape.quadraticCurveTo(x, y + h, x, y + h - r);
  shape.lineTo(x, y + r);
  shape.quadraticCurveTo(x, y, x + r, y);
  const geo = new THREE.ExtrudeGeometry(shape, {
    depth,
    bevelEnabled: true,
    bevelSegments: 3,
    steps: 1,
    bevelSize: 0.03,
    bevelThickness: 0.03,
  });
  geo.center();
  return geo;
}

/* Sculptural Aerodynamic Bee Wing (Teardrop Glass Blade + Gold Vein) */
function createWingMesh(glassMat, goldMat, scale = 1) {
  const group = new THREE.Group();
  const s = new THREE.Shape();
  s.moveTo(0, 0);
  s.bezierCurveTo(0.45, 0.55, 1.35, 0.72, 1.82, 0.2);
  s.bezierCurveTo(1.98, -0.02, 1.65, -0.42, 1.0, -0.42);
  s.bezierCurveTo(0.42, -0.42, 0.14, -0.18, 0, 0);

  const bladeGeo = new THREE.ExtrudeGeometry(s, {
    depth: 0.045,
    bevelEnabled: true,
    bevelSegments: 3,
    steps: 1,
    bevelSize: 0.022,
    bevelThickness: 0.022,
  });
  bladeGeo.center();
  const blade = new THREE.Mesh(bladeGeo, glassMat);
  blade.castShadow = true;
  blade.receiveShadow = true;
  group.add(blade);

  const veinCurve = new THREE.CatmullRomCurve3([
    new THREE.Vector3(-0.82, -0.05, 0.045),
    new THREE.Vector3(-0.18, 0.12, 0.05),
    new THREE.Vector3(0.48, 0.1, 0.045),
    new THREE.Vector3(0.84, 0.02, 0.04),
  ]);
  const vein = new THREE.Mesh(new THREE.TubeGeometry(veinCurve, 20, 0.018, 8, false), goldMat);
  group.add(vein);

  group.scale.setScalar(scale);
  return group;
}

/* Create Rounded Photo Plane Geometry matching Slab Corner Radius */
function createRoundedPlane(w, h, r) {
  const x = -w / 2;
  const y = -h / 2;
  const shape = new THREE.Shape();
  shape.moveTo(x + r, y);
  shape.lineTo(x + w - r, y);
  shape.quadraticCurveTo(x + w, y, x + w, y + r);
  shape.lineTo(x + w, y + h - r);
  shape.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
  shape.lineTo(x + r, y + h);
  shape.quadraticCurveTo(x, y + h, x, y + h - r);
  shape.lineTo(x, y + r);
  shape.quadraticCurveTo(x, y, x + r, y);

  const geo = new THREE.ShapeGeometry(shape, 18);
  // Normalize UVs cleanly to [0..1]
  const pos = geo.attributes.position;
  const uv = new Float32Array(pos.count * 2);
  for (let i = 0; i < pos.count; i++) {
    uv[i * 2] = (pos.getX(i) + w / 2) / w;
    uv[i * 2 + 1] = (pos.getY(i) + h / 2) / h;
  }
  geo.setAttribute('uv', new THREE.BufferAttribute(uv, 2));
  return geo;
}

export function initHeroHive() {
  const hero = document.querySelector('[data-hero-hive]');
  const canvas = document.getElementById('hive-canvas');
  const fallback = document.querySelector('[data-hive-fallback]');
  if (!hero || !canvas) return;

  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const isTouch = window.matchMedia('(pointer: coarse)').matches || window.innerWidth <= 820;

  if (!supportsWebGL()) {
    hero.classList.add('is-fallback');
    if (fallback) fallback.hidden = false;
    return;
  }

  let renderer;
  try {
    renderer = new THREE.WebGLRenderer({
      canvas,
      antialias: true,
      alpha: true,
      powerPreference: 'high-performance',
    });
  } catch {
    hero.classList.add('is-fallback');
    if (fallback) fallback.hidden = false;
    return;
  }

  const maxDpr = isTouch ? 1.5 : 2;
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, maxDpr));
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.08;
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.shadowMap.enabled = !isTouch;
  renderer.shadowMap.type = THREE.PCFSoftShadowMap;

  const scene = new THREE.Scene();

  // Procedural Apple-like warm white studio environment for crisp reflections
  const pmrem = new THREE.PMREMGenerator(renderer);
  const envTex = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
  scene.environment = envTex;

  const camera = new THREE.PerspectiveCamera(36, 1, 0.1, 80);
  const baseCamPos = new THREE.Vector3(0, 0.25, isTouch ? 14.5 : 12.2);
  camera.position.copy(baseCamPos);

  const resize = () => {
    const w = Math.max(1, hero.clientWidth);
    const h = Math.max(1, hero.clientHeight);
    renderer.setSize(w, h, false);
    camera.aspect = w / h;
    // Adapt camera Z smoothly for portrait / compact tablets so cluster stays framed
    baseCamPos.z = w / h < 0.9 ? 16.5 : w / h < 1.3 ? 13.6 : 12.2;
    camera.updateProjectionMatrix();
  };
  resize();

  /* Studio Lighting Rig */
  const hemi = new THREE.HemisphereLight(0xffffff, 0xf2ece1, 1.05);
  scene.add(hemi);

  const keyLight = new THREE.DirectionalLight(0xfffcf4, 1.85);
  keyLight.position.set(6, 9, 8);
  if (!isTouch) {
    keyLight.castShadow = true;
    keyLight.shadow.mapSize.set(2048, 2048);
    keyLight.shadow.camera.near = 2;
    keyLight.shadow.camera.far = 28;
    const d = 9.5;
    keyLight.shadow.camera.left = -d;
    keyLight.shadow.camera.right = d;
    keyLight.shadow.camera.top = d;
    keyLight.shadow.camera.bottom = -d;
    keyLight.shadow.radius = 4.5;
    keyLight.shadow.bias = -0.0004;
  }
  scene.add(keyLight);

  const rimLight = new THREE.DirectionalLight(0xeef4ff, 0.95);
  rimLight.position.set(-7, 4, -6);
  scene.add(rimLight);

  // Cursor-responsive warm golden light creating living studio reflections
  const cursorLight = new THREE.PointLight(0xffcf4d, isTouch ? 14 : 26, 18, 1.6);
  cursorLight.position.set(3, 1.5, 4.5);
  scene.add(cursorLight);

  // Soft studio contact shadow plane behind/beneath hive
  if (!isTouch) {
    const shadowPlane = new THREE.Mesh(
      new THREE.PlaneGeometry(36, 26),
      new THREE.ShadowMaterial({ opacity: 0.065, color: 0x3f392c })
    );
    shadowPlane.position.set(0, 0, -3.2);
    shadowPlane.receiveShadow = true;
    scene.add(shadowPlane);
  }

  /* Tactile Materials */
  const glossyGold = new THREE.MeshPhysicalMaterial({
    color: 0xffb800,
    metalness: 0.86,
    roughness: 0.15,
    clearcoat: 1.0,
    clearcoatRoughness: 0.08,
    envMapIntensity: 1.35,
  });

  const satinGold = new THREE.MeshPhysicalMaterial({
    color: 0xffc11f,
    metalness: 0.5,
    roughness: 0.34,
    clearcoat: 0.45,
    envMapIntensity: 1.15,
  });

  const matteWhite = new THREE.MeshPhysicalMaterial({
    color: 0xecebe6,
    metalness: 0.03,
    roughness: 0.48,
    clearcoat: 0.24,
    clearcoatRoughness: 0.36,
    envMapIntensity: 0.95,
  });

  const softCharcoal = new THREE.MeshPhysicalMaterial({
    color: 0x242426,
    metalness: 0.35,
    roughness: 0.36,
    clearcoat: 0.5,
    envMapIntensity: 1.0,
  });

  const clearGlass = isTouch
    ? new THREE.MeshPhysicalMaterial({
        color: 0xffffff,
        metalness: 0.05,
        roughness: 0.12,
        transparent: true,
        opacity: 0.42,
        clearcoat: 1.0,
        envMapIntensity: 1.2,
      })
    : new THREE.MeshPhysicalMaterial({
        color: 0xffffff,
        metalness: 0.0,
        roughness: 0.06,
        transmission: 0.9,
        thickness: 0.95,
        ior: 1.48,
        attenuationColor: new THREE.Color(0xfff1c2),
        attenuationDistance: 3.4,
        clearcoat: 1.0,
        clearcoatRoughness: 0.06,
        envMapIntensity: 1.3,
      });

  const wingGlass = isTouch
    ? new THREE.MeshPhysicalMaterial({
        color: 0xf7ecd0,
        roughness: 0.22,
        transparent: true,
        opacity: 0.62,
        clearcoat: 0.9,
      })
    : new THREE.MeshPhysicalMaterial({
        color: 0xfaf0d2,
        metalness: 0.04,
        roughness: 0.22,
        transparent: true,
        opacity: 0.58,
        clearcoat: 1.0,
        clearcoatRoughness: 0.08,
        envMapIntensity: 1.35,
      });

  /* Shared Optimized Geometries */
  const geoHexLarge = createHexGeometry(0.95, 0.44, 0.075);
  const geoHexMed = createHexGeometry(0.66, 0.36, 0.06);
  const geoHexRing = createHexRingGeometry(1.18, 0.78, 0.24);
  const geoHexRingSm = createHexRingGeometry(0.84, 0.56, 0.19);
  const geoSphereLg = new THREE.SphereGeometry(0.56, 36, 28);
  const geoSphereMd = new THREE.SphereGeometry(0.36, 28, 22);
  const geoSphereSm = new THREE.SphereGeometry(0.22, 22, 18);
  const geoTorus = new THREE.TorusGeometry(0.68, 0.13, 24, 52);
  const geoPanelSlab = createRoundedSlab(1.88, 1.34, 0.11, 0.06);
  const geoPanelPhoto = createRoundedPlane(1.72, 1.18, 0.08);

  /* Load Portfolio Photo Textures */
  const texLoader = new THREE.TextureLoader();
  const maxAniso = Math.min(renderer.capabilities.getMaxAnisotropy(), 8);
  const photoMats = PORTFOLIO_TEXTURES.map((url) => {
    const tex = texLoader.load(url);
    tex.colorSpace = THREE.SRGBColorSpace;
    tex.anisotropy = maxAniso;
    tex.minFilter = THREE.LinearMipmapLinearFilter;
    return new THREE.MeshStandardMaterial({
      map: tex,
      roughness: 0.28,
      metalness: 0.02,
      envMapIntensity: 0.55,
    });
  });

  /* Cannon-es Zero-Gravity Studio Physics World */
  const world = new CANNON.World({
    gravity: new CANNON.Vec3(0, 0, 0),
  });
  world.broadphase = new CANNON.SAPBroadphase(world);
  world.defaultContactMaterial.restitution = 0.56;
  world.defaultContactMaterial.friction = 0.16;

  // Dynamic kinematic cursor body that collides with & pushes nearby objects
  const cursorBody = new CANNON.Body({
    mass: 0,
    type: CANNON.Body.KINEMATIC,
    shape: new CANNON.Sphere(isTouch ? 1.35 : 1.55),
    position: new CANNON.Vec3(99, 99, 0),
  });
  world.addBody(cursorBody);

  /* Build Curated Interactive Creative Hive Items */
  // Positioned asymmetrically: rich sculptural hive on the RIGHT + breathing accents around frame
  // so headline on the LEFT stays razor-sharp at rest while the ENTIRE viewport responds to mouse!
  const desktopLayout = [
    // Honeycomb Architectural Cells (Sculpted Right-Hand Creative Hive Arc)
    { kind: 'hexRing', mat: glossyGold, pos: [3.35, 0.55, -0.35], rot: [0.35, -0.45, 0.2], r: 1.05, mass: 2.2 },
    { kind: 'hexLarge', mat: matteWhite, pos: [1.75, 1.95, -1.2], rot: [0.5, 0.35, -0.25], r: 0.92, mass: 2.4 },
    { kind: 'hexLarge', mat: clearGlass, pos: [5.05, 1.85, -0.8], rot: [-0.25, -0.55, 0.1], r: 0.9, mass: 2.0 },
    { kind: 'hexMed', mat: satinGold, pos: [5.65, -0.75, -0.6], rot: [0.4, 0.25, -0.3], r: 0.65, mass: 1.4 },
    { kind: 'hexMed', mat: matteWhite, pos: [2.45, -1.85, -1.1], rot: [-0.4, 0.5, 0.2], r: 0.65, mass: 1.5 },
    { kind: 'hexRingSm', mat: matteWhite, pos: [0.55, -2.6, -1.4], rot: [0.6, 0.15, -0.4], r: 0.78, mass: 1.6 },
    { kind: 'hexMed', mat: softCharcoal, pos: [4.25, -2.25, -1.25], rot: [0.25, -0.3, 0.55], r: 0.62, mass: 1.7 },
    { kind: 'hexRingSm', mat: clearGlass, pos: [0.85, 2.85, -1.35], rot: [-0.2, 0.45, 0.15], r: 0.74, mass: 1.5 },

    // Floating Photographic Portfolio Panels (Clear of left editorial copy!)
    { kind: 'panel', photoIdx: 0, pos: [2.25, 0.45, 0.65], rot: [0.06, -0.32, -0.05], r: 1.02, mass: 2.8, frame: matteWhite },
    { kind: 'panel', photoIdx: 1, pos: [4.55, -0.1, 0.42], rot: [-0.08, -0.42, 0.08], r: 1.0, mass: 2.8, frame: glossyGold },
    { kind: 'panel', photoIdx: 2, pos: [3.55, 2.2, -0.15], rot: [0.18, -0.25, -0.08], r: 0.96, mass: 2.6, frame: matteWhite },
    { kind: 'panel', photoIdx: 3, pos: [1.55, -1.75, 0.35], rot: [-0.14, 0.24, 0.06], r: 0.96, mass: 2.6, frame: softCharcoal },
    { kind: 'panel', photoIdx: 4, pos: [5.45, 1.35, -1.15], rot: [0.12, -0.5, -0.06], r: 0.92, mass: 2.5, frame: matteWhite },
    { kind: 'panel', photoIdx: 5, pos: [3.15, -2.55, -0.5], rot: [-0.1, -0.2, 0.08], r: 0.9, mass: 2.5, frame: matteWhite },

    // Sculptural Bee Wings (Frosted champagne-glass blades + golden spine)
    { kind: 'wing', scale: 0.88, pos: [1.05, 2.45, 0.55], rot: [0.35, -0.2, 0.48], r: 0.62, mass: 0.9 },
    { kind: 'wing', scale: 0.78, pos: [6.05, 0.55, 0.4], rot: [-0.25, 0.45, -0.35], r: 0.56, mass: 0.85 },
    { kind: 'wing', scale: 0.7, pos: [0.25, 1.25, -0.35], rot: [0.22, 0.25, 0.32], r: 0.52, mass: 0.8 },
    { kind: 'wing', scale: 0.78, pos: [3.15, -2.1, 0.75], rot: [0.38, -0.28, -0.55], r: 0.56, mass: 0.85 },

    // Glossy Golden & Glass Spheres + Torus Rings (Tactile Lusion Energy)
    { kind: 'sphereLg', mat: glossyGold, pos: [3.65, -1.05, 0.92], r: 0.56, mass: 1.5 },
    { kind: 'sphereLg', mat: clearGlass, pos: [0.95, -0.15, 0.7], r: 0.52, mass: 1.3 },
    { kind: 'torus', mat: glossyGold, pos: [5.1, -1.65, 0.25], rot: [0.75, 0.4, -0.3], r: 0.68, mass: 1.5 },
    { kind: 'torus', mat: matteWhite, pos: [2.75, 2.95, -0.85], rot: [1.1, -0.3, 0.2], r: 0.62, mass: 1.4 },
    { kind: 'sphereMd', mat: glossyGold, pos: [0.15, 2.9, -0.2], r: 0.34, mass: 0.85 },
    { kind: 'sphereMd', mat: softCharcoal, pos: [6.15, -1.45, -0.35], r: 0.34, mass: 1.0 },
    { kind: 'sphereMd', mat: matteWhite, pos: [1.25, 0.95, 1.25], r: 0.32, mass: 0.8 },
    { kind: 'sphereSm', mat: glossyGold, pos: [-0.25, -2.15, 0.4], r: 0.22, mass: 0.5 },
    { kind: 'sphereSm', mat: clearGlass, pos: [4.65, 2.75, 0.6], r: 0.22, mass: 0.45 },
    { kind: 'sphereSm', mat: glossyGold, pos: [0.35, -1.05, 0.9], r: 0.21, mass: 0.5 },
  ];

  // Lighter mobile composition centered cleanly below hero text
  const mobileLayout = [
    { kind: 'hexRing', mat: glossyGold, pos: [0.0, -3.25, -0.45], rot: [0.35, -0.35, 0.2], r: 0.95, mass: 2.0 },
    { kind: 'hexLarge', mat: matteWhite, pos: [-1.85, -3.7, -1.1], rot: [0.45, 0.3, -0.2], r: 0.85, mass: 2.0 },
    { kind: 'panel', photoIdx: 0, pos: [-1.1, -4.35, 0.35], rot: [0.06, 0.22, -0.05], r: 0.92, mass: 2.4, frame: matteWhite },
    { kind: 'panel', photoIdx: 1, pos: [1.15, -4.55, 0.2], rot: [-0.08, -0.25, 0.06], r: 0.92, mass: 2.4, frame: glossyGold },
    { kind: 'panel', photoIdx: 2, pos: [1.7, -2.4, -0.9], rot: [0.15, -0.25, -0.06], r: 0.86, mass: 2.4, frame: matteWhite },
    { kind: 'wing', scale: 0.72, pos: [-1.65, -2.35, 0.2], rot: [0.3, 0.2, 0.4], r: 0.55, mass: 0.85 },
    { kind: 'wing', scale: 0.68, pos: [1.85, -3.6, 0.5], rot: [-0.25, -0.35, -0.35], r: 0.55, mass: 0.85 },
    { kind: 'sphereLg', mat: glossyGold, pos: [0.15, -3.45, 0.85], r: 0.5, mass: 1.3 },
    { kind: 'sphereMd', mat: clearGlass, pos: [-1.3, -2.9, 0.1], r: 0.36, mass: 0.8 },
    { kind: 'sphereMd', mat: glossyGold, pos: [1.65, -2.9, 0.1], r: 0.32, mass: 0.8 },
    { kind: 'torus', mat: glossyGold, pos: [0.0, -5.25, -0.35], rot: [0.75, 0.3, -0.2], r: 0.58, mass: 1.3 },
    { kind: 'sphereSm', mat: softCharcoal, pos: [0.95, -5.1, -0.5], r: 0.24, mass: 0.6 },
    { kind: 'sphereSm', mat: glossyGold, pos: [-2.05, -4.95, -0.25], r: 0.22, mass: 0.5 },
    { kind: 'sphereSm', mat: matteWhite, pos: [2.0, -4.95, -0.25], r: 0.22, mass: 0.5 },
  ];

  const layout = isTouch ? mobileLayout : desktopLayout;
  const items = [];

  const createVisual = (cfg) => {
    switch (cfg.kind) {
      case 'hexLarge': return new THREE.Mesh(geoHexLarge, cfg.mat);
      case 'hexMed': return new THREE.Mesh(geoHexMed, cfg.mat);
      case 'hexRing': return new THREE.Mesh(geoHexRing, cfg.mat);
      case 'hexRingSm': return new THREE.Mesh(geoHexRingSm, cfg.mat);
      case 'sphereLg': return new THREE.Mesh(geoSphereLg, cfg.mat);
      case 'sphereMd': return new THREE.Mesh(geoSphereMd, cfg.mat);
      case 'sphereSm': return new THREE.Mesh(geoSphereSm, cfg.mat);
      case 'torus': return new THREE.Mesh(geoTorus, cfg.mat);
      case 'wing': return createWingMesh(wingGlass, glossyGold, cfg.scale || 0.75);
      case 'panel': {
        const g = new THREE.Group();
        const frame = new THREE.Mesh(geoPanelSlab, cfg.frame || matteWhite);
        frame.castShadow = !isTouch;
        frame.receiveShadow = !isTouch;
        g.add(frame);
        const front = new THREE.Mesh(geoPanelPhoto, photoMats[cfg.photoIdx % photoMats.length]);
        front.position.z = 0.064;
        g.add(front);
        const back = new THREE.Mesh(geoPanelPhoto, photoMats[(cfg.photoIdx + 1) % photoMats.length]);
        back.position.z = -0.064;
        back.rotation.y = Math.PI;
        g.add(back);
        return g;
      }
      default: return new THREE.Mesh(geoSphereMd, glossyGold);
    }
  };

  layout.forEach((cfg, idx) => {
    const mesh = createVisual(cfg);
    if (mesh.isMesh) {
      mesh.castShadow = !isTouch && cfg.mat !== clearGlass;
      mesh.receiveShadow = !isTouch;
    }
    const homePos = new THREE.Vector3(...cfg.pos);
    const rotArr = cfg.rot || [0, 0, 0];
    const homeEuler = new THREE.Euler(rotArr[0], rotArr[1], rotArr[2]);
    const homeQuat = new THREE.Quaternion().setFromEuler(homeEuler);

    mesh.position.copy(homePos);
    mesh.quaternion.copy(homeQuat);
    scene.add(mesh);

    const body = new CANNON.Body({
      mass: cfg.mass,
      shape: new CANNON.Sphere(cfg.r * 0.88),
      position: new CANNON.Vec3(homePos.x, homePos.y, homePos.z),
      quaternion: new CANNON.Quaternion(homeQuat.x, homeQuat.y, homeQuat.z, homeQuat.w),
      linearDamping: 0.42,
      angularDamping: 0.46,
    });
    world.addBody(body);

    items.push({
      mesh,
      body,
      homePos,
      homeQuat,
      radius: cfg.r,
      phase: idx * 0.72,
      floatAmp: 0.12 + (idx % 4) * 0.035,
      baseScale: 1,
    });
  });

  // Initial static render immediately
  renderer.render(scene, camera);

  /* GSAP Cinematic Entrance (Graceful bloom from zero without blocking hero text) */
  if (window.gsap && !prefersReduced) {
    items.forEach((item, idx) => {
      item.mesh.scale.setScalar(0.01);
      window.gsap.to(item.mesh.scale, {
        x: 1,
        y: 1,
        z: 1,
        duration: 1.05,
        delay: 0.08 + idx * 0.028,
        ease: 'back.out(1.45)',
      });
    });

    const copyEls = hero.querySelectorAll('[data-hive-anim]');
    if (copyEls.length) {
      window.gsap.from(copyEls, {
        y: 28,
        opacity: 0,
        duration: 0.82,
        stagger: 0.075,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
      });
    }
  }

  /* If reduced motion, keep a calm static 3D studio scene */
  if (prefersReduced) {
    window.addEventListener('resize', () => {
      resize();
      renderer.render(scene, camera);
    });
    return;
  }

  /* Pointer & Velocity Tracking (ENTIRE hero viewport responds with zero click/hover gate) */
  const raycaster = new THREE.Raycaster();
  const interactPlane = new THREE.Plane(new THREE.Vector3(0, 0, 1), 0);
  const pointerNDC = new THREE.Vector2(99, 99);
  const normCursor = { x: 0, y: 0 };
  const targetCursorWorld = new THREE.Vector3(99, 99, 0);
  const smoothCursorWorld = new THREE.Vector3(99, 99, 0);
  const cursorVel = new THREE.Vector3();
  let pointerActive = false;
  let lastMoveTime = 0;

  const updatePointer = (clientX, clientY) => {
    const rect = hero.getBoundingClientRect();
    // Only engage strong physics while pointer is within or near the hero viewport
    if (clientY < rect.top - 40 || clientY > rect.bottom + 40) return;

    const nx = ((clientX - rect.left) / Math.max(1, rect.width)) * 2 - 1;
    const ny = -((clientY - rect.top) / Math.max(1, rect.height)) * 2 + 1;
    pointerNDC.set(nx, ny);
    normCursor.x = THREE.MathUtils.clamp(nx, -1, 1);
    normCursor.y = THREE.MathUtils.clamp(ny, -1, 1);

    raycaster.setFromCamera(pointerNDC, camera);
    const hit = new THREE.Vector3();
    if (raycaster.ray.intersectPlane(interactPlane, hit)) {
      if (!pointerActive) {
        smoothCursorWorld.copy(hit);
        pointerActive = true;
      }
      targetCursorWorld.copy(hit);
      lastMoveTime = performance.now();
    }
  };

  window.addEventListener('pointermove', (e) => updatePointer(e.clientX, e.clientY), { passive: true });
  hero.addEventListener(
    'touchmove',
    (e) => {
      if (e.touches[0]) updatePointer(e.touches[0].clientX, e.touches[0].clientY);
    },
    { passive: true }
  );
  hero.addEventListener('pointerleave', () => {
    pointerActive = false;
    targetCursorWorld.set(99, 99, 0);
  });

  /* Performance: Pause Loop When Scrolled Offscreen or Tab Hidden */
  let visible = true;
  let rafId = 0;
  let disposed = false;

  if ('IntersectionObserver' in window) {
    new IntersectionObserver(
      ([entry]) => {
        visible = entry.isIntersecting;
        if (visible && !rafId && !disposed) {
          prevTime = performance.now();
          rafId = requestAnimationFrame(animate);
        }
      },
      { threshold: 0.01 }
    ).observe(hero);
  }

  document.addEventListener('visibilitychange', () => {
    if (!document.hidden && visible && !rafId && !disposed) {
      prevTime = performance.now();
      rafId = requestAnimationFrame(animate);
    }
  });

  window.addEventListener('resize', resize);
  canvas.addEventListener('webglcontextlost', (e) => {
    e.preventDefault();
    hero.classList.add('is-fallback');
    if (fallback) fallback.hidden = false;
  });

  /* Reusable scratch vectors to eliminate per-frame GC allocations (smooth 60fps!) */
  const tmpTarget = new THREE.Vector3();
  const tmpDelta = new THREE.Vector3();
  const tmpBodyPos = new THREE.Vector3();
  const tmpQuat = new THREE.Quaternion();
  const tmpInvQuat = new THREE.Quaternion();
  const tmpErrQuat = new THREE.Quaternion();
  const tmpAxis = new THREE.Vector3();
  const tmpCamTarget = new THREE.Vector3();
  const tmpLightTarget = new THREE.Vector3();

  let prevTime = performance.now();
  let elapsed = 0;

  const animate = (now) => {
    if (!visible || document.hidden || disposed) {
      rafId = 0;
      return;
    }
    const dt = Math.min(0.05, Math.max(0.004, (now - prevTime) / 1000));
    prevTime = now;
    elapsed += dt;

    // Smooth cursor world tracking & real-time velocity calculation
    if (pointerActive && now - lastMoveTime < 2200) {
      const prevX = smoothCursorWorld.x;
      const prevY = smoothCursorWorld.y;
      smoothCursorWorld.lerp(targetCursorWorld, 0.28);
      cursorVel.set((smoothCursorWorld.x - prevX) / dt, (smoothCursorWorld.y - prevY) / dt, 0);
      // Cap velocity spikes for graceful tactile feel
      const speed = cursorVel.length();
      if (speed > 26) cursorVel.multiplyScalar(26 / speed);
      cursorBody.position.set(smoothCursorWorld.x, smoothCursorWorld.y, 0.15);
    } else {
      cursorVel.multiplyScalar(0.86);
      cursorBody.position.set(99, 99, 0);
    }

    const cursorSpeed = cursorVel.length();
    const influenceRadius = isTouch ? 3.1 : 3.9;

    // Apply spring-damper homing, angular poise, idle breathing & cursor velocity impulses
    for (let i = 0; i < items.length; i++) {
      const it = items[i];
      const b = it.body;

      // Gentle zero-gravity ambient studio drift
      tmpTarget.set(
        it.homePos.x + Math.sin(elapsed * 0.55 + it.phase) * it.floatAmp,
        it.homePos.y + Math.cos(elapsed * 0.45 + it.phase * 1.3) * it.floatAmp,
        it.homePos.z + Math.sin(elapsed * 0.35 + it.phase * 0.7) * 0.08
      );

      // Spring return force (stiffness scaled by mass so heavier panels glide smoothly)
      const k = 10.5 * b.mass;
      const c = 2.8 * b.mass;
      b.force.x += (tmpTarget.x - b.position.x) * k - b.velocity.x * c;
      b.force.y += (tmpTarget.y - b.position.y) * k - b.velocity.y * c;
      b.force.z += (tmpTarget.z - b.position.z) * k - b.velocity.z * c;

      // Angular spring restoring subtle home tilt while permitting dynamic tumble on impact
      tmpQuat.set(b.quaternion.x, b.quaternion.y, b.quaternion.z, b.quaternion.w);
      tmpInvQuat.copy(tmpQuat).invert();
      tmpErrQuat.copy(it.homeQuat).multiply(tmpInvQuat);
      if (tmpErrQuat.w < 0) {
        tmpErrQuat.set(-tmpErrQuat.x, -tmpErrQuat.y, -tmpErrQuat.z, -tmpErrQuat.w);
      }
      const angle = 2 * Math.acos(THREE.MathUtils.clamp(tmpErrQuat.w, -1, 1));
      if (angle > 0.002) {
        const s = Math.sqrt(Math.max(1e-6, 1 - tmpErrQuat.w * tmpErrQuat.w));
        tmpAxis.set(tmpErrQuat.x / s, tmpErrQuat.y / s, tmpErrQuat.z / s);
        const tk = 4.6 * b.mass * Math.min(angle, 1.5);
        b.torque.x += tmpAxis.x * tk;
        b.torque.y += tmpAxis.y * tk;
        b.torque.z += tmpAxis.z * tk;
      }

      // Cursor proximity repulsion + velocity-amplified physical impulse
      if (pointerActive && now - lastMoveTime < 2200) {
        tmpBodyPos.set(b.position.x, b.position.y, b.position.z);
        tmpDelta.subVectors(tmpBodyPos, smoothCursorWorld);
        const distXY = Math.hypot(tmpDelta.x, tmpDelta.y);
        if (distXY < influenceRadius && distXY > 0.001) {
          const falloff = Math.pow(1 - distXY / influenceRadius, 1.85);
          const pushStrength = (isTouch ? 18 : 28) * falloff * b.mass;
          b.force.x += (tmpDelta.x / distXY) * pushStrength;
          b.force.y += (tmpDelta.y / distXY) * pushStrength;
          b.force.z += (it.homePos.z > 0 ? 0.6 : -0.6) * pushStrength * 0.28;

          // Faster mouse movement imparts dramatic wake force & spin torque
          if (cursorSpeed > 0.4) {
            const wake = falloff * Math.min(cursorSpeed, 20) * 1.45 * b.mass;
            b.force.x += (cursorVel.x / Math.max(1, cursorSpeed)) * wake;
            b.force.y += (cursorVel.y / Math.max(1, cursorSpeed)) * wake;
            b.torque.z += (tmpDelta.x * cursorVel.y - tmpDelta.y * cursorVel.x) * falloff * 0.055;
            b.torque.y += cursorVel.x * falloff * 0.06;
            b.torque.x -= cursorVel.y * falloff * 0.06;
          }
        }
      }

      // Soft boundary keeping objects gracefully inside viewport framing
      const maxX = isTouch ? 3.8 : 7.8;
      const maxY = isTouch ? 5.2 : 4.2;
      if (Math.abs(b.position.x) > maxX) b.force.x -= Math.sign(b.position.x) * (Math.abs(b.position.x) - maxX) * 28;
      if (Math.abs(b.position.y) > maxY) b.force.y -= Math.sign(b.position.y) * (Math.abs(b.position.y) - maxY) * 28;
      if (b.position.z > 2.4) b.force.z -= (b.position.z - 2.4) * 32;
      if (b.position.z < -2.6) b.force.z -= (b.position.z + 2.6) * 32;
    }

    // Step Cannon-es rigid-body world (handles natural sphere collisions & energy transfer!)
    world.step(1 / 60, dt, 3);

    // Sync Three.js meshes cleanly with physics bodies
    for (let i = 0; i < items.length; i++) {
      const it = items[i];
      it.mesh.position.set(it.body.position.x, it.body.position.y, it.body.position.z);
      it.mesh.quaternion.set(
        it.body.quaternion.x,
        it.body.quaternion.y,
        it.body.quaternion.z,
        it.body.quaternion.w
      );
    }

    // Subtle Apple-clean camera perspective parallax chasing cursor
    const px = pointerActive ? normCursor.x : Math.sin(elapsed * 0.25) * 0.14;
    const py = pointerActive ? normCursor.y : Math.cos(elapsed * 0.2) * 0.1;
    tmpCamTarget.set(px * (isTouch ? 0.55 : 0.95), 0.25 + py * (isTouch ? 0.35 : 0.55), baseCamPos.z);
    camera.position.lerp(tmpCamTarget, 0.055);
    camera.lookAt(px * 0.18, py * 0.12, 0);

    // Dynamic warm-gold studio reflection light tracks cursor
    if (pointerActive) {
      tmpLightTarget.set(smoothCursorWorld.x * 0.85, smoothCursorWorld.y * 0.85, 4.6);
      cursorLight.position.lerp(tmpLightTarget, 0.12);
    } else {
      tmpLightTarget.set(Math.sin(elapsed * 0.4) * 4.5, 1.5 + Math.cos(elapsed * 0.3) * 1.4, 4.6);
      cursorLight.position.lerp(tmpLightTarget, 0.04);
    }

    renderer.render(scene, camera);
    rafId = requestAnimationFrame(animate);
  };

  rafId = requestAnimationFrame(animate);

  // Clean WebGL resource disposal on page unload
  window.addEventListener('pagehide', () => {
    disposed = true;
    if (rafId) cancelAnimationFrame(rafId);
    envTex.dispose();
    pmrem.dispose();
    renderer.dispose();
  });
}
