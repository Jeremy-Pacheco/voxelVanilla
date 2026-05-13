import { MeshStandardMaterial } from "three";

export type ColorOption = {
  label: string;
  value: string;
};

export class AssetManager {
  private colorOptions: ColorOption[] = [
    { label: "Cielo", value: "#6dc5ff" },
    { label: "Rojo", value: "#e85d5d" },
    { label: "Verde", value: "#7acb7a" },
    { label: "Amarillo", value: "#f0d36a" },
    { label: "Naranja", value: "#ef9c58" },
    { label: "Morado", value: "#b08ae8" },
    { label: "Rosa", value: "#e68ac1" },
    { label: "Blanco", value: "#f2f5f7" },
    { label: "Gris", value: "#9ca3af" },
    { label: "Negro", value: "#23262b" },
  ];
  private activeColor = this.colorOptions[0].value;

  getColorOptions(): ColorOption[] {
    return [...this.colorOptions];
  }

  getActiveColor(): string {
    return this.activeColor;
  }

  setActiveColor(color: string): void {
    if (this.colorOptions.some((option) => option.value === color)) {
      this.activeColor = color;
    }
  }

  createMaterial(color?: string): MeshStandardMaterial {
    return new MeshStandardMaterial({
      color: color ?? this.activeColor,
    });
  }
}
