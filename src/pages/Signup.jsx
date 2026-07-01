import React, { useState } from "react";
import { useDispatch } from "react-redux";
import { Link, useNavigate } from "react-router";
import { addAdmin } from "../store/thunkAdmin/signupAdmin.thunk";

const Signup = () => {
  const [formInput, setFormInput] = useState({
    imgURL: "",
    fullName: "",
    email: "",
    password: "",
    phoneNumber: "",
    department: "",
    JoinDate: "",
  });
  const navigate = useNavigate();

  const handleInput = (e) => {
    const { value, name } = e.target;
    setFormInput({
      ...formInput,
      [name]: value,
    });
  };

  const dispatch = useDispatch();

  const submitData = async() => {
    console.log("click hche")
    if (
      formInput.fullName === "" ||
      formInput.email === "" ||
      formInput.password === "" ||
      formInput.phoneNumber === "" ||
      formInput.department === "" ||
      formInput.JoinDate === ""
    )
      {
        console.error("problem ache");
        return;
      }
    await dispatch(addAdmin({
      ...formInput,
      role:"admin"
    }));
    setFormInput({
      imgURL: "",
      fullName: "",
      email: "",
      password: "",
      phoneNumber: "",
      department: "",
      JoinDate: "",
    });
    navigate("/login");
    alert("Succefully created admin")



  };
  return (
    <div className="w-full h-screen bg-green-950 flex flex-col items-center justify-center gap-5">
      <h1 className="font-Headline text-3xl">Employee Management System</h1>

      <fieldset className="fieldset bg-white/5 rounded-box w-xs  p-4">
        <legend className="fieldset-legend text-xl">Signup</legend>

        <label className="label">Profile Image URL</label>
        <input
          type="text"
          name="imgURL"
          value={formInput.imgURL}
          onChange={handleInput}
          className="input"
          placeholder="Profile image url"
        />

        <label className="label">Full Name</label>
        <input
          type="text"
          name="fullName"
          value={formInput.fullName}
          onChange={handleInput}
          className="input"
          placeholder="Full Name"
        />

        <label className="label">Email</label>
        <input
          type="email"
          name="email"
          value={formInput.email}
          onChange={handleInput}
          className="input"
          placeholder="Email"
        />

        <label className="label">Password</label>
        <input
          type="password"
          name="password"
          value={formInput.password}
          onChange={handleInput}
          className="input"
          placeholder="Password"
        />

        <label className="label">Phone Number</label>
        <input
          type="number"
          name="phoneNumber"
          value={formInput.phoneNumber}
          onChange={handleInput}
          className="input"
          placeholder="Phone Number"
        />

        <label className="label">Department</label>
        <select
          name="department"
          value={formInput.department}
          onChange={handleInput}
          className="select"
        >
          <option value="" disabled={true}>Select Department</option>
          <option value="IT">IT</option>
          <option value="Management">Management</option>
          <option value="HR">HR</option>
        </select>
        <label className="label">Joining Date</label>
        <input
          type="date"
          name="JoinDate"
          value={formInput.JoinDate}
          onChange={handleInput}
          className="input"
        />

        <button className="btn btn-neutral mt-4" onClick={submitData}>
          Signup
        </button>
        <Link to={"/login"} className="text-blue-800 underline">
          Login
        </Link>
      </fieldset>
    </div>
  );
};

export default Signup;
