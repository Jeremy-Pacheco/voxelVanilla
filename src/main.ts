import {
  BoxGeometry,
  Color,
  DynamicDrawUsage,
  InstancedMesh,
  Matrix4,
  PerspectiveCamera,
  Raycaster,
  Vector2,
  WebGLRenderer,
} from "three";

import { AssetManager } from "./managers/AssetsManager";
import { GridManager } from "./managers/GridManager";
import { SceneManager } from "./managers/SceneManager";


const sceneManager = new SceneManager();
const assetManager = new AssetManager();
const gridManager = new GridManager(sceneManager, 1500);

const scene = sceneManager.getScene();
const colorOptions = assetManager.getColorOptions();
const raycaster = new Raycaster();

const blockGeometry = new BoxGeometry(1, 1, 1);
const blockMaterial = assetManager.createMaterial(assetManager.getActiveColor());

const maxBlocks = 1024;

const bloqueMesh = new InstancedMesh(
  blockGeometry,
  blockMaterial,
  maxBlocks,
);

bloqueMesh.instanceMatrix.setUsage(DynamicDrawUsage);

sceneManager.add(bloqueMesh);

let blockCount = 0;
let activeColor = assetManager.getActiveColor();
let isClickDown = false;

const mouse = new Vector2();

const viewport = document.getElementById(
  "viewport",
) as HTMLDivElement;

let renderer: WebGLRenderer;
let camera: PerspectiveCamera;

// Renderer
renderer = new WebGLRenderer({
  antialias: true,
});

renderer.setPixelRatio(window.devicePixelRatio);

renderer.setSize(
  viewport.clientWidth,
  viewport.clientHeight,
);

viewport.appendChild(renderer.domElement);

// Camera
camera = new PerspectiveCamera(
  75,
  viewport.clientWidth / viewport.clientHeight,
  0.1,
  1000,
);

camera.position.set(30, 30, 30);

camera.lookAt(0, 0, 0);

// Events
viewport.addEventListener(
  "pointermove",
  onMouseMove,
);

viewport.addEventListener(
  "mousedown",
  () => { isClickDown = true; },
);

viewport.addEventListener(
  "mouseup",
  () => { isClickDown = false; },
);

window.addEventListener(
  "resize",
  onWindowResize,
);

// Color buttons
createColorButtons();

// Render loop
let animationId: number;
let lastBlockTime = 0;
const blockDelay = 50; // ms entre bloques

function animate(): void {
  animationId = requestAnimationFrame(animate);

  if (isClickDown && Date.now() - lastBlockTime > blockDelay) {
    crearBloque();
    lastBlockTime = Date.now();
  }

  renderer.render(scene, camera);
}

animate();

function onMouseMove(
  event: PointerEvent,
): void {
  const rect =
    viewport.getBoundingClientRect();

  mouse.x =
    ((event.clientX - rect.left) /
      rect.width) *
      2 -
    1;

  mouse.y =
    -(
      ((event.clientY - rect.top) /
        rect.height) *
      2
    ) + 1;

  raycaster.setFromCamera(
    mouse,
    camera,
  );
}

function crearBloque(): void {
  const intersecciones =
    raycaster.intersectObjects(
      [
        gridManager.getGroundPlane(),
        bloqueMesh,
      ],
      false,
    );

  const golpea =
    intersecciones[0];

  if (
    !golpea ||
    blockCount >= maxBlocks
  ) {
    return;
  }

  let position =
    golpea.point.clone();

  if (
    golpea.object ===
    bloqueMesh
  ) {
    position.y += 1;
  }

  position =
    gridManager.snapToGrid(
      position,
    );

  const matrix =
    new Matrix4();

  matrix.setPosition(
    position,
  );

  bloqueMesh.setMatrixAt(
    blockCount,
    matrix,
  );

  const color =
    new Color(
      activeColor,
    );

  bloqueMesh.setColorAt(
    blockCount,
    color,
  );

  blockCount++;

  bloqueMesh.instanceMatrix.needsUpdate =
    true;

  if (
    bloqueMesh.instanceColor
  ) {
    bloqueMesh.instanceColor.needsUpdate =
      true;
  }

  updateBlockCount();
}

function onWindowResize(): void {
  const width =
    viewport.clientWidth;

  const height =
    viewport.clientHeight;

  camera.aspect =
    width / height;

  camera.updateProjectionMatrix();

  renderer.setSize(
    width,
    height,
  );
}

function selectColor(
  color: string,
): void {
  activeColor = color;

  assetManager.setActiveColor(
    color,
  );
}

function createColorButtons(): void {
  const container =
    document.getElementById(
      "colors",
    );

  if (!container) return;

  colorOptions.forEach(
    (option) => {
      const button =
        document.createElement(
          "button",
        );

      button.textContent =
        option.label;

      button.style.background =
        option.value;

      button.onclick =
        () =>
          selectColor(
            option.value,
          );

      container.appendChild(
        button,
      );
    },
  );
}

function updateBlockCount(): void {
  const counter =
    document.getElementById(
      "blockCount",
    );

  if (!counter) return;

  counter.textContent =
    String(blockCount);
}