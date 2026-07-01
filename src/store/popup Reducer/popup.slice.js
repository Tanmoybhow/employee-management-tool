import { createSlice } from '@reduxjs/toolkit'

const initialState = {
  popUp:false
}

export const popupSlice = createSlice({
  name: 'popupSlice',
  initialState,
  reducers: {
    openPopUp:(state,action)=>{
       state.popUp = action.payload ? action.payload:true
    },
    closePopup:(state)=>{
      state.popUp = false
    }

  },
})

// Action creators are generated for each case reducer function
export const { openPopUp,closePopup } = popupSlice.actions

export default popupSlice.reducer