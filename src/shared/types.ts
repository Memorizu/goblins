import Character from '../core/Character';


export type Cell = Character | null;

export type Position = {
  row: number;
  col: number;
};

export type Stats = {
  score: number;
  misses: number;
};


export interface StatisticsData {
  score: number
  misses: number
}
