import React from "react";
import { BetEvent } from "../types/bulletin.types";
import { MarketOdds } from "./MarketOdds";

type EventRowProps = {
    event: BetEvent;
};

export const EventRow = React.memo(({ event }: EventRowProps) => {
    return (
        <article className="event-card">
            <header className="event-header">
                <div>
                    <h2>{event.name}</h2>
                    <p>{event.leagueName}</p>
                </div>

                <div className="event-date">
                    <span>{event.day}</span>
                    <strong>
                        {event.date} {event.time}
                    </strong>
                </div>
            </header>

            <div className="market-list">
                {event.markets.map((market) => (
                    <MarketOdds key={market.id} event={event} market={market} />
                ))}
            </div>
        </article>
    );
});

EventRow.displayName = "EventRow";