import { AmbientLight, Color, DirectionalLight, Fog, Scene, type Object3D } from "three"

export class SceneManager {
private readonly scene: Scene

constructor() {
    this.scene = new Scene()
    this.scene.background = new Color("#c8e7ff")
    // this.scene.fog = new Fog("#c8e7ff", 20, 80)

    const ambient = new AmbientLight("#ffffff", 0.65)
    this.scene.add(ambient)

    const sun = new DirectionalLight("#fff5df", 1.1)
    sun.position.set(10, 18, 12)
    this.scene.add(sun)
}

getScene(): Scene {
    return this.scene
}

add(object: Object3D): void {
    this.scene.add(object)
  }

  remove(object: Object3D): void {
    this.scene.remove(object)
  }
}
