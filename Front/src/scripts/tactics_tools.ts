import { useEffect, useState } from "react"
import ArrowIcon from "../assets/arrow.jsx"
import AsteroidsIcon from "../assets/asteroids.svg"
import { ItemOnBoard, logs } from "../components/game/Game_Tactics.js"

const gameItemsData = {
  Arrow: {
    name: "Arrow",
    ranges: {
      Move: 10,
      Shoot: 5,
      Missiles: 7
    },
    icon: ArrowIcon,
    health: 10,
    defense: 1,
    attack: 3,
    missiles: 5,
    evasion: 5
  }
}

const terrainModifiers = {
  asteroids: {
    name: "Asteroids",
    damage: 1,
    skill: 12,
    defense: 1,
    attack: -1,
    evasion: 2,
    icon: AsteroidsIcon
  }
}



class GameItem {
  x;
  y;
  grid;
  data;
  constructor(startX, startY, grid, data, isPlayer) {
    this.isPlayer = isPlayer;
    this.x = startX;
    this.y = startY;
    this.grid = grid;
    this.data = data;
    this.name = data.name;
    this.ranges = data.ranges;
    this.icon = data.icon;
    this.maxHealth = data.health;
    this.health = data.health;
    this.actions = isPlayer ? ["Move", "Shoot", "Missiles"] : null;
    this.initiative = Math.random();
    this.grid.setItemTo(startX, startY, this);
    this.reactElement = () => ItemOnBoard(this);
  }

  get position() {
    return {
      x: this.x,
      y: this.y
    }
  }

  get cell() {
    return this.grid.getCell(this.x, this.y)
  }

  move(x, y) {
    this.grid.setItemTo(this.x, this.y, null);
    this.x = x;
    this.y = y;
    this.grid.setItemTo(x, y, this);
    logs.push(`${this.name} moved to ${x}, ${y}`)
  }

  shoot(x, y) {
    const enemy = this.grid.getItem(x, y);
    logs.push(`${this.name} shoots at ${x}, ${y}`);
    if (!enemy) return;
    else enemy.shootAt(this.data.attack);
  }

  missiles(x, y) {
    const enemy = this.grid.getItem(x, y);
    const terrain = this.grid.getTerrain(this.x, this.y);
    logs.push(`${this.name} shoots missile at ${x}, ${y}`);
    if (!enemy) return;
    else enemy.shootAt(this.data.missiles + (terrain ? terrain.attack : 0));
  }

  shootAt(rawDamages) {
    const terrain = this.grid.getTerrain(this.x, this.y);
    if(terrain) rawDamages -= terrain.defense;
    rawDamages -= this.data.defense;
    this.health -= rawDamages;
    logs.push(`${this.name} suffers ${rawDamages} damages`);
    if (this.health <= 0) this.reactElement = () => { }
    
  }

  execute(action, x, y) {
    switch (action) {
      case "Move": return this.move(x, y);
      case "Shoot": return this.shoot(x, y);
      case "Missiles": return this.missiles(x, y);
    }
  }

  AIExecute() {
    const { x, y, ranges } = this;
    const r = Math.random();
    const cellsShoot = this.grid.getCellsInRange(x, y, ranges.Shoot, () => false);
    const targetIndex = cellsShoot.find(c => this.grid.cells[c].item?.isPlayer);
    if (!isNaN(targetIndex) && r < this.health / this.maxHealth) {
      const target = this.grid.cells[targetIndex].item;
      target.shootAt(this.data.attack);
    }
    else {
      const cellsMove = this.grid.getCellsInRange(x, y, ranges.Move, cell => cell.item);
      const c = this.grid.getCoords(cellsMove[Math.floor(Math.random() * cellsMove.length)]);
      this.move(c.x, c.y)
    }
  }

  terrainDamage() {
    const terrain = this.grid.getTerrain(this.x, this.y);
    if(!terrain) return;
    if(!this.roll(terrain.skill)) this.health -= terrain.damage;
  }

  roll(threshold) {
    return Math.random() * 20 + 1 >= threshold;
  }
}

class Grid {
  h;
  w;
  cells;
  constructor(w, h) {
    this.w = w;
    this.h = h;
    this.cells = new Array(w * h);
    for (let i = 0; i < this.cells.length; i++) {
      this.cells[i] = {
        terrain: Math.random() < 0.11 ? terrainModifiers.asteroids : null,
        item: null
      }
    }
  }

  eucliDist = (x1, y1, x2, y2) => Math.abs(x1 - x2) + Math.abs(y1 - y2);
  getIndex = (x, y) => x + this.w * y;
  getCoords = (i) => ({ x: i % this.w, y: Math.floor(i / this.w) });
  getCell = (x, y) => this.cells[x + this.w * y];
  getItem = (x, y) => this.cells[x + this.w * y].item;
  getTerrain = (x, y) => this.cells[x + this.w * y].terrain;
  setCell = (x, y, value) => this.cells[x + this.w * y] = value;
  setItemTo = (x, y, value) => this.cells[x + this.w * y].item = value?.health > 0 ? value : null;
  setTerrain = (x, y, value) => this.cells[x + this.w * y].terrain = value;
  getCellsInRange(x, y, range, ignoreCallback) {
    const cells = [];
    for (let i = 0; i < this.cells.length; i++) {
      const nextCoords = this.getCoords(i);
      const eucDist = this.eucliDist(x, y, nextCoords.x, nextCoords.y);
      if (!!ignoreCallback && !ignoreCallback(this.cells[i]) && eucDist <= range) cells.push(i);
    }
    return cells;
  }
}

export default Grid;
export { gameItemsData, GameItem }