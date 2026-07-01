import React from 'react'
import Sidebar from '../../components/Employee/Sidebar'
import { Outlet } from 'react-router'

const Employee = () => {
  return (
    <div className="w-full bg-gray-800 flex">
      <Sidebar/>
      <Outlet/>
    </div>
  )
}

export default Employee
