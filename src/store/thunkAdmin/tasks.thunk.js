import { createAsyncThunk } from "@reduxjs/toolkit";
import { db } from "../../firebase/firebase";
import {
  collection,
  addDoc,
  getDocs,
  where,
  query,
  getDoc,
  doc,
  deleteDoc
} from "firebase/firestore";

export const addTasks = createAsyncThunk(
  "tasksSlice/addTasks",
  async (taskDetails, thunkAPI) => {
    try {
      await addDoc(collection(db, "tasks"), taskDetails);
    } catch (error) {
      return thunkAPI.rejectWithValue("Something is wrong");
    }
  },
);

export const getTasks = createAsyncThunk(
  "tasksSlice/getTasks",
  async (uid, thunkAPI) => {
    try {
      const q = query(collection(db, "tasks"), where("assignBy", "==", uid));
      const docRefs = await getDocs(q);
      const data = docRefs.docs.map((doc) => {
        console.log(doc.data());
        return {
          id: doc.id,
          ...doc.data(),
        };
      });

      return data;
    } catch (error) {
      return thunkAPI.rejectWithValue("Something is wrong");
    }
  },
);

export const getTaskByEmployeeID = createAsyncThunk(
  "tasksSlice/getTaskByEmployeeID",
  async (empID,thunkAPI) => {
    try {
      const q = query(collection(db, "tasks"), where("assignTo", "==", empID));
      const docsRef = await getDocs(q);
      const data = docsRef.docs.map((doc) => {
        return {
          id: doc.id,
          ...doc.data(),
        };
      });
      return data;
    } catch (error) {
      return thunkAPI.rejectWithValue("Something is wrong")
    }
  },
);


export const deleteTask = createAsyncThunk(
  "tasksSlice/deleteTask",
  async (taskID,thunkAPI) => {
    try {
      await deleteDoc(doc(db,"tasks",taskID));
      return taskID;
    } catch (error) {
      return thunkAPI.rejectWithValue("Something is wrong")
    }
  },
);

