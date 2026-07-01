import { createAsyncThunk } from "@reduxjs/toolkit";
import { signInWithEmailAndPassword } from "firebase/auth";
import { auth, db } from "../../firebase/firebase";
import { doc, getDoc } from "firebase/firestore";

export const getAdmin = createAsyncThunk(
  "adminLogin/getAdmin",
  async (adminDetails, thunkAPI) => {
    try {
      // console.log(adminDetails.email,adminDetails.password)
      const userCredential = await signInWithEmailAndPassword(
        auth,
        adminDetails.email,
        adminDetails.password,
      );
      const user = userCredential.user;
      const docSnaps = await getDoc(doc(db, "admins", user.uid));
      if (!docSnaps.exists()) {
        return thunkAPI.rejectWithValue("Admins not found 01");
      }

      if (docSnaps.data().role !== adminDetails.role) {
        return thunkAPI.rejectWithValue(
          "You are not authorized to access admin panel",
        );
      }
      return docSnaps.data();
    } catch (error) {
      return thunkAPI.rejectWithValue(error.message);
    }
  },
);

export const getCurrentAdmin = createAsyncThunk(
    "adminLogin/getCurrentAdmin",
    async(uid,thunkAPI)=>{
        try{
        const docSnaps = await getDoc(doc(db, "admins", uid));
        if (!docSnaps.exists()) {
        return thunkAPI.rejectWithValue("Admins not found 02");
      }
      return docSnaps.data();
    }catch(error){
        return thunkAPI.rejectWithValue(error.message);
    }

    }

)

export const logoutAdmin = createAsyncThunk(
    "adminLogin/logoutAdmin",
    async(uid,thunkAPI)=>{
        try{
        const docSnaps = await getDoc(doc(db, "admins", uid));
        if (!docSnaps.exists()) {
        return thunkAPI.rejectWithValue("Admin not found 03");
      }
      return docSnaps.data();
    }catch(error){
        return thunkAPI.rejectWithValue(error.message);
    }

    }

)



