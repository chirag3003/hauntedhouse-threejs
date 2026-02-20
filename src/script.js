import * as THREE from "three";
import { OrbitControls } from "three/examples/jsm/controls/OrbitControls.js";
import { Timer } from "three/addons/misc/Timer.js";
import GUI from "lil-gui";

/**
 * Base
 */
// Debug
const gui = new GUI();

// Canvas
const canvas = document.querySelector("canvas.webgl");

// Scene
const scene = new THREE.Scene();

//TEXTURES
const textureLoader = new THREE.TextureLoader();

//Floor
const floorAlphaTexture = textureLoader.load("/floor/alpha.jpg");
const floorColorTexture = textureLoader.load(
  "/floor/coast_sand_rocks_02_1k/coast_sand_rocks_02_diff_1k.jpg",
);
const floorArmTexture = textureLoader.load(
  "/floor/coast_sand_rocks_02_1k/coast_sand_rocks_02_arm_1k.jpg",
);
const floorNormalTexture = textureLoader.load(
  "/floor/coast_sand_rocks_02_1k/coast_sand_rocks_02_nor_gl_1k.jpg",
);
const floorDisplacementTexture = textureLoader.load(
  "/floor/coast_sand_rocks_02_1k/coast_sand_rocks_02_disp_1k.jpg",
);

floorColorTexture.colorSpace = THREE.SRGBColorSpace;

floorColorTexture.wrapS = THREE.RepeatWrapping;
floorColorTexture.wrapT = THREE.RepeatWrapping;
floorColorTexture.repeat.set(10, 10);

floorArmTexture.wrapS = THREE.RepeatWrapping;
floorArmTexture.wrapT = THREE.RepeatWrapping;
floorArmTexture.repeat.set(10, 10);

floorNormalTexture.wrapS = THREE.RepeatWrapping;
floorNormalTexture.wrapT = THREE.RepeatWrapping;
floorNormalTexture.repeat.set(10, 10);

floorDisplacementTexture.wrapS = THREE.RepeatWrapping;
floorDisplacementTexture.wrapT = THREE.RepeatWrapping;
floorDisplacementTexture.repeat.set(10, 10);

//Walls
const wallColorTexture = textureLoader.load("/wall/mossy_brick_diff_1k.jpg");
const wallArmTexture = textureLoader.load("/wall/mossy_brick_arm_1k.jpg");
const wallNormalTexture = textureLoader.load("/wall/mossy_brick_nor_gl_1k.jpg");

wallColorTexture.colorSpace = THREE.SRGBColorSpace;

// Roof
const roofColorTexture = textureLoader.load("/roof/grey_roof_tiles_02_diff_1k.jpg");
const roofArmTexture = textureLoader.load("/roof/grey_roof_tiles_02_arm_1k.jpg");
const roofNormalTexture = textureLoader.load("/roof/grey_roof_tiles_02_nor_gl_1k.jpg");

roofColorTexture.colorSpace = THREE.SRGBColorSpace;

roofColorTexture.wrapS = THREE.RepeatWrapping;
roofArmTexture.wrapS = THREE.RepeatWrapping;
roofNormalTexture.wrapS = THREE.RepeatWrapping;

roofColorTexture.repeat.set(3,1);
roofArmTexture.repeat.set(3,1);
roofNormalTexture.repeat.set(3,1);

// Graves
const graveColorTexture = textureLoader.load("/grave/stone_tiles_02_diff_1k.jpg");
const graveArmTexture = textureLoader.load("/grave/stone_tiles_02_arm_1k.jpg");
const graveNormalTexture = textureLoader.load("/grave/stone_tiles_02_nor_gl_1k.jpg");

graveColorTexture.colorSpace = THREE.SRGBColorSpace;

//Door
const doorAlphaTexture = textureLoader.load("/door/alpha.jpg");
const doorColorTexture = textureLoader.load("/door/color.jpg");
const doorAOTexture = textureLoader.load("/door/ao.jpg");
const doorMetalnessTexture = textureLoader.load("/door/metalness.jpg");
const doorRoughnessTexture = textureLoader.load("/door/roughness.jpg");
const doorNormalTexture = textureLoader.load("/door/normal.jpg");
const doorDisplacementTexture = textureLoader.load("/door/height.jpg");

doorColorTexture.colorSpace = THREE.SRGBColorSpace;
/**
 * House
 */
// FLOOR
const floor = new THREE.Mesh(
  new THREE.PlaneGeometry(20, 20, 100, 100),
  new THREE.MeshStandardMaterial({
    map: floorColorTexture,
    aoMap: floorArmTexture,
    metalnessMap: floorArmTexture,
    roughnessMap: floorArmTexture,
    normalMap: floorNormalTexture,
    displacementMap: floorDisplacementTexture,
    alphaMap: floorAlphaTexture,
    transparent: true,
    displacementScale: 0.3,
    displacementBias: -0.2,
  }),
);
floor.rotation.x = -Math.PI / 2;
scene.add(floor);

