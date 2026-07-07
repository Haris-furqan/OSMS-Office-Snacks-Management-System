import React from 'react'
import { Routes, Route } from 'react-router-dom'
import { ToastContainer } from 'react-toastify' // Import ToastContainer
import 'react-toastify/dist/ReactToastify.css'  // Import the required CSS styles
import NavBar from './NavBar'
import PlaceOrderScreen from './PlaceOrderScreen'
import ManageOrders from './ManageOrders'
import Dashboard from './Dashboard'

const App = () => {
  return (
    <>
      {/* ToastContainer replaces Toaster */}
      <ToastContainer position="top-right" autoClose={3000} />
      
      <NavBar />
      <Routes>
        <Route path='/' element={<PlaceOrderScreen />} />
        <Route path='/manage' element={<ManageOrders />} />
        <Route path='/dashboard' element={<Dashboard />} />
      </Routes>
    </>
  )
}

export default App