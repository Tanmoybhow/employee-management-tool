import React from 'react'
import Login from './pages/Login'
import Signup from './pages/Signup'
import { RouterProvider } from 'react-router'
import { router } from './Route'
import Layout from './Layout'

const App = () => {
  return <RouterProvider router={router}/>
}

export default App
