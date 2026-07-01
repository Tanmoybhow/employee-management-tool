import { configureStore } from '@reduxjs/toolkit'
import adminSlice from './reducerAdmin/signupAdmin.slice'
import adminLoginSlice from './reducerAdmin/loginAdmin.slice'
import popupSlice from './popup Reducer/popup.slice'
import employeesSlice from './reducerAdmin/employees.slice'
import confirmPopup from './popup Reducer/confirmPopup.slice'
import tasksSlice from './reducerAdmin/tasks.slice'
import loginEmployeeSlice from './reducerEmployee/loginEmployee.slice'
export const store = configureStore({
  reducer: {
    adminSlice,
    adminLogin:adminLoginSlice,
    popupSlice,
    employeesSlice,
    confirmPopup,
    tasksSlice,
    loginEmployeeSlice

  },
})