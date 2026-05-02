import type { BetEvent, Market, Odd, RawBetEvent } from "../types/bulletin.types";

const mapOdd = (odd: RawBetEvent["OCG"][string]["OC"][string]): Odd => {
  return {
    id: odd.ID,
    name: odd.N,
    value: Number(odd.O),
    group: odd.G,
  };
};

const mapMarket = (market: RawBetEvent["OCG"][string]): Market => {
  return {
    id: market.ID,
    name: market.N,
    mbs: market.MBS,
    sortOrder: market.SO,
    odds: Object.keys(market.OC).map((k) => mapOdd((market.OC as any)[k])),
  };
};

export const mapBetEvent = (event: RawBetEvent): BetEvent => {
  return {
    id: event.C,
    name: event.N,
    date: event.D,
    time: event.T,
    day: event.DAY,
    leagueName: event.LN,
    markets: Object.keys(event.OCG)
      .map((k) => mapMarket((event.OCG as any)[k]))
      .sort((a, b) => a.sortOrder - b.sortOrder),
  };
};

export const mapBulletin = (data: RawBetEvent[]): BetEvent[] => {
  return data.map(mapBetEvent);
};