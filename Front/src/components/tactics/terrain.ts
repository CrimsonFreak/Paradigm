import AsteroidsIcon from "../../assets/asteroids.svg";
import { TacticsShip } from "./ships";
import { TerrainData } from "./types";

export const Terrains: Record<string, TerrainData> = {
  space: {
    name: "Space",
    damage: 0,
    skill: 0,
    defense: 0,
    attack: 0,
    evasion: 0,
    icon: null,
  },
  asteroids: {
    name: "Asteroids",
    damage: 1,
    skill: 12,
    defense: 1,
    attack: -1,
    evasion: 2,
    icon: AsteroidsIcon,
  },
};

export class Cell {
  terrain: TerrainData;
  item?: TacticsShip;

  constructor(terrain?: TerrainData) {
    if (terrain) {
      this.terrain = terrain;
    } else {
      this.terrain = Math.random() < 0.11 ? Terrains.asteroids : Terrains.space;
    }
  }

  get tooltipData() {
    return {
      "data-tooltip-id": "item-info",
      "data-tooltip-float": true,
      "data-tooltip-position-strategy": "fixed",
      "data-tooltip-content": JSON.stringify(this.terrain),
      "data-tooltip-place": "right",
      "data-tooltip-offset": "20",
    };
  }
}
