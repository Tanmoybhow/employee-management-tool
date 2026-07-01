import { createBrowserRouter } from "react-router";
import Login from "./pages/Login";
import Signup from "./pages/Signup";
import Admin from "./pages/Admin";
import AdminHome from "./components/AdminHome";
import Employees from "./pages/Employees";
import AdminProfile from "./components/AdminProfile";
import Layout from "./Layout";
import EmployeeProfile from "./components/EmployeeProfile";
import TasksByEmployee from "./components/TasksByEmployee";
import EmployeeLayout from "./EmployeeLayout";
import Employee from "./pages/Employee/Employee";
import EmployeeHome from "./components/Employee/EmployeeHome";
import SingleEmployeeProfile from "./components/Employee/SingleEmployeeProfile";

export const router = createBrowserRouter([
  {
    path: "/",
    element: <Login />,
  },
  {
    path: "/signup",
    element: <Signup />,
  },
  {
    path: "/admin",
    element: <Layout />,
    children: [
      {
        element: <Admin />,
        children: [
          {
            index: true,
            element: <AdminHome />,
          },
          {
            path: "employees",
            element: <Employees />,
          },
          {
            path: "adminprofile",
            element: <AdminProfile />,
          },
          {
            path:"employees/:id",
            element:<EmployeeProfile/>
          },
          {
            path:"task/:id",
            element:<TasksByEmployee/>
          }
        ],
      },
    ],
  },
  {
    path:"/employee",
    element:<EmployeeLayout/>,
    children:[
      {
        element:<Employee/>,
        children:[
          {
             index:true,
             element:<EmployeeHome/>

          },
          {
            path:"employeeprofile",
            element:<SingleEmployeeProfile/>
          }
        ]
      }
    ]
  }
]);
