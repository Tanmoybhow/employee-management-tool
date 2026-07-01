import React, { useDebugValue } from "react";
import { signOut } from "firebase/auth";
import { auth } from "../../firebase/firebase";
import { useDispatch } from "react-redux";
import { clearEmployee } from "../../store/reducerEmployee/loginEmployee.slice";
import { useNavigate } from "react-router";
import { Link } from "react-router";
const Sidebar = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const handleLogOutEmployee = async () => {
    try {
      await signOut(auth);
      dispatch(clearEmployee());
      navigate("/", { replace: true });
    } catch (error) {
      console.log(error);
    }
  };
  return (
    <ul className="w-75 h-screen fixed left-0 top-16 bg-gray-950 items-center py-4 flex flex-col gap-6">
      <Link to={"/employee"} className="w-[80%] py-4 flex justify-center items-center bg-green-800 cursor-pointer">
        Dashboard
      </Link>
      <Link to={"employeeprofile"} className="w-[80%] py-4 flex justify-center items-center bg-green-800 cursor-pointer">
        Profile
      </Link>
      <li
        className="w-[80%] py-4 flex justify-center items-center bg-red-800 cursor-pointer"
        onClick={handleLogOutEmployee}
      >
        Logout
      </li>
    </ul>
  );
};

export default Sidebar;
