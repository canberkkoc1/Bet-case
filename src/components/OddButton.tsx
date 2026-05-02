import React from "react";
import { useAppDispatch, useAppSelector } from "../app/hooks"
import { BetEvent, Market, Odd } from "../types/bulletin.types";
import { toggleSelection } from "../feature/betslip/betslipSlice";



type OddButtonProps = {
    event: BetEvent;
    market: Market;
    odd: Odd;
};

export const OddButton = React.memo(({ event, market, odd }: OddButtonProps) => {
    const dispatch = useAppDispatch();

    const selectedOddId = useAppSelector(
        (state) => state.betslip.selections[`${event.id}-${market.id}`]?.oddId
    );

    const isSelected = selectedOddId === odd.id;

    return (
        <button
            type="button"
            className={`odd-button ${isSelected ? "selected" : ""}`}
            onClick={() => dispatch(toggleSelection(
                {
                    eventId: event.id,
                    eventName: event.name,
                    marketId: market.id,
                    marketName: market.name,
                    oddId: odd.id,
                    oddLabel: odd.name,
                    oddValue: odd.value,
                }
            ))}
        >
            <span>{odd.name}</span>
            <strong>{odd.value.toFixed(2)}</strong>
        </button>
    );
});

OddButton.displayName = "OddButton";