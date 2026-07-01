import { createAsyncThunk } from "@reduxjs/toolkit";
import { createUserWithEmailAndPassword } from "firebase/auth";
import { auth, db } from "../../firebase/firebase";
import { doc, setDoc } from "firebase/firestore";

export const addAdmin = createAsyncThunk(
  "adminSignup/addAdmin",
  async (adminDetails, thunkAPI) => {
    try {
      // console.log(adminDetails.email,adminDetails.password)
      const userCredential = await createUserWithEmailAndPassword(
        auth,
        adminDetails.email,
        adminDetails.password,
      );
      const user = userCredential.user;
      await setDoc(doc(db, "admins", user.uid), {
        uid: user.uid,
        fullName: adminDetails.fullName,
        email: adminDetails.email,
        phoneNumber: adminDetails.phoneNumber,
        department: adminDetails.department,
        imgURL: adminDetails.imgURL,
        joinDate: adminDetails.JoinDate,
      });
    } catch (error) {
      return thunkAPI.rejectWithValue(error.message);
    }
  },
);
