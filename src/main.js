import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import { actorPositions, grassTufts } from './sceneDetails.js';
import './style.css';

const app = document.querySelector('#app');

const scene = new THREE.Scene();
scene.background = new THREE.Color(0x87ceeb);
scene.fog = new THREE.Fog(0x87ceeb, 18, 42);

const camera = new THREE.PerspectiveCamera(
  45,
  window.innerWidth / window.innerHeight,
  0.1,
  100
);
camera.position.set(10, 8, 12);

const renderer = new THREE.WebGLRenderer({ antialias: true });
renderer.setSize(window.innerWidth, window.innerHeight);
renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
renderer.shadowMap.enabled = true;
renderer.outputColorSpace = THREE.SRGBColorSpace;
app.appendChild(renderer.domElement);

const controls = new OrbitControls(camera, renderer.domElement);
controls.enableDamping = true;
controls.target.set(0, 1.2, 0);
controls.maxPolarAngle = Math.PI * 0.48;
controls.minDistance = 8;
controls.maxDistance = 24;

const group = new THREE.Group();
scene.add(group);

function material(color, roughness = 0.8) {
  return new THREE.MeshStandardMaterial({
    color,
    roughness,
    flatShading: true,
  });
}

const island = new THREE.Mesh(
  new THREE.CylinderGeometry(6.2, 3.8, 2.4, 9),
  material(0x8b5a3c)
);
island.position.y = -0.8;
island.castShadow = true;
island.receiveShadow = true;
group.add(island);

const grass = new THREE.Mesh(
  new THREE.CylinderGeometry(6.25, 5.8, 0.35, 9),
  material(0x65a30d)
);
grass.position.y = 0.55;
grass.castShadow = true;
grass.receiveShadow = true;
group.add(grass);

const beach = new THREE.Mesh(
  new THREE.CylinderGeometry(3.7, 3.7, 0.12, 12),
  material(0xe6c76a)
);
beach.position.set(-2.7, 0.78, 1.4);
beach.rotation.y = 0.4;
beach.receiveShadow = true;
group.add(beach);

const lake = new THREE.Mesh(
  new THREE.CylinderGeometry(2.15, 2.15, 0.08, 12),
  new THREE.MeshStandardMaterial({
    color: 0x38bdf8,
    roughness: 0.15,
    metalness: 0.15,
    transparent: true,
    opacity: 0.82,
    flatShading: true,
  })
);
lake.position.set(-2.7, 0.88, 1.4);
lake.receiveShadow = true;
group.add(lake);

function createMountain(x, z, height, radius, color) {
  const mountain = new THREE.Mesh(
    new THREE.ConeGeometry(radius, height, 7),
    material(color)
  );
  mountain.position.set(x, 0.7 + height / 2, z);
  mountain.rotation.y = Math.random() * Math.PI;
  mountain.castShadow = true;
  mountain.receiveShadow = true;
  group.add(mountain);

  const snow = new THREE.Mesh(
    new THREE.ConeGeometry(radius * 0.38, height * 0.28, 7),
    material(0xf8fafc)
  );
  snow.position.set(x, 0.7 + height - height * 0.14, z);
  snow.rotation.y = mountain.rotation.y;
  snow.castShadow = true;
  group.add(snow);
}

createMountain(2.9, -2.1, 4.8, 2.2, 0x64748b);
createMountain(4.2, 0.2, 3.5, 1.7, 0x78716c);
createMountain(1.1, -3.7, 3.1, 1.5, 0x57534e);

function createTree(x, z, scale = 1) {
  const tree = new THREE.Group();

  const trunk = new THREE.Mesh(
    new THREE.CylinderGeometry(0.11 * scale, 0.16 * scale, 1.1 * scale, 7),
    material(0x78350f)
  );
  trunk.position.y = 1.25 * scale;
  trunk.castShadow = true;
  tree.add(trunk);

  const lower = new THREE.Mesh(
    new THREE.ConeGeometry(0.75 * scale, 1.45 * scale, 7),
    material(0x15803d)
  );
  lower.position.y = 2.05 * scale;
  lower.castShadow = true;
  tree.add(lower);

  const upper = new THREE.Mesh(
    new THREE.ConeGeometry(0.52 * scale, 1.15 * scale, 7),
    material(0x22c55e)
  );
  upper.position.y = 2.85 * scale;
  upper.castShadow = true;
  tree.add(upper);

  tree.position.set(x, 0.2, z);
  group.add(tree);
}

createTree(3.7, 2.8, 1);
createTree(4.7, 2.0, 0.75);
createTree(4.8, 3.5, 0.85);
createTree(-0.5, 4.2, 0.7);
createTree(5.0, -1.1, 0.8);

function createRock(x, z, scale = 1) {
  const rock = new THREE.Mesh(
    new THREE.DodecahedronGeometry(0.38 * scale, 0),
    material(0x94a3b8)
  );
  rock.position.set(x, 0.95, z);
  rock.rotation.set(Math.random(), Math.random(), Math.random());
  rock.scale.y = 0.7;
  rock.castShadow = true;
  group.add(rock);
}

