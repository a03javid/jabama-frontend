import { createSlice, PayloadAction } from '@reduxjs/toolkit';
export interface Residence {
        id: number|null,
        price :number|null,
        name:string|null,
}
interface ResidenceState {
  selectedResidence: Residence | null;
}
const initialState: ResidenceState = {
  selectedResidence: null,
};
export const residenceSlice = createSlice({
  name: 'residence',
  initialState,
  reducers: {
    setSelectedResidence(state, action: PayloadAction<Residence>) {
      state.selectedResidence = action.payload;
    },
    clearSelectedResidence(state) {
      state.selectedResidence = null;
    },
  },
});