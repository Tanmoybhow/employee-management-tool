import { createSlice } from '@reduxjs/toolkit'

const initialState = {
  confirmPopup:false
}

export const confirmPopup = createSlice({
  name: 'confirmPopup',
  initialState,
  reducers: {
    openConfirmPopup:(state,action)=>{
       state.confirmPopup = action.payload?action.payload:true
    },
    closeConfirmPopup:(state)=>{
      state.confirmPopup = false
    }

  },
})

// Action creators are generated for each case reducer function
export const { openConfirmPopup,closeConfirmPopup } = confirmPopup.actions

export default confirmPopup.reducer