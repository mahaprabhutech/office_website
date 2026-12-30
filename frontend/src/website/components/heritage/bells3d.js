import {
  DirectionalLight,
  Group,
  HemisphereLight,
  LatheGeometry,
  Mesh,
  MeshPhongMaterial,
  OrthographicCamera,
  Scene,
  SphereGeometry,
  TorusGeometry,
  Vector2,
  WebGLRenderer,
} from 'three';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';

// Two hanging brass ghantas. The lip, hollow inner wall and shoulder are part
// of one turned profile. In each assembly the clapper has its own pivot.
export function createBells(canvas) {
  const context = canvas.getContext('webgl2', {
    alpha: true,
    antialias: true,
    powerPreference: 'low-power',
  });
  if (!context) return null;
  const renderer = new WebGLRenderer({ context, canvas, alpha: true, antialias: true });
  renderer.setSize(288, 384, false);
  const scene = new Scene();
  const camera = new OrthographicCamera(-1.5, 1.5, 0, -4, 0.1, 24);
  camera.position.z = 8;
  const materials = [
    new MeshPhongMaterial({ color: 0xe69a30, specular: 0xffedb6, shininess: 38 }),
    new MeshPhongMaterial({ color: 0xffce67, specular: 0xfff6c5, shininess: 46 }),
    new MeshPhongMaterial({ color: 0x883212, specular: 0xe38216, shininess: 32 }),
    new MeshPhongMaterial({ color: 0xaa160a, specular: 0xffb379, shininess: 46 }),
  ];
  const profile = [
    [0, 0.39],
    [0.18, 0.37],
    [0.31, 0.23],
    [0.37, -0.15],
    [0.48, -0.36],
    [0.56, -0.4],
    [0.57, -0.47],
    [0.52, -0.51],
    [0.48, -0.45],
    [0.37, -0.36],
    [0.29, -0.15],
    [0.22, 0.11],
    [0, 0.22],
  ];
  const shell = new LatheGeometry(
    profile.reverse().map((pt) => new Vector2(...pt)),
    48,
  );
  const bead = new SphereGeometry(1, 16, 10);
  const link = new TorusGeometry(0.069, 0.019, 7, 16);
  const ring = new TorusGeometry(1, 0.065, 8, 48);
  const mesh = (parent, geometry, material, x, y, z = 0) => {
    const obj = new Mesh(geometry, materials[material]);
    obj.position.set(x, y, z);
    parent.add(obj);
    return obj;
  };
  // Batch static beads, rings and chain links per material, keeping the
  // independently moving bell and clapper pivots separate.
  const batches = [];
  function batch(parent) {
    for (const mat of materials) {
      const parts = parent.children.filter((child) => child.material === mat);
      if (parts.length < 2) continue;
      const pieces = parts.map((part) => {
        part.updateMatrix();
        return part.geometry.clone().applyMatrix4(part.matrix);
      });
      const geometry = mergeGeometries(pieces);
      pieces.forEach((part) => part.dispose());
      if (!geometry) continue;
      parent.remove(...parts);
      parent.add(new Mesh(geometry, mat));
      batches.push(geometry);
    }
  }
  const assembly = (x, length, scale) => {
    const pivot = new Group();
    scene.add(pivot);
    pivot.position.set(x, 0.07, 0);
    const chain = length - 0.52 * scale;
    const count = Math.ceil(chain / 0.15);
    for (let i = 0; i < count; ++i) {
      const loop = mesh(pivot, link, 1, 0, (-(i + 0.5) * chain) / count);
      loop.scale.y = 1.55;
      loop.rotation.y = i % 2 ? 1.15 : 0;
    }
    const bell = new Group();
    pivot.add(bell);
    bell.position.y = -length;
    bell.scale.setScalar(scale);
    mesh(bell, shell, 0, 0, 0);
    for (const [radius, y, mat] of [
      [0.558, -0.45, 1],
      [0.49, -0.36, 2],
      [0.433, -0.27, 1],
      [0.36, -0.045, 2],
      [0.35, 0.025, 1],
      [0.3, 0.216, 1],
    ]) {
      const rim = mesh(bell, ring, mat, 0, y);
      rim.scale.setScalar(radius);
      rim.rotation.x = Math.PI / 2;
    }
    mesh(bell, bead, 1, 0, 0.37).scale.set(0.21, 0.095, 0.21);
    mesh(bell, bead, 3, 0, 0.48).scale.setScalar(0.112);
    mesh(bell, link, 0, 0, 0.604).scale.setScalar(1.32);
    for (let i = 0; i < 16; i++) {
      const a = (Math.PI * 2 * i) / 16;
      mesh(bell, bead, 1, 0.37 * Math.cos(a), -0.135, 0.37 * Math.sin(a)).scale.set(
        0.034,
        0.052,
        0.034,
      );
    }
    const clapper = new Group();
    bell.add(clapper);
    mesh(clapper, bead, 2, 0, -0.32).scale.set(0.05, 0.33, 0.05);
    mesh(clapper, bead, 1, 0, -0.6).scale.setScalar(0.106);
    batch(bell);
    batch(pivot);
    return { pivot, bell, clapper };
  };
  const pair = [assembly(-0.63, 2.04, 0.74), assembly(0.56, 3.11, 1)];
  scene.add(new HemisphereLight(0xffefc5, 0xb76029, 1.22));
  const key = new DirectionalLight(0xfff9d4, 2.4);
  key.position.set(-4, 2, 3);
  const edge = new DirectionalLight(0xffc979, 2.1);
  edge.position.set(4, 1, -1.5);
  scene.add(key, edge);

  let frame,
    previous = 0,
    elapsed = 0;
  function tick(now) {
    frame = requestAnimationFrame(tick);
    if (now - previous < 32) return;
    elapsed += Math.min(now - previous, 60) / 1000;
    previous = now;
    pair.forEach(({ pivot, bell, clapper }, i) => {
      const a = elapsed * (i ? 1.93 : 2.36) + (i ? 0 : 1.3);
      pivot.rotation.z = 0.084 * Math.sin(a);
      pivot.rotation.x = 0.047 * Math.sin(a + 0.56);
      bell.rotation.x = -0.23 + Math.cos(a) * 0.055;
      clapper.rotation.z = 0.14 * Math.sin(a - 0.9);
    });
    key.position.x = -3.5 + Math.sin(elapsed * 1.3);
    renderer.render(scene, camera);
  }
  return {
    play(enabled) {
      cancelAnimationFrame(frame);
      if (enabled) frame = requestAnimationFrame(tick);
    },
    dispose() {
      cancelAnimationFrame(frame);
      for (const item of [shell, link, bead, ring, ...batches, ...materials]) item.dispose();
      renderer.dispose();
    },
  };
}
