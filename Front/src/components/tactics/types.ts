
export enum TacticAction {
  Move = "Move",
  Shoot = "Shoot",
  Missiles = "Missiles",
};


export enum Ships {
  Arrow,
}

export type TerrainData = {
  name: string,
  damage: number,
  skill: number,
  defense: number,
  attack: number,
  evasion: number,
  icon: any,
};

export type ShipData = {
  name: string;
  ranges: Record<TacticAction, number>;
  icon: any;
  health: number;
  defense: number;
  attack: number;
  missiles: number;
  evasion: number;
};