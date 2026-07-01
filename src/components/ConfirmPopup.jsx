import React from "react";
import { useDispatch, useSelector } from "react-redux";
import { closeConfirmPopup } from "../store/popup Reducer/confirmPopup.slice";
import {
  getEmployees,
  deleteEmployee,
} from "../store/thunkAdmin/employees.thunk";

const ConfirmPopup = () => {
  const dispatch = useDispatch();
  const confirmPopup = useSelector((state) => state.confirmPopup.confirmPopup);

  console.log(confirmPopup);
  const handleDeleteEmployee = async () => {
    console.log("click Hch");
    await dispatch(deleteEmployee(confirmPopup));
    await dispatch(getEmployees());
    dispatch(closeConfirmPopup());
  };

  if (!confirmPopup) return;
  return (
    <div
      onClick={() => dispatch(closeConfirmPopup())}
      className="w-full h-full bg-black/60 fixed top-0 left-0 flex justify-center items-center"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="card w-96 bg-base-100 card-md shadow-sm"
      >
        <div className="card-body">
          <h2 className="card-title">Delete Employee</h2>
          <p>Are sure want to delete ?</p>
          <div className="justify-end card-actions">
            <button
              className="btn btn-primary"
              onClick={() => dispatch(closeConfirmPopup())}
            >
              No
            </button>
            <button className="btn btn-primary" onClick={handleDeleteEmployee}>
              Yes
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ConfirmPopup;
