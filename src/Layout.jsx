import React from "react";
import Navbar from "./components/Navbar";
import Admin from "./pages/Admin";
import { Outlet, useNavigate } from "react-router";
import { useDispatch } from "react-redux";
import { auth } from "./firebase/firebase";
import { onAuthStateChanged } from "firebase/auth";
import { getCurrentAdmin } from "./store/thunkAdmin/loginAdmin.thunk";
import { useEffect } from "react";
const Layout = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (user) => {
      if (user) {
        await dispatch(getCurrentAdmin(user.uid));
        navigate("/admin");
      }
    });
    return unsubscribe;
  }, [dispatch]);
  return (
    <>
      <Navbar />
      <Outlet />
    </>
  );
};

export default Layout;
