import React, { useMemo } from "react";
import { useAppDispatch, useAppSelector } from "../app/hooks"
import { clearBetslip } from "../feature/betslip/betslipSlice";
import { BetslipItem } from "./BetsSlipItem";

export const Betslip = () => {
    const dispatch = useAppDispatch();

    const selections = useAppSelector((state) =>
        Object.keys(state.betslip.selections).map(
            (key) => (state.betslip.selections as any)[key]
        )
    );

    const totalOdd = useMemo(() => {
        if (selections.length === 0) return 0;

        return selections.reduce((total, selection) => {
            return total * selection.oddValue;
        }, 1);
    }, [selections]);

    return (
        <div className="betslip">
            <header className="betslip-header">
                <h2>Kuponum</h2>
                <span>{selections.length} seçim</span>
            </header>

            {selections.length === 0 ? (
                <p className="empty-betslip">Henüz seçim yok.</p>
            ) : (
                <>
                    <div className="betslip-list">
                        {selections.map((selection) => (
                            <BetslipItem
                                key={`${selection.eventId}-${selection.marketId}`}
                                selection={selection}
                            />
                        ))}
                    </div>

                    <div className="betslip-footer">
                        <div className="total-odd">
                            <span>Toplam Oran</span>
                            <strong>{totalOdd.toFixed(2)}</strong>
                        </div>

                        <button
                            type="button"
                            className="clear-button"
                            onClick={() => dispatch(clearBetslip())}
                        >
                            Kuponu Temizle
                        </button>
                    </div>
                </>
            )}
        </div>
    );
};