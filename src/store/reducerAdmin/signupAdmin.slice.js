import { createSlice } from '@reduxjs/toolkit'

const initialState = {
    loading:false,
    admin:[],
    error:null

  
}

export const adminSlice = createSlice({
  name: 'adminSignup',
  initialState,
  reducers: {},

  
})

// Action creators are generated for each case reducer function
export const {  } = adminSlice.actions

export default adminSlice.reducer