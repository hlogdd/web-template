export type MarketIndex = {
    code: string;
    value: number;
    change: number;
    percent: number;
    volume: number;
};

export type MarketInfo = {
  code: string;
  value: number;
  change: number;
  percent: number;
  volume: number;      // CP
  valueTraded: number; // Tỷ
  ceiling: number;
  floor: number;
  up: number;
  down: number;
  unchanged: number;
  session: string;
};
