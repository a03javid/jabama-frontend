import { createSlice, PayloadAction } from '@reduxjs/toolkit';
interface User{
    id:number|null;
    phone:string|null;
    firstName:string|null;
    lastName:string|null;
}
interface UserState{
    user:User;
    isLoggedIn:boolean;
}
const initialState :UserState={
    user:{
        id:null,
        phone:'0918*******',
        firstName:'example first name',
        lastName:'example last name',
    },
    isLoggedIn:false,
}
export const userSlice = createSlice({
  name: "user",
  initialState,
  reducers: {
    loginSuccess: (
      state,
      action: PayloadAction<{
        id: number;
        phone: string;
        first_name: string;
        last_name: string;
      }>
    ) => {
      state.user = {
        id: action.payload.id,
        phone: action.payload.phone,
        firstName: action.payload.first_name,
        lastName: action.payload.last_name,
      };
      state.isLoggedIn = true;
    },
    logout: (state) => {
      state.user = { id: null, phone: null, firstName: null, lastName: null };
      state.isLoggedIn = false;
    },
  },
});