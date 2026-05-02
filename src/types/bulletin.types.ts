export type RawBetEvent = {
  C: string;
  N: string;
  D: string;
  T: string;
  DAY: string;
  LN: string;
  OCG: Record<string, RawMarket>;
};

export type RawMarket = {
  ID: string;
  N: string;
  MBS: string;
  SO: number;
  OC: Record<string, RawOdd>;
};

export type RawOdd = {
  ID: string;
  O: string;
  N: string;
  MBS: string;
  G: string;
};

export type BetEvent = {
  id: string;
  name: string;
  date: string;
  time: string;
  day: string;
  leagueName: string;
  markets: Market[];
};

export type Market = {
  id: string;
  name: string;
  mbs: string;
  sortOrder: number;
  odds: Odd[];
};

export type Odd = {
  id: string;
  name: string;
  value: number;
  group: string;
};

export type BetSelection = {
  eventId: string;
  eventName: string;
  marketId: string;
  marketName: string;
  oddId: string;
  oddLabel: string;
  oddValue: number;
};