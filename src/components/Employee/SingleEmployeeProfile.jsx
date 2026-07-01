import React from "react";
import { useSelector } from "react-redux";
import { useSearchParams } from "react-router";
import Loader from "../Loader";

const SingleEmployeeProfile = () => {
  const employeeDetails = useSelector(
    (state) => state.loginEmployeeSlice.currentEmployee,
  );
  const loader = useSelector((state) => state.loginEmployeeSlice.loading);
  return (
    <div className="flex-1 min-h-screen p-4 pl-80 pt-20">
        {loader && <Loader/>}
      <div className="w-100 mx-auto  flex flex-col items-center justify-center">
        <img
          src={employeeDetails?.imgURL}
          alt=""
          className="w-47.5 h-47.5 rounded-full mb-5"
        />
        <h1 className="text-2xl font-medium uppercase">
          {employeeDetails?.fullName}
        </h1>
        <p className="text-gray-400 text-[14px] lowercase mb-5">
          {employeeDetails?.email}
        </p>
        <p className="text-gray-200">Phone: {employeeDetails?.phoneNumber}</p>
        <p className="text-gray-200">
          Designation: {employeeDetails?.designation}
        </p>
        <p className="text-gray-200">
          Department: {employeeDetails?.department}
        </p>
        <p className="text-gray-200">
          joinDate: {employeeDetails?.joiningDate}
        </p>
        <p className="text-gray-200">
          Status: {employeeDetails?.status}{" "}
          {employeeDetails?.status === "active" && "🟢"}{" "}
          {employeeDetails?.status === "On Leave" && "🔵"}
          {employeeDetails?.status === "Resign" && "❤️"}
        </p>
      </div>
    </div>
  );
};

export default SingleEmployeeProfile;
