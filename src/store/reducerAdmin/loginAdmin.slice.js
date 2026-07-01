import { createSlice } from "@reduxjs/toolkit";
import { getAdmin, getCurrentAdmin } from "../thunkAdmin/loginAdmin.thunk";

const initialState = {
  loading: false,
  admin: null,
  error: null,
  currentAdmin: null,
};

export const adminLoginSlice = createSlice({
  name: "adminLogin",
  initialState,
  reducers: {
    clearAdmin: (state) => {
      state.admin = null;
      state.currentAdmin = null;
      state.error = null;
      state.loading = false;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(getAdmin.pending, (state) => {
        ((state.loading = true), (state.error = null));
      })
      .addCase(getAdmin.fulfilled, (state, action) => {
        ((state.loading = false),
          (state.error = null),
          (state.admin = action.payload));
      })
      .addCase(getAdmin.rejected, (state, action) => {
        ((state.loading = false), (state.error = action.payload));
      })

      .addCase(getCurrentAdmin.pending, (state) => {
        ((state.loading = true), (state.error = null));
      })
      .addCase(getCurrentAdmin.fulfilled, (state, action) => {
        ((state.loading = false),
          (state.error = null),
          (state.currentAdmin = action.payload));
      })
      .addCase(getCurrentAdmin.rejected, (state, action) => {
        ((state.loading = false), 
        (state.error = action.payload),
        (state.currentAdmin=null),
        (state.admin=null)
      );
      });
  },
});

// Action creators are generated for each case reducer function
export const {clearAdmin} = adminLoginSlice.actions;

export default adminLoginSlice.reducer;
