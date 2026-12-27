import {
  WebGLRenderer,
  Scene,
  PerspectiveCamera,
  Group,
  Mesh,
  MeshPhongMaterial,
  TorusGeometry,
  SphereGeometry,
  CylinderGeometry,
  Shape,
  Path,
  ExtrudeGeometry,
  HemisphereLight,
  DirectionalLight,
  Vector3,
} from 'three';

// A bevelled red ring, porcelain insert and polished black centre match the supplied mark.
export function createEmblem(canvas) {
  const context = canvas.getContext('webgl2', {
    alpha: true,
    antialias: true,
    powerPreference: 'low-power',
  });
  if (!context) return null;
  const renderer = new WebGLRenderer({ canvas, context, alpha: true, antialias: true });
  renderer.setClearColor(0, 0);
  const scene = new Scene();
  const camera = new PerspectiveCamera(38, 1, 0.1, 25);
  camera.position.set(0, 0, 6.05);
  const body = new Group();
  scene.add(body);
  const add = (parent, geom, mat) => {
    const mesh = new Mesh(geom, mat);
    parent.add(mesh);
    return mesh;
  };
  const lacquer = new MeshPhongMaterial({ color: 0xdb1006, specular: 0xff8572, shininess: 65 });
  const shape = new Shape();
  shape.absarc(0, 0, 0.966, 0, Math.PI * 2, false);
  const hole = new Path();
  hole.absarc(0, 0, 0.764, 0, Math.PI * 2, true);
  shape.holes.push(hole);
  const ring = new ExtrudeGeometry(shape, {
    depth: 0.164,
    curveSegments: 76,
    bevelSize: 0.043,
    bevelThickness: 0.055,
    bevelSegments: 6,
  });
  ring.center();
  add(body, ring, lacquer);
  const porcelain = new MeshPhongMaterial({ color: 0xfffcf3, shininess: 52, specular: 0x858585 });
  add(body, new CylinderGeometry(0.735, 0.735, 0.15, 128), porcelain).rotation.x = Math.PI / 2;
  const core = add(
    body,
    new SphereGeometry(0.366, 64, 40),
    new MeshPhongMaterial({ color: 0x040303, specular: 0xeaeaea, shininess: 87 }),
  );
  core.scale.z = 0.72;
  // Each value selects a narrow brass inlay in the corresponding part of the mark.
  const brass = new MeshPhongMaterial({ color: 0xe5922c, specular: 0xffedc6, shininess: 72 });
  const details = [
    [1.033, 0],
    [0.694, 0.078],
    [0.359, 0.09],
  ].map(([radius, z]) => {
    const detail = new Group();
    body.add(detail);
    for (const side of z === 0 ? [1] : [1, -1]) {
      const edge = add(detail, new TorusGeometry(radius, 0.011, 10, 144), brass);
      edge.position.z = z * side;
    }
    detail.visible = false;
    return detail;
  });
  let selected = null,
    accentTime = 0;
  // Both faces have a fine outer gold edge.
  for (const side of [1, -1]) {
    const rim = add(body, new TorusGeometry(1.008, 0.008, 10, 144), brass);
    rim.position.z = side * 0.071;
  }
  scene.add(new HemisphereLight(0xfff7ed, 0xc2c6d4, 1.72));
  function light(color, strength, x, y, z) {
    const key = new DirectionalLight(color, strength);
    key.position.copy(new Vector3(x, y, z));
    scene.add(key);
  }
  light(0xfff5ee, 2.45, -3.8, 5, 4.8);
  light(0xffb987, 2.3, 3, -2, -3.6);
  light(0xe3ecff, 0.24, 4, 1, 3);

  const resize = () => {
    const size = canvas.getBoundingClientRect();
    if (!size.width || !size.height) return;
    renderer.setPixelRatio(Math.min(1.65, devicePixelRatio || 1));
    renderer.setSize(size.width, size.height, false);
    camera.aspect = size.width / size.height;
    camera.updateProjectionMatrix();
    renderer.render(scene, camera);
  };
  const observer = new ResizeObserver(resize);
  observer.observe(canvas);
  resize();

  let frame = 0,
    last = 0,
    t = 0,
    turn = 0,
    goal = 0,
    dx = 0,
    dy = 0,
    targetX = 0,
    targetY = 0,
    playing = false;
  function animate(now) {
    if (!playing) return;
    frame = requestAnimationFrame(animate);
    const elapsed = now - last;
    if (elapsed < 30) return;
    last = now;
    const dt = Math.min(0.065, elapsed / 1000);
    t += dt;
    const mix = 1 - Math.exp(-6 * dt);
    dx += (targetX - dx) * mix;
    dy += (targetY - dy) * mix;
    turn += (goal - turn) * (1 - Math.exp(-2.3 * dt));
    const phase = (t % 14) / 14;
    const fraction = Math.min(1, Math.max(0, (phase - 0.74) / 0.2));
    const roll = fraction * fraction * (3 - 2 * fraction) * 2 * Math.PI;
    body.rotation.set(
      0.16 * Math.sin(t * 0.86) + dy * 0.65,
      0.36 * Math.sin(t * 0.64 + 0.5) + dx * 0.88 + roll + turn,
      0.08 * Math.cos(t * 0.55),
    );
    body.position.y = 0.046 * Math.sin(t * 1.3);
    accentTime += dt;
    if (selected !== null) {
      const lift = Math.sin(Math.min(1, accentTime / 1.35) * Math.PI);
      details[selected].scale.setScalar(1 + 0.027 * lift);
      brass.emissive.setRGB(0.12 + 0.36 * lift, 0.048 + 0.17 * lift, 0.004);
    }
    renderer.render(scene, camera);
  }
  function play(active) {
    if (active === playing) return;
    playing = active;
    if (active) {
      last = performance.now();
      frame = requestAnimationFrame(animate);
    } else cancelAnimationFrame(frame);
  }
  return {
    play,
    aim(x, y) {
      targetX = x;
      targetY = y;
    },
    highlight(index) {
      selected = index;
      accentTime = 0;
      details.forEach((part, i) => {
        part.visible = index === i;
      });
    },
    spin() {
      goal += 2 * Math.PI;
    },
    dispose() {
      play(false);
      observer.disconnect();
      scene.traverse((node) => {
        if (node.isMesh) {
          node.geometry.dispose();
          node.material.dispose();
        }
      });
      renderer.dispose();
    },
  };
}
