import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { onAuthStateChanged } from "firebase/auth";
import { getCurrentEmployee } from "../../store/thunkEmployee/loginEmployee.thunk";
import { auth, db } from "../../firebase/firebase";
import {
  collection,
  doc,
  getDocs,
  query,
  updateDoc,
  where,
} from "firebase/firestore";
import Loader from "../Loader";

const EmployeeHome = () => {
  const dispatch = useDispatch();
  const loader = useSelector(state=>state.loginEmployeeSlice.loading);
  const [assignTasks, setAssignTask] = useState([]);

  const employeeData = useSelector(
    (state) => state.loginEmployeeSlice.currentEmployee,
  );

  const getAssignedTask = async () => {
    const q = await query(
      collection(db, "tasks"),
      where("assignTo", "==", employeeData?.id),
    );
    const docSnaps = await getDocs(q);
    console.log(docSnaps.docs);
    setAssignTask(docSnaps.docs);
  };

  useEffect(() => {
    getAssignedTask();
    console.log(employeeData);
  }, [employeeData]);

  return (
    <div className="flex-1 min-h-screen p-4 pl-80 pt-20">
      {loader && <Loader/>}
      <h1 className="text-4xl mb-5">
        Hi 👋 {employeeData?.fullName} (Employee)
      </h1>
      <div className="w-full grid grid-cols-2 gap-6">
        <div className=" h-50 bg-red-600 p-4 rounded-xl">
          <h1 className="text-4xl">Pending</h1>
          <h1 className="text-3xl mt-5">
            {
              assignTasks.filter((doc) => doc.data().taskStatus === "pending")
                .length
            }
          </h1>
        </div>
        <div className=" h-50 bg-green-600 p-4 rounded-xl">
          <h1 className="text-4xl">Completed</h1>
          <h1 className="text-3xl mt-5">
            {
              assignTasks.filter((doc) => doc.data().taskStatus === "completed")
                .length
            }
          </h1>
        </div>
        <div className=" h-50 bg-amber-600 p-4 rounded-xl">
          <h1 className="text-4xl">Rejected</h1>
          <h1 className="text-3xl mt-5">
            {
              assignTasks.filter((doc) => doc.data().taskStatus === "rejected")
                .length
            }
          </h1>
        </div>
      </div>

      <div className="my-4 grid grid-cols-3 gap-4">
        {assignTasks.length > 0 &&
          assignTasks.map((doc) => {
            return <TaskInfoCard details={doc.data()} id={doc.id} getAssignedTask={getAssignedTask}/>;
          })}
      </div>
    </div>
  );
};

export default EmployeeHome;

const TaskInfoCard = ({ details, id ,getAssignedTask}) => {
  console.log(id);
  const handleCompleteTask = async (activity) => {
    try {
      await updateDoc(doc(db, "tasks", id), {
        ...details,
        taskStatus: activity,
      });
      getAssignedTask();
      alert("Done");
    } catch (error) {
      alert("Something went wrong");
      console.log(error);
    }
  };

  return (
    <div className="h-75p-4 pt-0 bg-gray-200 flex flex-col items-start rounded">
      <div className="px-4 py-3 bg-red-800 rounded-bl rounded-br">
        {details.taskType}
      </div>
      <p className="my-4 flex-1 text-gray-800 px-3">{details.taskContent}</p>

       {(details.taskStatus==="completed" || details.taskStatus==="rejected") && <button
          className="btn btn-info"
        >
          {details.taskStatus}
        </button>}

      <div className="flex gap-4">
        <button
          className="btn btn-success"
          onClick={() => handleCompleteTask("completed")}
          disabled={details.taskStatus==="completed" || details.taskStatus==="rejected"}
        >
          Completed
        </button>
        <button
          className="btn btn-primary"
          onClick={() => handleCompleteTask("rejected")}
          disabled={details.taskStatus==="completed" || details.taskStatus==="rejected"}
        >
          Rejected
        </button>
      </div>
    </div>
  );
};