createRock(-4.4, -1.5, 1.1);
createRock(-0.8, 2.5, 0.65);
createRock(3.4, 3.8, 0.55);
createRock(4.8, -1.6, 0.8);

const grassBlades = [];

function createGrassTuft(x, z, scale, index) {
  const tuft = new THREE.Group();

  for (const [offsetX, offsetZ, lean] of [
    [-0.1, 0, -0.25],
    [0.08, 0.04, 0.2],
    [0, -0.08, 0.05],
  ]) {
    const blade = new THREE.Mesh(
      new THREE.ConeGeometry(0.07 * scale, 0.48 * scale, 4),
      material(index % 2 === 0 ? 0x4d7c0f : 0x3f6212)
    );
    blade.position.set(offsetX * scale, 0.22 * scale, offsetZ * scale);
    blade.rotation.z = lean;
    tuft.add(blade);
  }

  tuft.position.set(x, 0.72, z);
  group.add(tuft);
  grassBlades.push({ tuft, index });
}

grassTufts.forEach(([x, z, scale], index) =>
  createGrassTuft(x, z, scale, index)
);

function createExplorer() {
  const explorer = new THREE.Group();
  const shirtMaterial = material(0x2563eb);
  const skinMaterial = material(0xf1c27d);
  const darkMaterial = material(0x1f2937);

  const torso = new THREE.Mesh(
    new THREE.CylinderGeometry(0.16, 0.22, 0.62, 6),
    shirtMaterial
  );
  torso.position.y = 0.88;
  explorer.add(torso);

  const head = new THREE.Mesh(
    new THREE.IcosahedronGeometry(0.21, 0),
    skinMaterial
  );
  head.position.y = 1.38;
  explorer.add(head);

  for (const side of [-1, 1]) {
    const leg = new THREE.Mesh(
      new THREE.CylinderGeometry(0.065, 0.075, 0.4, 5),
      darkMaterial
    );
    leg.position.set(side * 0.12, 0.25, 0);
    explorer.add(leg);
  }

  const wavingArm = new THREE.Group();
  wavingArm.position.set(0.18, 1.12, 0);
  const arm = new THREE.Mesh(
    new THREE.CylinderGeometry(0.055, 0.07, 0.42, 5),
    skinMaterial
  );
  arm.position.set(0.1, -0.17, 0);
  arm.rotation.z = -0.5;
  wavingArm.add(arm);
  const hand = new THREE.Mesh(
    new THREE.IcosahedronGeometry(0.075, 0),
    skinMaterial
  );
  hand.position.set(0.2, -0.36, 0);
  wavingArm.add(hand);
  explorer.add(wavingArm);

  const otherArm = new THREE.Mesh(
    new THREE.CylinderGeometry(0.055, 0.07, 0.42, 5),
    skinMaterial
  );
  otherArm.position.set(-0.25, 0.91, 0);
  otherArm.rotation.z = 0.65;
  explorer.add(otherArm);

  explorer.position.set(...actorPositions.explorer);
  group.add(explorer);
  return { explorer, wavingArm };
}

const explorer = createExplorer();

function createSheep() {
  const sheep = new THREE.Group();
  const wool = material(0xf8fafc);
  const face = material(0x4b5563);
  const legs = material(0x374151);

  const body = new THREE.Mesh(
    new THREE.DodecahedronGeometry(0.48, 0),
    wool
  );
  body.position.y = 0.5;
  body.scale.set(1.15, 0.8, 0.8);
  sheep.add(body);

  const head = new THREE.Group();
  head.position.set(0.42, 0.62, 0);
  const headShape = new THREE.Mesh(
    new THREE.IcosahedronGeometry(0.25, 0),
    face
  );
  headShape.scale.set(1.15, 0.9, 0.9);
  head.add(headShape);
  for (const side of [-1, 1]) {
    const eye = new THREE.Mesh(
      new THREE.SphereGeometry(0.035, 5, 4),
      material(0x111827)
    );
    eye.position.set(0.18, 0.08, side * 0.12);
    head.add(eye);
  }
  sheep.add(head);

  for (const side of [-1, 1]) {
    for (const front of [-1, 1]) {
      const leg = new THREE.Mesh(
        new THREE.CylinderGeometry(0.045, 0.055, 0.32, 5),
        legs
      );
      leg.position.set(front * 0.28, 0.16, side * 0.2);
      sheep.add(leg);
    }
  }

  sheep.position.set(...actorPositions.sheep);
  group.add(sheep);
  return { sheep, head };
}

const sheep = createSheep();

