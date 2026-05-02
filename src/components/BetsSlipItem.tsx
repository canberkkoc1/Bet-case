import React from "react";
import { useAppDispatch } from "../app/hooks"
import { BetSelection } from "../types/bulletin.types";
import { removeSelection } from "../feature/betslip/betslipSlice";

type BetslipItemProps = {
    selection: BetSelection;
};

export const BetslipItem = React.memo(({ selection }: BetslipItemProps) => {
    const dispatch = useAppDispatch();

    return (
        <div className="betslip-item">
            <div>
                <strong>{selection.eventName}</strong>
                <p>{selection.marketName}</p>
                <span>
                    {selection.oddLabel} @ {selection.oddValue.toFixed(2)}
                </span>
            </div>

            <button
                type="button"
                className="remove-button"
                onClick={() =>
                    dispatch(
                        removeSelection({
                            eventId: selection.eventId,
                            marketId: selection.marketId,
                        })
                    )
                }
            >
                ×
            </button>
        </div>
    );
});

BetslipItem.displayName = "BetslipItem";