import { createSlice, PayloadAction } from '@reduxjs/toolkit';

export interface City {
  id: number;
  is_sub: boolean;
  category_name: string;
  slug: string | null;
  sub_category: number;
}

interface CityState {
  selectedCity: City | null;
}

const initialState: CityState = {
  selectedCity: null,
};

export const citySlice = createSlice({
  name: 'city',
  initialState,
  reducers: {
    setSelectedCity(state, action: PayloadAction<City>) {
      state.selectedCity = action.payload;
    },
    clearSelectedCity(state) {
      state.selectedCity = null;
    },
  },
});