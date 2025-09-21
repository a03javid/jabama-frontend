import { createSlice, PayloadAction } from '@reduxjs/toolkit';

export interface ResidenceType {
        id: number,
        category_name: string,
}

interface ResidenceTypeState {
  selectedResidenceType: ResidenceType | null;
}

const initialState: ResidenceTypeState = {
  selectedResidenceType: null,
};

export const residenceTypeSlice = createSlice({
  name: 'residenceType',
  initialState,
  reducers: {
    setSelectedResidenceType(state, action: PayloadAction<ResidenceType>) {
      state.selectedResidenceType = action.payload;
    },
    clearSelectedResidenceType(state) {
      state.selectedResidenceType = null;
    },
  },
});