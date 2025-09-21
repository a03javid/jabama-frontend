import { configureStore } from '@reduxjs/toolkit'
import { TypedUseSelectorHook, useDispatch, useSelector } from 'react-redux'
import {counterSlice} from './slices/counterSlice'
import { dateSlice } from './slices/dateSlice'
import {citySlice} from './slices/citySlice'
import { residenceTypeSlice } from './slices/residenceTypeSlice'
import { userSlice } from './slices/userSlice'
import { residenceSlice } from './slices/residenceSlice'
export const store = configureStore({
  reducer: {
    counter: counterSlice.reducer,
    date: dateSlice.reducer,
    city: citySlice.reducer,
    residenceType:residenceTypeSlice.reducer,
    user:userSlice.reducer,
    residence:residenceSlice.reducer,
  },
})


export type RootState = ReturnType<typeof store.getState>
export type AppDispatch = typeof store.dispatch


export const useAppDispatch: () => AppDispatch = useDispatch
export const useAppSelector: TypedUseSelectorHook<RootState> = useSelector
