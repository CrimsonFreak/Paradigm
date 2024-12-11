import { TacticsShip } from "./ships";
import { Cell } from "./terrain";
import { TerrainData } from "./types";

export class Grid {
  h;
  w;
  cells: Cell[];
  constructor(w: number, h: number) {
    this.w = w;
    this.h = h;
    this.cells = new Array(w * h);
    for (let i = 0; i < this.cells.length; i++) {
      this.cells[i] = new Cell();
    }
  }

  eucliDist = (x1: number, y1: number, x2: number, y2: number) =>
    Math.abs(x1 - x2) + Math.abs(y1 - y2);
  getIndex = (x: number, y: number) => x + this.w * y;
  getCoords = (i: number) => ({ x: i % this.w, y: Math.floor(i / this.w) });
  getCell = (x: number, y: number) => this.cells[x + this.w * y];
  getShip = (x: number, y: number) => this.cells[x + this.w * y].ship;
  getTerrain = (x: number, y: number) => this.cells[x + this.w * y].terrain;
  setCell = (x: number, y: number, value: Cell) =>
    (this.cells[x + this.w * y] = value);
  setShipTo = (x: number, y: number, value?: TacticsShip) =>
    (this.cells[x + this.w * y].ship = value);
  setTerrain = (x: number, y: number, value: TerrainData) =>
    (this.cells[x + this.w * y].terrain = value);
  getCellsInRange(
    x: number,
    y: number,
    range: number,
    ignoreCallback: (cell: Cell) => boolean
  ) {
    const cells: number[] = [];
    for (let i = 0; i < this.cells.length; i++) {
      const coords = this.getCoords(i);
      const eucliDist = this.eucliDist(x, y, coords.x, coords.y);
      const shouldIgnore = !!ignoreCallback && ignoreCallback(this.cells[i]);

      if (shouldIgnore || eucliDist == 0 || eucliDist > range) continue;
      else cells.push(i);
    }
    return cells;
  }
}
