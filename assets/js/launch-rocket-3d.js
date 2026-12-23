/**
 * DSYNZ — Brand wireframe growth-loop knot (growth-loop section visual)
 */
import * as THREE from '../vendor/three/three.module.js';

const BRAND = 0x7c3aed;

function buildGrowthLoopKnot() {
  const disposables = [];
  const knotRoot = new THREE.Group();

  const geometry = new THREE.TorusKnotGeometry(0.86, 0.24, 14, 3, 2, 3);
  const edges = new THREE.EdgesGeometry(geometry, 32);

  const lineMat = new THREE.LineBasicMaterial({
    color: BRAND,
    transparent: true,
    opacity: 0.9,
  });
  const lines = new THREE.LineSegments(edges, lineMat);
  knotRoot.add(lines);

  disposables.push({
    geometry,
    edges,
    materials: [lineMat],
  });

  const group = new THREE.Group();
  group.add(knotRoot);
  group.scale.setScalar(1.12);

  return { group, mesh: knotRoot, disposables };
}

function frameVisual(camera, object, padding = 1.12) {
  const box = new THREE.Box3().setFromObject(object);
  const center = new THREE.Vector3();
  const size = new THREE.Vector3();
  box.getCenter(center);
  box.getSize(size);

  const maxDim = Math.max(size.x, size.y, size.z);
  const fovRad = (camera.fov * Math.PI) / 180;
  const distance = (maxDim / 2 / Math.tan(fovRad / 2)) * padding;

  camera.position.set(
    center.x + distance * 0.42,
    center.y + distance * 0.22,
    center.z + distance * 0.78,
  );
  camera.lookAt(center);
  camera.updateProjectionMatrix();
}

function disposeVisualParts(parts) {
  parts?.disposables?.forEach(({ geometry, edges, materials }) => {
    geometry?.dispose();
    edges?.dispose();
    materials?.forEach((m) => m.dispose());
  });
}

export function setupLaunchRocket({ root, section, prefersReducedMotion = false }) {
  const canvasHost = root.querySelector('[data-launch-rocket-canvas]');
  const stack = root.querySelector('.launch-rocket-stack');
  if (!canvasHost || !stack || !section) return null;

  root.classList.add('is-ready');

  let renderer;
  let scene;
  let camera;
  let visualGroup;
  let visualParts;
  let frameId = 0;
  let running = false;
  let resizeObserver;
  let clock = new THREE.Clock();

  const disposeGL = () => {
    running = false;
    cancelAnimationFrame(frameId);

    disposeVisualParts(visualParts);

    renderer?.dispose();
    canvasHost.replaceChildren();
    renderer = null;
    scene = null;
    camera = null;
    visualGroup = null;
    visualParts = null;
  };

  const dispose = () => {
    disposeGL();
    resizeObserver?.disconnect();
  };

  const getSize = () => {
    const rect = canvasHost.getBoundingClientRect();
    return {
      width: Math.max(1, Math.floor(rect.width)),
      height: Math.max(1, Math.floor(rect.height)),
    };
  };

  const build = () => {
    disposeGL();

    const { width, height } = getSize();
    if (width < 24 || height < 24) return;

    scene = new THREE.Scene();
    camera = new THREE.PerspectiveCamera(30, width / height, 0.1, 40);

    renderer = new THREE.WebGLRenderer({
      antialias: true,
      alpha: true,
      powerPreference: 'high-performance',
    });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setSize(width, height, false);
    renderer.setClearColor(0x000000, 0);
    canvasHost.appendChild(renderer.domElement);

    visualParts = buildGrowthLoopKnot();
    visualGroup = visualParts.group;
    scene.add(visualGroup);
    frameVisual(camera, visualGroup);

    running = true;
    clock.start();
    tick();
  };

  const tick = () => {
    if (!running || !renderer) return;

    const elapsed = clock.getElapsedTime();

    if (visualGroup && !prefersReducedMotion) {
      visualGroup.rotation.y = elapsed * 0.35;
      visualGroup.rotation.x = Math.sin(elapsed * 0.7) * 0.08;
    }

    renderer.render(scene, camera);
    frameId = requestAnimationFrame(tick);
  };

  resizeObserver = new ResizeObserver(() => {
    if (!renderer) {
      build();
      return;
    }
    const { width, height } = getSize();
    camera.aspect = width / height;
    camera.updateProjectionMatrix();
    renderer.setSize(width, height, false);
    if (visualGroup) frameVisual(camera, visualGroup);
  });

  resizeObserver.observe(canvasHost);
  build();

  return dispose;
}

export function initLaunchRocket3D() {
  const root = document.querySelector('[data-launch-rocket]');
  const section = document.querySelector('#growth-loop');
  if (!root || !section) return null;

  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  return setupLaunchRocket({ root, section, prefersReducedMotion });
}
