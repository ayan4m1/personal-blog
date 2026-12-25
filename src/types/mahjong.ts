import type { tileTypes } from 'utils/mahjong';

export type TileType = (typeof tileTypes)[keyof typeof tileTypes];

export interface Tile {
  index: string;
  type: TileType;
  value: number;
}

export interface TilePosition {
  layer: number;
  x: number;
  y: number;
}

export type PlacedTile = Tile & TilePosition;

export type TileMatch = [PlacedTile, PlacedTile];

/** Either the tile count of each row in a layer, or a single placed tile. */
export type MahjongLayoutRow = number[] | TilePosition;

export interface TileImage {
  relativePath: string;
  publicURL: string;
}
