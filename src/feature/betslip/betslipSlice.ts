import { createSlice, PayloadAction } from "@reduxjs/toolkit";
import { BetSelection } from "../../types/bulletin.types";

type BetslipState = {
  selections: Record<string, BetSelection>;
};

const initialState: BetslipState = {
  selections: {},
};

const getSelectionKey = (selection: BetSelection) => {
  return `${selection.eventId}-${selection.marketId}`;
};

const betslipSlice = createSlice({
  name: "betslip",
  initialState,
  reducers: {
    toggleSelection: (state, action: PayloadAction<BetSelection>) => {
      const selection = action.payload;
      const key = getSelectionKey(selection);
      const currentSelection = state.selections[key];

      /* 
        If the same selection is already in the betslip, remove it (toggle off).
        Otherwise, add the new selection to the betslip (toggle on).      
      */
      if (currentSelection?.oddId === selection.oddId) {
        delete state.selections[key];
        return;
      }

      state.selections[key] = selection;
    },

    /* Remove a specific selection from the betslip */
    removeSelection: (
      state,
      action: PayloadAction<{ eventId: string; marketId: string }>
    ) => {
      const key = `${action.payload.eventId}-${action.payload.marketId}`;
      delete state.selections[key];
    },

    /* Clear all selections from the betslip */
    clearBetslip: (state) => {
      state.selections = {};
    },
  },
});

export const { toggleSelection, removeSelection, clearBetslip } =
  betslipSlice.actions;

export default betslipSlice.reducer;