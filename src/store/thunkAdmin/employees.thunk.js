import { createAsyncThunk } from "@reduxjs/toolkit";
import { db } from "../../firebase/firebase";
import { doc, addDoc, getDocs, deleteDoc, updateDoc,where,query} from "firebase/firestore";
import { collection } from "firebase/firestore";


export const saveEmployee = createAsyncThunk(
    "employeesSlice/saveEmployee",
    async(details,thunkAPI)=>{
        try{
        const data= await addDoc(collection(db,"employees"),details);

        }catch(error){
            return thunkAPI.rejectWithValue("Something is wrong")
        }


    }
) 


export const getEmployees = createAsyncThunk(
    "employeesSlice/getEmployees",
    async(uid,thunkAPI)=>{
        try{
            const q = query(collection(db,"employees"),
        where("createdBy","==",uid))
        const snapShot= await getDocs(q);
        const employees = snapShot.docs.map((doc)=>({
            id:doc.id,
            ...doc.data(),
        }));
        return employees;

        }catch(error){
            return thunkAPI.rejectWithValue("Something is wrong")
        }


    }
) 


export const deleteEmployee = createAsyncThunk(
    "employeesSlice/deleteEmployee",
    async(employeeID,thunkAPI)=>{
        try{
        await deleteDoc(doc(db,"employees",employeeID));
        return employeeID;

        }catch(error){
            return thunkAPI.rejectWithValue("Something is wrong")
        }


    }
) 


export const updateEmployee = createAsyncThunk(
    "employeesSlice/updateEmployee",
    async(employee,thunkAPI)=>{
        try{
            const {id,...data} = employee;
        await updateDoc(doc(db,"employees",id),data)
        return employee;

        }catch(error){
            return thunkAPI.rejectWithValue("Something is wrong")
        }


    }
) 