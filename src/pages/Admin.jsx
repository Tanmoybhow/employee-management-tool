import React from "react";
import AdminHome from "../components/AdminHome";
import AdminSidebar from "../components/AdminSidebar";
import Employees from "./Employees";
import AdminProfile from "../components/AdminProfile";
import { Outlet } from "react-router";
import CreateEmployeeForm from "../components/createEmployeeForm";
import { auth } from "../firebase/firebase";
import { useDispatch ,useSelector} from "react-redux";
import { useNavigate } from "react-router";
import { useEffect } from "react";
import { onAuthStateChanged } from "firebase/auth";
import { getCurrentAdmin } from "../store/thunkAdmin/loginAdmin.thunk";
import ConfirmPopup from "../components/ConfirmPopup";

const Admin = () => {
    const dispatch = useDispatch()
    const navigate = useNavigate()
  
    // useEffect(()=>{
    //   const unsubscribe  = onAuthStateChanged(auth,async(user)=>{
    //     if(user){
    //       await dispatch(getCurrentAdmin(user.uid));
    //     }else{
    //       navigate("/login");
    //     }
    //   })
    //   return unsubscribe;
  
    // },[dispatch])

    
  return (
    <div className="w-full bg-gray-800 flex">
      <AdminSidebar />
      <Outlet />
      <CreateEmployeeForm />
      <ConfirmPopup/>
    </div>
  );
};

export default Admin;
