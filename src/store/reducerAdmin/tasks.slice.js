import { createSlice } from "@reduxjs/toolkit";
import { addTasks,getTaskByEmployeeID,getTasks,deleteTask } from "../thunkAdmin/tasks.thunk";

const initialState = {
  loading: false,
  error: null,
  tasks: [],
  taskByEmployeeID:null
};

export const tasksSlice = createSlice({
  name: "tasksSlice",
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(addTasks.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(addTasks.fulfilled, (state) => {
        state.loading = false;
        state.error = null;
      })
      .addCase(addTasks.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })

      //get all tasks
      .addCase(getTasks.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(getTasks.fulfilled, (state,action) => {
        state.loading = false;
        state.error = null;
        state.tasks = action.payload
      })
      .addCase(getTasks.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })

      //get tasks by employee ID
      .addCase(getTaskByEmployeeID.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(getTaskByEmployeeID.fulfilled, (state,action) => {
        state.loading = false;
        state.error = null;
        state.taskByEmployeeID = action.payload
      })
      .addCase(getTaskByEmployeeID.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })


     //delete Task
      .addCase(deleteTask.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(deleteTask.fulfilled, (state,action) => {
        state.loading = false;
        state.error = null;
      })
      .addCase(deleteTask.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      });
  },
});

// Action creators are generated for each case reducer function
export const {} = tasksSlice.actions;

export default tasksSlice.reducer;
