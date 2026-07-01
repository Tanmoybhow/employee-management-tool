import React from 'react'
import { useSelector } from 'react-redux'

const AdminProfile = () => {
  const adminData = useSelector(state=>state.adminLogin.currentAdmin);
  console.log(adminData)
  return (
    <div className="flex-1 min-h-screen p-4 pl-80 pt-20">
      <div className='w-100 mx-auto  flex flex-col items-center justify-center'>
        <img src={adminData?.imgURL} alt="" className='w-47.5 h-47.5 rounded-full mb-5'/>
        <h1 className='text-2xl font-medium uppercase'>{adminData?.fullName}</h1>
        <p className='text-gray-400 text-[14px] lowercase mb-5'>{adminData?.email}</p>
        <p className='text-gray-200'>Phone: {adminData?.phoneNumber}</p>
        <p className='text-gray-200'>Role: {adminData?.role}</p>
        <p className='text-gray-200'>Department: {adminData?.department}</p>
        <p className='text-gray-200'>joinDate: {adminData?.joinDate}</p>



      </div>
    </div>
  )
}

export default AdminProfile
