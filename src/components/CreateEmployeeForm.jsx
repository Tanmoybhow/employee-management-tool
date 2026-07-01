import React, { useEffect } from "react";
import { useSelector } from "react-redux";
import { useDispatch } from "react-redux";
import { useState } from "react";
import { closePopup } from "../store/popup Reducer/popup.slice";
import {
  getEmployees,
  saveEmployee,
  updateEmployee
} from "../store/thunkAdmin/employees.thunk";

const CreateEmployeeForm = () => {
  const popUp = useSelector((state) => state.popupSlice.popUp);
  const currentUserData = useSelector((state) => state.adminLogin.currentAdmin);
  //   console.log(currentUserData);
  //   console.log(popUp);
  const dispatch = useDispatch();
  

  const [formInput, setFormInput] = useState({
    imgURL: "",
    fullName: "",
    email: "",
    phoneNumber: "",
    department: "",
    designation: "NA",
    joiningDate: "",
    status: "active",
    role:"employee",
    accountCreate:false
  });

  const handleInput = (e) => {
    const { name, value } = e.target;

    if (name === "phoneNumber" && value.length > 10) {
      return;
    }
    setFormInput({
      ...formInput,
      [name]: value,
    });
  };

  const submitData = async () => {
    console.log("click hche");
    if (
      formInput.fullName === "" ||
      formInput.email === "" ||
      formInput.phoneNumber === "" ||
      formInput.joiningDate === "" ||
      formInput.imgURL === ""
    ) {
      alert("Please fill all fields");
      return;
    }

    const employeeData = {
      ...formInput,
      createdBy: currentUserData.uid,
    };
    if(typeof(popUp) === "boolean" && popUp!==null){
    await dispatch(saveEmployee(employeeData));
    }else{
      await dispatch(updateEmployee({
        ...employeeData,
        id:popUp.id
      }))
    }
    await dispatch(getEmployees(currentUserData.uid));
    // console.log(employeeData);

    setFormInput({
      imgURL: "",
      fullName: "",
      email: "",
      phoneNumber: "",
      department: "",
      designation: "NA",
      joiningDate: "",
      status: "active",
    });
    dispatch(closePopup());
  };


  useEffect(()=>{
    if(popUp!==null && typeof(popUp) === "object"){
      setFormInput(popUp)
    }
    console.log(popUp)
  },[popUp])

  if (!popUp) return;
  return (
    <div
      onClick={() => dispatch(closePopup())}
      className="w-full h-full bg-black/60 fixed top-0 left-0 flex justify-center items-center"
    >
      <fieldset
        onClick={(e) => e.stopPropagation()}
        className="fieldset bg-base-200 border-base-300 rounded-box border p-4 w-125"
      >
        <legend className="fieldset-legend">{typeof(popUp) === "boolean"?`Create Employee`:`Edit Employee`}</legend>

        <label className="label">Image URL</label>
        <input
          type="text"
          className="input w-full"
          name="imgURL"
          value={formInput.imgURL}
          onChange={handleInput}
          placeholder="Image URL"
        />

        <label className="label">FullName</label>
        <input
          type="text"
          className="input w-full"
          name="fullName"
          value={formInput.fullName}
          onChange={handleInput}
          placeholder="Full Name"
        />

        <label className="label">Email</label>
        <input
          type="email"
          className="input w-full"
          name="email"
          value={formInput.email}
          onChange={handleInput}
          placeholder="Email"
        />

        <label className="label">Phone Number</label>
        <input
          type="number"
          className="input w-full"
          placeholder="Phone Number"
          name="phoneNumber"
          value={formInput.phoneNumber}
          onChange={handleInput}
          maxLength={10}
        />

        <div className="flex">
          <div className="w-full">
            <label className="label">Department</label>
            <select
              className="select"
              name="department"
              value={formInput.department}
              onChange={handleInput}
            >
              <option value=".">Select Department</option>
              <option value="IT">IT</option>
              <option value="HR">HR</option>
              <option value="Manager">Manager</option>
            </select>
          </div>

          <div className="w-full">
            <label className="label">Designation</label>
            <select
              className="select"
              name="designation"
              value={
                formInput.department != "IT" ? "NA" : formInput.designation
              }
              onChange={handleInput}
              disabled={formInput.department != "IT"}
            >
              <option value={"NA"}>NA</option>
              <option value={"Frontend Developer"}>Frontend Developer</option>
              <option value={"BackEnd Developer"}>BackEnd Developer</option>
              <option value={"QA Tester"}>QA Tester</option>
            </select>
          </div>
        </div>

        <div className="flex">
          <div className="w-full">
            <label className="label">Joining Date</label>
            <input
              type="date"
              className="input w-full"
              name="joiningDate"
              value={formInput.joiningDate}
              onChange={handleInput}
            />
          </div>

          <div className="w-full">
            <label className="label">Status</label>
            <select
              className="select"
              name="status"
              value={formInput.status}
              onChange={handleInput}
            >
              <option>Active</option>
              <option>On Leave</option>
              <option>Resign</option>
            </select>
          </div>
        </div>

        <button className="btn btn-neutral mt-4" onClick={submitData}>
          {typeof(popUp) === "boolean"?`Create Employee`:`Update Employee`}
        </button>
      </fieldset>
    </div>
  );
};

export default CreateEmployeeForm;
