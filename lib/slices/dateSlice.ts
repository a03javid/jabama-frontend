import { createSlice, PayloadAction } from "@reduxjs/toolkit";

// interface DateState {
//   from?: Date;
//   to?: Date;
// }

interface DateState {
  from?: string;
  to?: string;
}

const initialState: DateState = {};

export const dateSlice = createSlice({
  name: "date",
  initialState,
  reducers: {

    setDateRange: (state, action: PayloadAction<{ from?: string; to?: string }>) => {
      state.from = action.payload.from;
      state.to = action.payload.to;
    },
    
    clearDateRange: (state) => {
      state.from = undefined;
      state.to = undefined;
    },
  },
});