import { createSlice } from '@reduxjs/toolkit'
import { getCurrentEmployee } from '../thunkEmployee/loginEmployee.thunk'

const initialState = {
    loading:false,
    currentEmployee:null,
    error:null

  
}

export const loginEmployeeSlice = createSlice({
  name: 'loginEmployeeSlice',
  initialState,
  reducers: {
    clearEmployee:(state)=>{
        state.loading = false
        state.currentEmployee = null,
        state.error = null
    }
  },
  extraReducers:(builder)=>{
    builder
    .addCase(getCurrentEmployee.pending,(state)=>{
      state.loading = true,
      state.error = null
    })
    .addCase(getCurrentEmployee.fulfilled,(state,action)=>{
      console.log(action.payload)
      state.loading = false,
      state.error = null,
      state.currentEmployee = action.payload

    })
    .addCase(getCurrentEmployee.rejected,(state,action)=>{
      state.loading = false,
      state.error = action.payload
    })

  }

  
})

// Action creators are generated for each case reducer function
export const {  clearEmployee} = loginEmployeeSlice.actions

export default loginEmployeeSlice.reducer