//HOUSE CONTAINER
const house = new THREE.Group();
scene.add(house);

// Walls
const walls = new THREE.Mesh(
  new THREE.BoxGeometry(4, 2.5, 4),
  new THREE.MeshStandardMaterial({
    color: "#ffffff",
    map: wallColorTexture,
    aoMap: wallArmTexture,
    metalnessMap: wallArmTexture,
    roughnessMap: wallArmTexture,
    normalMap: wallNormalTexture,
    alphaMap: wallColorTexture,
    // transparent: true,
    displacementScale: 0.3,
    displacementBias: -0.25,
  }),
);
walls.position.y = 2.5 / 2;
house.add(walls);

// Roof
const roof = new THREE.Mesh(
  new THREE.ConeGeometry(3.5, 1.5, 4),
  new THREE.MeshStandardMaterial({ 
    map: roofColorTexture,
    aoMap: roofArmTexture,
    metalnessMap: roofArmTexture,
    roughnessMap: roofArmTexture,
    normalMap: roofNormalTexture,
    // transparent: true,
  }),
);
roof.position.y = 2.5 + 1.5 / 2;
roof.rotation.y = Math.PI / 4;
house.add(roof);

// Door
const door = new THREE.Mesh(
  new THREE.PlaneGeometry(2.2, 2.2, 100,100),
  new THREE.MeshStandardMaterial({ 
    alphaMap: doorAlphaTexture,
    map: doorColorTexture,
    aoMap: doorAOTexture,
    metalnessMap: doorMetalnessTexture,
    roughnessMap: doorRoughnessTexture,
    normalMap: doorNormalTexture,
    displacementMap: doorDisplacementTexture,
    transparent: true,
    displacementScale: 0.15,
    displacementBias: -0.04,
  }),
);
door.position.y = 1;
door.position.z = 2 + 0.01;
house.add(door);

//Graves
const graveGeometry = new THREE.BoxGeometry(0.6, 0.8, 0.2);
const graveMaterial = new THREE.MeshStandardMaterial({ 
  map: graveColorTexture,
  aoMap: graveArmTexture,
  metalnessMap: graveArmTexture,
  roughnessMap: graveArmTexture,
  normalMap: graveNormalTexture,
});

const graves = new THREE.Group();
scene.add(graves);

for (let i = 0; i < 30; i++) {
  const angle = Math.random() * Math.PI * 2;
  const radius = Math.random() * 4 + 3;
  const x = Math.cos(angle) * radius;
  const z = Math.sin(angle) * radius;

  const grave = new THREE.Mesh(graveGeometry, graveMaterial);
  grave.position.x = x;
  grave.position.y = Math.random() * 0.4;
  grave.position.z = z;
  grave.rotation.y = (Math.random() - 0.5) * 0.4;
  grave.rotation.x = (Math.random() - 0.5) * 0.4;
  grave.rotation.z = (Math.random() - 0.5) * 0.4;
  graves.add(grave);
}

/**
 * Lights
 */
// Ambient light
const ambientLight = new THREE.AmbientLight("#86cdff", 0.25)
scene.add(ambientLight);

// Directional light
const directionalLight = new THREE.DirectionalLight("#86cdff", 1.0);
directionalLight.position.set(3, 2, -8);
scene.add(directionalLight);

/**
 * Sizes
 */
const sizes = {
  width: window.innerWidth,
  height: window.innerHeight,
};

window.addEventListener("resize", () => {
  // Update sizes
  sizes.width = window.innerWidth;
  sizes.height = window.innerHeight;

  // Update camera
  camera.aspect = sizes.width / sizes.height;
  camera.updateProjectionMatrix();

  // Update renderer
  renderer.setSize(sizes.width, sizes.height);
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
});

/**
 * Camera
 */
// Base camera
const camera = new THREE.PerspectiveCamera(
  75,
  sizes.width / sizes.height,
  0.1,
  100,
);
camera.position.x = 4;
camera.position.y = 2;
camera.position.z = 5;
scene.add(camera);

// Controls
const controls = new OrbitControls(camera, canvas);
controls.enableDamping = true;

/**
 * Renderer
 */
const renderer = new THREE.WebGLRenderer({
  canvas: canvas,
});
renderer.setSize(sizes.width, sizes.height);
renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));

/**
 * Animate
 */
const timer = new Timer();

const tick = () => {
  // Timer
  timer.update();
  const elapsedTime = timer.getElapsed();

  // Update controls
  controls.update();

  // Render
  renderer.render(scene, camera);

  // Call tick again on the next frame
  window.requestAnimationFrame(tick);
};

tick();