function createRabbit() {
  const rabbit = new THREE.Group();
  const fur = material(0xd6d3d1);
  const pink = material(0xf9a8d4);

  const body = new THREE.Mesh(
    new THREE.DodecahedronGeometry(0.32, 0),
    fur
  );
  body.position.set(-0.06, 0.35, 0);
  body.scale.set(1.25, 0.85, 0.85);
  rabbit.add(body);

  const head = new THREE.Mesh(
    new THREE.IcosahedronGeometry(0.22, 0),
    fur
  );
  head.position.set(0.24, 0.64, 0);
  rabbit.add(head);
  for (const side of [-1, 1]) {
    const eye = new THREE.Mesh(
      new THREE.SphereGeometry(0.025, 5, 4),
      material(0x1f2937)
    );
    eye.position.set(0.15, 0.04, side * 0.1);
    head.add(eye);
  }

  for (const side of [-1, 1]) {
    const ear = new THREE.Mesh(
      new THREE.SphereGeometry(1, 6, 5),
      fur
    );
    ear.position.set(0.2, 0.98, side * 0.1);
    ear.scale.set(0.09, 0.3, 0.09);
    rabbit.add(ear);

    const innerEar = new THREE.Mesh(
      new THREE.SphereGeometry(1, 5, 4),
      pink
    );
    innerEar.position.set(0.25, 0.99, side * 0.1);
    innerEar.scale.set(0.035, 0.2, 0.035);
    rabbit.add(innerEar);

    const foot = new THREE.Mesh(
      new THREE.SphereGeometry(0.14, 6, 5),
      fur
    );
    foot.position.set(0.1, 0.1, side * 0.16);
    rabbit.add(foot);
  }

  const tail = new THREE.Mesh(
    new THREE.IcosahedronGeometry(0.11, 0),
    material(0xffffff)
  );
  tail.position.set(-0.4, 0.42, 0);
  rabbit.add(tail);

  rabbit.position.set(...actorPositions.rabbit);
  group.add(rabbit);
  return rabbit;
}

const rabbit = createRabbit();

const clouds = [];

function createCloud(x, y, z, scale = 1) {
  const cloud = new THREE.Group();
  const cloudMaterial = material(0xffffff);

  for (const offset of [
    [-0.8, 0, 0],
    [0, 0.15, 0],
    [0.8, -0.05, 0],
  ]) {
    const puff = new THREE.Mesh(
      new THREE.DodecahedronGeometry(0.65 * scale, 1),
      cloudMaterial
    );
    puff.position.set(offset[0] * scale, offset[1] * scale, offset[2]);
    puff.castShadow = true;
    cloud.add(puff);
  }

  cloud.position.set(x, y, z);
  scene.add(cloud);
  clouds.push(cloud);
}

createCloud(-8, 7, -5, 1.2);
createCloud(8, 9, -8, 0.9);
createCloud(5, 6.5, 7, 0.7);

const ambientLight = new THREE.HemisphereLight(0xffffff, 0x334155, 2);
scene.add(ambientLight);

const directionalLight = new THREE.DirectionalLight(0xfff7ed, 3.5);
directionalLight.position.set(-6, 12, 8);
directionalLight.castShadow = true;
directionalLight.shadow.mapSize.set(2048, 2048);
directionalLight.shadow.camera.left = -10;
directionalLight.shadow.camera.right = 10;
directionalLight.shadow.camera.top = 10;
directionalLight.shadow.camera.bottom = -10;
scene.add(directionalLight);

const islandGlow = new THREE.PointLight(0x38bdf8, 18, 12);
islandGlow.position.set(-2.7, -1.2, 1.4);
scene.add(islandGlow);

const clock = new THREE.Clock();

function animate() {
  const elapsed = clock.getElapsedTime();

  group.position.y = Math.sin(elapsed * 0.7) * 0.12;
  group.rotation.y = elapsed * 0.15;
  lake.material.opacity = 0.78 + Math.sin(elapsed * 1.5) * 0.05;
  lake.rotation.y = elapsed * 0.05;

  explorer.explorer.position.y =
    actorPositions.explorer[1] + Math.sin(elapsed * 2) * 0.025;
  explorer.wavingArm.rotation.z = 0.8 + Math.sin(elapsed * 4) * 0.35;
  sheep.head.rotation.z = 0.12 + Math.sin(elapsed * 1.4) * 0.12;
  rabbit.position.y =
    actorPositions.rabbit[1] + Math.max(0, Math.sin(elapsed * 2.2)) * 0.22;

  grassBlades.forEach(({ tuft, index }) => {
    tuft.rotation.z = Math.sin(elapsed * 1.8 + index) * 0.1;
  });

  clouds.forEach((cloud, index) => {
    cloud.position.x += Math.sin(elapsed * 0.25 + index) * 0.002;
  });

  islandGlow.intensity = 16 + Math.sin(elapsed * 2) * 3;

  controls.update();
  renderer.render(scene, camera);
}

renderer.setAnimationLoop(animate);

window.addEventListener('resize', () => {
  camera.aspect = window.innerWidth / window.innerHeight;
  camera.updateProjectionMatrix();
  renderer.setSize(window.innerWidth, window.innerHeight);
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
});
