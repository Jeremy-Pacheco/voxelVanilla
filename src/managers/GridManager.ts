import {
  GridHelper,
  Mesh,
  MeshBasicMaterial,
  PlaneGeometry,
  Vector3,
} from "three";
import { SceneManager } from "./SceneManager";

const MAP_SIZE = 1500;

export class GridManager {
  private readonly grid: GridHelper;
  private readonly groundPlane: Mesh;

  constructor(sceneManager: SceneManager, mapSize: number = MAP_SIZE) {
    this.grid = new GridHelper(mapSize, mapSize, 0x5f718a, 0x95abc1);
    this.grid.position.set(0.5, 0, 0.5);
    sceneManager.add(this.grid);

    const geometry = new PlaneGeometry(mapSize, mapSize);
    const material = new MeshBasicMaterial({
      color: 0xffffff,
      transparent: true,
      opacity: 0,
      depthWrite: false,
    });

    this.groundPlane = new Mesh(geometry, material);
    this.groundPlane.rotation.x = -Math.PI / 2;
    this.groundPlane.position.y = 0;
    this.groundPlane.userData.isGround = true;
    sceneManager.add(this.groundPlane);
  }

  getGroundPlane(): Mesh {
    return this.groundPlane;
  }

  snapToGrid(position: Vector3): Vector3 {
    return new Vector3(
      Math.round(position.x),
      Math.round(position.y),
      Math.round(position.z),
    );
  }
}
