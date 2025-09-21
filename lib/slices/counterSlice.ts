import { createSlice, PayloadAction } from '@reduxjs/toolkit'

type CounterState = {
  numberPeople: number
  numberRooms: number
}

const initialState: CounterState = {
  numberPeople: 0,
  numberRooms: 0,
}

export const counterSlice = createSlice({
  name: 'counter',
  initialState,
  reducers: {
    
    incrementPeople: (state) => {
      state.numberPeople += 1
    },
    decrementPeople: (state) => {
      if (state.numberPeople >= 1) {
        state.numberPeople -= 1
      } else {
        state.numberPeople = 0
      }
    },
    resetPeople: (state) => {
      state.numberPeople = 0
    },
    // addPeopleByAmount: (state, action: PayloadAction<number>) => {
    //   state.numberPeople += action.payload
    // },

    incrementRooms: (state) => {
      state.numberRooms += 1
    },
    decrementRooms: (state) => {
      if (state.numberRooms >= 1) {
        state.numberRooms -= 1
      } else {
        state.numberRooms = 0
      }
    },
    resetRooms: (state) => {
      state.numberRooms = 0
    },
    // addRoomsByAmount: (state, action: PayloadAction<number>) => {
    //   state.numberRooms += action.payload
    // },
  },
})
