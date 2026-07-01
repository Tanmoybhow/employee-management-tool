import React, { useEffect } from 'react'
import Navbar from './components/Navbar'
import { Outlet, useNavigate } from 'react-router'
import { onAuthStateChanged } from 'firebase/auth'
import { auth } from './firebase/firebase'
import { useDispatch } from 'react-redux'
import { getCurrentEmployee } from './store/thunkEmployee/loginEmployee.thunk'

const EmployeeLayout = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  useEffect(()=>{
    const unsubscribe = onAuthStateChanged(auth,async(user)=>{
     try{
      if(!user) return
       if(user){
        console.log(user.uid)
         const result = await dispatch(getCurrentEmployee(user.uid));
        //  navigate("/employee");
         console.log(result)

      }
     }catch(error){
      console.log(error)
     }
    })
    return unsubscribe;
  },[dispatch])
  return (
    <div>
      <Navbar/>
      <Outlet/>
    </div>
  )
}

export default EmployeeLayout
