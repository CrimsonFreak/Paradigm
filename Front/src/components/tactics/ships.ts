import { ShipData, Ships, TacticAction } from "./types";
import { Arrow } from "./arrow.js";
import { Grid } from "./grid.js";

export const logs: string[] = [];

export const ShipsData: Record<Ships, ShipData> = {
  [Ships.Arrow]: {
    name: "Arrow",
    ranges: {
      [TacticAction.Move]: 10,
      [TacticAction.Shoot]: 5,
      [TacticAction.Missiles]: 7,
    },
    icon: Arrow,
    health: 10,
    defense: 1,
    attack: 3,
    missiles: 5,
    evasion: 5,
  },
};

export class TacticsShip {
  x: number;
  y: number;
  grid: Grid;
  data: ShipData;
  initiative: number;
  isPlayer: boolean;
  health: number;
  name: string;
  constructor(
    startX: number,
    startY: number,
    grid: Grid,
    data: ShipData,
    isPlayer: boolean,
    name: string
  ) {
    this.name = name;
    this.isPlayer = isPlayer;
    this.x = startX;
    this.y = startY;
    this.grid = grid;
    this.data = data;
    this.health = data.health;
    this.initiative = Math.random();
    this.grid.setItemTo(startX, startY, this);
  }

  get icon() {
    return this.data.icon;
  }

  get maxHealth() {
    return this.data.health;
  }

  get ranges() {
    return this.data.ranges;
  }

  get actions(): TacticAction[] {
    return Object.values(TacticAction) as TacticAction[];
  }

  get position() {
    return {
      x: this.x,
      y: this.y,
    };
  }

  get cell() {
    return this.grid.getCell(this.x, this.y);
  }

  move(x: number, y: number) {
    this.grid.setItemTo(this.x, this.y);
    this.x = x;
    this.y = y;
    this.grid.setItemTo(x, y, this);
    logs.push(
      `${this.isPlayer ? "Your" : "Enemy"} ${this.name} moved to ${x}, ${y}`
    );
  }

  shoot(x: number, y: number) {
    const enemy = this.grid.getItem(x, y);
    logs.push(
      ` ${this.isPlayer ? "Your" : "Enemy"} ${this.name} shoots at ${x}, ${y}`
    );
    if (!enemy) return;
    else enemy.shootAt(this.data.attack);
  }

  missiles(x: number, y: number) {
    const enemy = this.grid.getItem(x, y);
    const terrain = this.grid.getTerrain(this.x, this.y);
    logs.push(
      `${this.isPlayer ? "Your" : "Enemy"} ${
        this.name
      } shoots missile at ${x}, ${y}`
    );
    if (!enemy) return;
    else enemy.shootAt(this.data.missiles + (terrain ? terrain.attack : 0));
  }

  shootAt(rawDamages: number) {
    const terrain = this.grid.getTerrain(this.x, this.y);
    if (terrain) rawDamages -= terrain.defense;
    rawDamages -= this.data.defense;
    this.health -= rawDamages;
    logs.push(
      ` ${this.isPlayer ? "Your" : "Enemy"} ${
        this.name
      } suffers ${rawDamages} damages`
    );
  }

  execute(action: TacticAction, x: number, y: number) {
    switch (action) {
      case TacticAction.Move:
        return this.move(x, y);
      case TacticAction.Shoot:
        return this.shoot(x, y);
      case TacticAction.Missiles:
        return this.missiles(x, y);
    }
  }

  AIExecute() {
    const { x, y, ranges } = this;
    const r = Math.random();
    const cellsShoot = this.grid.getCellsInRange(
      x,
      y,
      ranges[TacticAction.Shoot],
      () => false
    );
    const targetIndex = cellsShoot.find(
      (c) => this.grid.cells[c].ship?.isPlayer
    ) as number;
    if (!isNaN(targetIndex) && r < this.health / this.maxHealth) {
      const target = this.grid.cells[targetIndex].ship;
      target?.shootAt(this.data.attack);
    } else {
      const cellsMove = this.grid.getCellsInRange(
        x,
        y,
        ranges[TacticAction.Move],
        (cell) => !!cell.ship
      );
      const c = this.grid.getCoords(
        cellsMove[Math.floor(Math.random() * cellsMove.length)]
      );
      this.move(c.x, c.y);
    }
  }

  terrainDamage() {
    const terrain = this.grid.getTerrain(this.x, this.y);
    if (!terrain) return;
    if (!this.roll(terrain.skill)) this.health -= terrain.damage;
  }

  roll(threshold: number) {
    return Math.random() * 20 + 1 >= threshold;
  }
}
