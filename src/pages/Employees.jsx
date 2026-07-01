import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { openPopUp } from "../store/popup Reducer/popup.slice";
import { getEmployees } from "../store/thunkAdmin/employees.thunk";
import { openConfirmPopup } from "../store/popup Reducer/confirmPopup.slice";
import { Link } from "react-router";
import Loader from "../components/Loader";

const Employees = () => {
  const dispatch = useDispatch();
  const loader = useSelector(state=>state.adminLogin.loading);
  const openCreateEmployeePopup = () => {
    dispatch(openPopUp());
  };

  const employees = useSelector((state) => state.employeesSlice.employees);
  const currentUserData = useSelector((state) => state.adminLogin.currentAdmin);

  // console.log(employees);
  // console.log(currentUserData?.uid);
  const [searchInput, setSearchInput] = useState("");

  const handleSearchInput = (e) => {
    setSearchInput(e.target.value);
  };

  useEffect(() => {
      if (currentUserData?.uid) {
        console.log(currentUserData.uid)
        dispatch(getEmployees(currentUserData.uid));
      }
    }, [currentUserData, dispatch]);

  useEffect(() => {
    console.log(searchInput);
  }, [searchInput]);

  return (
    <div className="flex-1 min-h-screen p-4 pl-80 pt-20">
      {loader && <Loader/>}
      <div className="w-full flex justify-between items-center mb-3">
        <h1 className="text-3xl font-medium">Employees 🙂</h1>
        <div className="flex gap-5">
          <button
            className="btn btn-info cursor-pointer"
            onClick={openCreateEmployeePopup}
          >
            + Add Employee
          </button>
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
            <input
              type="search"
              required
              placeholder="Search by name"
              value={searchInput}
              onChange={handleSearchInput}
            />
          </label>
        </div>
      </div>

      <div className="w-full border-2 border-orange-600 min-h-14 rounded p-3">
        <ul className="list bg-base-100 rounded-box shadow-md">
          {employees
            .filter((employee) =>
              employee.fullName?.toLowerCase().includes(searchInput.toLowerCase())
            )
            .map((employee) => (
              <EmployeeCard employee={employee} />
            ))}
        </ul>
      </div>
    </div>
  );
};

const EmployeeCard = ({ employee }) => {
  const dispatch = useDispatch();
  const deleteEmployee = (id) => {
    dispatch(openConfirmPopup(id));
  };
  return (
    <li className="list-row">
      <div>
        <img className="size-10 rounded-box" src={employee.imgURL} />
      </div>
      <div>
        <div className="uppercase">{employee.fullName}</div>
        <div className="text-xs lowercase font-semibold opacity-60">
          {employee.email}
        </div>
      </div>
      <Link className="btn btn-primary" to={`/admin/employees/${employee.id}`}>
        View
      </Link>
      <button
        className="btn btn-success"
        onClick={() => dispatch(openPopUp(employee))}
      >
        Edit
      </button>
      <button
        className="btn btn-error"
        onClick={() => deleteEmployee(employee.id)}
      >
        Delete
      </button>
    </li>
  );
};

export default Employees;
