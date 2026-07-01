import { createAsyncThunk } from "@reduxjs/toolkit";
import {
  collection,
  getDocs,
  query,
  updateDoc,
  where,
  doc,
  getDoc,
} from "firebase/firestore";
import { auth, db } from "../../firebase/firebase";
import {
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
} from "firebase/auth";
import { useNavigate } from "react-router";

export const loginEmployee = createAsyncThunk(
  "loginEmployeeSlice/loginEmployee",
  async (details, thunkAPI) => {
    const q = query(
      collection(db, "employees"),
      where("email", "==", details.email),
    );
    const employeeRef = await getDocs(q);
    if (!employeeRef.empty) {
      console.log(employeeRef.docs[0].data());
      const employeeDoc = employeeRef.docs[0];
      const employeeData = employeeDoc.data();
      if (!employeeData.accountCreate) {
        try {
          const userCredential = await createUserWithEmailAndPassword(
            auth,
            details.email.trim().toLowerCase(),
            details.password,
          );
          console.log(userCredential.user.uid);
          await updateDoc(doc(db, "employees", employeeDoc.id), {
            accountCreate: true,
            uid: userCredential.user.uid,
          });
        } catch (error) {
          console.log(error.code);
          console.log(error.message);
        }
      } else if(employeeData.accountCreate){
        try {
          await signInWithEmailAndPassword(
            auth,
            details.email,
            details.password,
          );
        } catch (error) {
          console.log(error);
        }
      }
    } else {
      alert("employee not found");
    }
    console.log(details);
  },
);

export const getCurrentEmployee = createAsyncThunk(
  "loginEmployeeSlice/getCurrentEmployee",
  async (uid, thunkAPI) => {
    try {
      const q = query(collection(db, "employees"),where("uid","==",uid))
      const docSnaps = await getDocs(q);
      if (docSnaps.empty) {
        return thunkAPI.rejectWithValue("employee not found");
      }
      console.log(docSnaps.docs[0]?.data());
      console.log(docSnaps.docs[0]?.id)
      return {...docSnaps.docs[0]?.data(),
        id:docSnaps.docs[0]?.id
      };
    } catch (error) {
      return thunkAPI.rejectWithValue("Somthing wrong");
    }
  },
);

