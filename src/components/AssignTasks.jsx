import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { collection, getDocs, where, query } from "firebase/firestore";
import { db } from "../firebase/firebase";
import { getTaskByEmployeeID } from "../store/thunkAdmin/tasks.thunk";
import { Link } from "react-router";

const AssignTasks = ({ emp }) => {
  const currentUserData = useSelector((state) => state.adminLogin.currentAdmin);
  const taskByEmployeeID = useSelector(state=> state.tasksSlice.taskByEmployeeID);

  const dispatch = useDispatch();


  const [employeeTask, setEmployeeTask] = useState([]);

useEffect(() => {
  const getTask = async () => {
    const q = query(
      collection(db, "tasks"),
      where("assignTo", "==", emp.id)
    );

    const snapshot = await getDocs(q);

    const data = snapshot.docs.map((doc) => ({
      id: doc.id,
      ...doc.data(),
    }));

    setEmployeeTask(data);
  };

  getTask();
}, [emp.id]);

  
  return (
    <tr className={`${employeeTask?.length===0 && "hidden"}`}>
      <td>{emp.fullName}</td>
      <td>{employeeTask?.length}</td>
      <td>{employeeTask?.filter((t) => t.taskStatus === "completed").length}</td>
      <td>{employeeTask?.filter((t) => t.taskStatus === "pending").length}</td>
      <td>{employeeTask?.filter((t) => t.taskStatus === "rejected").length}</td>
      <td>
        <Link className="btn btn-primary" to={`/admin/task/${emp.id}`}>View</Link>
      </td>
    </tr>
  );
};

export default AssignTasks;
