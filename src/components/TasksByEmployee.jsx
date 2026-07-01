import React from "react";
import { useEffect } from "react";
import { useParams } from "react-router";
import { useSelector } from "react-redux";
import { useDispatch } from "react-redux";
import { RiDeleteBin6Line } from "react-icons/ri"
import { deleteTask, getTaskByEmployeeID } from "../store/thunkAdmin/tasks.thunk";
const TasksByEmployee = () => {
  const param = useParams();
  const dispatch = useDispatch();
  const taskByEmployeeID = useSelector(
    (state) => state.tasksSlice.taskByEmployeeID,
  );
  console.log(taskByEmployeeID);
  const handleGetTaskByEmployeeID = async () => {
    await dispatch(getTaskByEmployeeID(param.id));
  };

  useEffect(() => {
    handleGetTaskByEmployeeID();
  }, [param.id]);

  return <div className="flex-1 min-h-screen p-4 pl-80 pt-20 grid grid-cols-4 gap-4">
    {taskByEmployeeID===null || taskByEmployeeID.length===0?<h1>No task assign to this employee</h1>:
    taskByEmployeeID?.map((task)=>{
        return <SingleEmployeeTasksCard task={task}/>
    })}
  </div>;
};



export default TasksByEmployee;


export const SingleEmployeeTasksCard = ({task}) => {
     const param = useParams();
     const dispatch = useDispatch()
    const handleDeleteTask = (id)=>{
        dispatch(deleteTask(id));
        dispatch(getTaskByEmployeeID(param.id));
    
  }
  return (
    <div className="max-w-[300px] h-[300px] bg-gray-200 rounded p-4 flex flex-col items-start">
      <div className="flex justify-between w-full">
        <div className="px-4 py-2 bg-green-600 rounded">{task.taskType}</div>
        <div className="w-[30px] h-[30px] flex justify-center items-center cursor-pointer">
            <RiDeleteBin6Line className="text-2xl text-red-600" onClick={()=>handleDeleteTask(task.id)}/>
        </div>
      </div>
      <p className="my-4 text-black flex-1">
        {task.taskContent}
      </p>
      <div className="px-4 py-2  bg-red-600 rounded">{task.taskStatus}</div>
    </div>
  );
};
