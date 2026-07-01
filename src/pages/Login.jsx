import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router";
import { Link } from "react-router";
import { getAdmin } from "../store/thunkAdmin/loginAdmin.thunk";
import { onAuthStateChanged } from "firebase/auth";
import { getCurrentAdmin } from "../store/thunkAdmin/loginAdmin.thunk";
import ConfirmPopup from "../components/ConfirmPopup";
import { auth, db } from "../firebase/firebase";
import { loginEmployee } from "../store/thunkEmployee/loginEmployee.thunk";
import { collection, doc, getDoc, getDocs, query, where } from "firebase/firestore";
import { getCurrentEmployee } from "../store/thunkEmployee/loginEmployee.thunk";
import Loader from "../components/Loader";

const Login = () => {
  const [formInput, setFormInput] = useState({
    email: "",
    password: "",
    role: "admin",
  });

  const dispatch = useDispatch();
  const adminError = useSelector((state) => state.adminLogin.error);
  const adminData = useSelector((state) => state.adminLogin.admin);
  const navigate = useNavigate();
  const currentEmployee = useSelector(state=> state.loginEmployeeSlice.currentEmployee);
  const loader = useSelector(state=> state.loginEmployeeSlice.loading);



  const handleInput = (e) => {
    const { value, name } = e.target;
    setFormInput({
      ...formInput,
      [name]: value,
    });
  };

  const submitLogin = async () => {
    if (
      formInput.email === "" ||
      formInput.password === "" ||
      formInput.role === ""
    )
      return;

    else if(formInput.role==="employee"){
      await dispatch(loginEmployee(formInput))
    }else if(formInput.role==="admin"){
    await dispatch(getAdmin(formInput));
    }
    
  };
  useEffect(() => {
    if (adminError) {
      setFormInput({
        email: "",
        password: "",
        role: "admin",
      });
      console.log(adminError)
      alert(adminError)
      navigate("/")
    } else if(adminData){
      navigate("/admin");
    }
  }, [adminError,adminData]);

  useEffect(()=>{
        const unsubscribe  = onAuthStateChanged(auth,async(user)=>{
          if(!user) return;

          //admin check
          const adminSnap = await getDoc(doc(db,"admins",user.uid));
          if(adminSnap.exists()){
            await dispatch(getCurrentAdmin(user.uid));
            navigate("/admin");
            return;
          }

          //Employee check
          const q = query(collection(db,"employees"),
          where("uid","==",user.uid));
          const employeeSnap = await getDocs(q);
          // console.log(employeeSnap)

          if(!employeeSnap.empty){
            await dispatch(getCurrentEmployee(user.uid));
           
            navigate("/employee");
            return;
          }else{
            console.log("employee not found")
          }
           });

        
        return unsubscribe;
    
      },[dispatch,navigate])

  return (
    <div className="w-full h-screen bg-green-950 flex flex-col items-center justify-center gap-5">
      {loader && <Loader/>}
      <h1 className="font-Headline text-3xl">Employee Management System</h1>

      <fieldset className="fieldset bg-white/5 rounded-box w-xs  p-4">
        <legend className="fieldset-legend text-xl">Login</legend>

        <label className="label">Email</label>
        <input
          type="email"
          className="input"
          name="email"
          value={formInput.email}
          onChange={handleInput}
          placeholder="Email"
        />

        <label className="label">Password</label>
        <input
          type="password"
          className="input"
          name="password"
          value={formInput.password}
          onChange={handleInput}
          placeholder="Password"
        />

        <label className="label">Role</label>
        <select
          className="select input"
          name="role"
          value={formInput.role}
          onChange={handleInput}
        >
          <option value="admin">Admin</option>
          <option value="employee">Employee</option>
        </select>

        <button className="btn btn-neutral mt-4" onClick={submitLogin}>
          Login
        </button>
        <h1 className="label py-2 text-[14px]">
          Don't have a account?{" "}
          <Link to={"/signup"} className="text-blue-800 underline">
            SignUp
          </Link>
        </h1>
      </fieldset>
    </div>
  );
};

export default Login;
