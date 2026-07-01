import React from "react";
import { NavLink, useNavigate } from "react-router";
import { signOut } from "firebase/auth";
import { auth } from "../firebase/firebase";
import { useDispatch } from "react-redux";
import { clearAdmin } from "../store/reducerAdmin/loginAdmin.slice";

const AdminSidebar = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const adminLogout = async()=>{
    try{
      await signOut(auth);
      dispatch(clearAdmin());
      navigate("/", { replace: true });
      

    }catch(error){
      console.log(error)
    }

  }
  return (
    <ul className="w-75 h-screen fixed left-0 top-16 bg-gray-950 items-center py-4 flex flex-col gap-6">
      <NavLink to={"/admin"} className="w-[80%] py-4 flex justify-center items-center bg-green-800 cursor-pointer">
        Home
      </NavLink>
      <NavLink to={"employees"} className="w-[80%] py-4 flex justify-center items-center bg-green-800 cursor-pointer">
        Employee
      </NavLink>
      <NavLink to={"adminprofile"} className="w-[80%] py-4 flex justify-center items-center bg-green-800 cursor-pointer">
        Profile
      </NavLink>
      <li className="w-[80%] py-4 flex justify-center items-center bg-red-800 cursor-pointer" onClick={adminLogout}>
       Logout
      </li>
    </ul>
  );
};

export default AdminSidebar;
