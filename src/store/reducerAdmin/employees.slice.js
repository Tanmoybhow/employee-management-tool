import { createSlice } from '@reduxjs/toolkit'
import { saveEmployee, getEmployees,deleteEmployee, updateEmployee } from '../thunkAdmin/employees.thunk'

const initialState = {
  loading:false,
  error:null,
  employees:[]
}

export const employeesSlice = createSlice({
  name: 'employeesSlice',
  initialState,
  reducers: {},
  extraReducers:(builder)=>{
    builder
    .addCase(saveEmployee.pending,(state)=>{
        state.loading = true,
        state.error = null
    })
    .addCase(saveEmployee.fulfilled,(state,action)=>{
        state.loading = false,
        state.error = null
    })
    .addCase(saveEmployee.rejected,(state,action)=>{
        state.loading = false,
        state.error = action.payload
    })

    //get all employees
    .addCase(getEmployees.pending,(state)=>{
        state.loading = true,
        state.error = null
    })
    .addCase(getEmployees.fulfilled,(state,action)=>{
        state.loading = false,
        state.error = null,
        state.employees = action.payload;
    })
    .addCase(getEmployees.rejected,(state,action)=>{
        state.loading = false,
        state.error = action.payload
    })

    //delete a single employee
    .addCase(deleteEmployee.pending,(state)=>{
        state.loading = true,
        state.error = null
    })
    .addCase(deleteEmployee.fulfilled,(state)=>{
        state.loading = false,
        state.error = null
    })
    .addCase(deleteEmployee.rejected,(state,action)=>{
        state.loading = false,
        state.error = action.payload
    })


    // update employee
    .addCase(updateEmployee.pending,(state)=>{
        state.loading = true,
        state.error = null
    })
    .addCase(updateEmployee.fulfilled,(state)=>{
        state.loading = false,
        state.error = null
    })
    .addCase(updateEmployee.rejected,(state,action)=>{
        state.loading = false,
        state.error = action.payload
    })
    
  }
})

// Action creators are generated for each case reducer function
export const {  } = employeesSlice.actions

export default employeesSlice.reducer