import React, { useEffect, useState } from "react";
import AssignTasks from "./AssignTasks";
import { useDispatch, useSelector } from "react-redux";
import { onAuthStateChanged } from "firebase/auth";
import { auth } from "../firebase/firebase";
import { getCurrentAdmin } from "../store/thunkAdmin/loginAdmin.thunk";
import { useNavigate } from "react-router";
import { getEmployees } from "../store/thunkAdmin/employees.thunk";
import { addTasks, getTasks } from "../store/thunkAdmin/tasks.thunk";

const AdminHome = () => {
  const currentUserData = useSelector((state) => state.adminLogin.currentAdmin);
  const employees = useSelector((state) => state.employeesSlice.employees);
  const allTask = useSelector((state) => state.tasksSlice.tasks);
  console.log(allTask);
  const dispatch = useDispatch();

  const [formInput, setFormInput] = useState({
    taskType: "",
    taskContent: "",
    assignTo: "",
  });

  const handleInput = (e) => {
    const { name, value } = e.target;
    setFormInput({
      ...formInput,
      [name]: value,
    });
  };

  const submitTask = async () => {
    if (!formInput.taskType || !formInput.taskContent || !formInput.assignTo) {
      alert("Please fill all fields");
      return;
    }
    const data = {
      ...formInput,
      taskStatus: "pending",
      assignBy: currentUserData.uid,
    };
    console.log(data);
    await dispatch(addTasks(data));
    await dispatch(getTasks(currentUserData.uid));
    alert("Tasks added successfully");
  };

  useEffect(() => {
    if (currentUserData?.uid) {
      console.log(currentUserData.uid);
      dispatch(getEmployees(currentUserData.uid));
    }
  }, [currentUserData, dispatch]);

  useEffect(() => {
    if (currentUserData?.uid) {
      dispatch(getTasks(currentUserData.uid));
    }
  }, [currentUserData, dispatch]);

  return (
    <div className="flex-1 min-h-screen p-4 pl-80 pt-20">
      <h1 className="text-3xl font-medium">
        Hii {currentUserData?.fullName}👋 (Admin)
      </h1>
      <div className="flex justify-between">
        <fieldset className="fieldset bg-base-200 border-base-300 rounded-box w-xs border p-4">
          <legend className="fieldset-legend">Assign Task</legend>

          <label className="label">Task Type</label>
          <select
            className="select"
            value={formInput.taskType}
            onChange={handleInput}
            name="taskType"
          >
            <option disabled={true} value="">
              Select a type
            </option>
            <option value={"meeting"}>Meeting</option>
            <option value={"development"}>Development</option>
          </select>

          <label className="label">Write about the task</label>
          <textarea
            className="textarea label"
            placeholder="Write here..."
            value={formInput.taskContent}
            onChange={handleInput}
            name="taskContent"
          ></textarea>

          <label className="label">Select Employee</label>
          <select
            className="select"
            value={formInput.assignTo}
            onChange={handleInput}
            name="assignTo"
          >
            <option value="" disabled={true}>
              Select Employee name
            </option>
            {employees.map((emp) => (
              <option value={emp.id}>{emp.fullName}</option>
            ))}
          </select>

          <button className="btn btn-neutral mt-4" onClick={submitTask}>
            Assign
          </button>
        </fieldset>

        <label className="input">
          <svg
            className="h-[1em] opacity-50"
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 24 24"
          >
            <g
              strokeLinejoin="round"
              strokeLinecap="round"
              strokeWidth="2.5"
              fill="none"
              stroke="currentColor"
            >
              <circle cx="11" cy="11" r="8"></circle>
              <path d="m21 21-4.3-4.3"></path>
            </g>
          </svg>
          <input type="search" required placeholder="Search by name" />
        </label>
      </div>

      <div className="py-4">
        <h1 className="mb-2">Assign Tasks</h1>
        <div className="w-full border-2 border-orange-600 min-h-14 rounded p-3">
          <div className="overflow-x-auto rounded-box">
            <table className="table border-separate border-spacing-y-4">
              {/* head */}
              <thead className="bg-orange-600 text-white">
                <tr>
                  <th>Employee Name</th>
                  <th>Total Task</th>
                  <th>Completed Task</th>
                  <th>Pending Task</th>
                  <th>Rejected Task</th>
                  <th>Action</th>
                </tr>
              </thead>
              <tbody className="bg-gray-200 text-gray-950">
                {employees?.map((emp) => {
                  return <AssignTasks emp={emp}/>;
                })}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminHome;
