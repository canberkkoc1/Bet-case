import React from "react";
import { BetEvent, Market } from "../types/bulletin.types";
import { OddButton } from "./OddButton";

type MarketOddsProps = {
    event: BetEvent;
    market: Market;
};

export const MarketOdds = React.memo(({ event, market }: MarketOddsProps) => {
    return (
        <div className="market-row">
            <div className="market-title">
                <span>{market.name}</span>
                <small>MBS: {market.mbs}</small>
            </div>

            <div className="odd-list">
                {market.odds.map((odd) => (
                    <OddButton
                        key={odd.id}
                        event={event}
                        market={market}
                        odd={odd}
                    />
                ))}
            </div>
        </div>
    );
});

MarketOdds.displayName = "MarketOdds";