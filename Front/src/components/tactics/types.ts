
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
  icon: any,
  damage: number,
  skill: number,
  defense: number,
  attack: number,
  evasion: number,
};

export type ShipData = {
  name: string;
  icon: any;
  ranges: Record<TacticAction, number>;
  health: number;
  defense: number;
  attack: number;
  missiles: number;
  evasion: number;
};