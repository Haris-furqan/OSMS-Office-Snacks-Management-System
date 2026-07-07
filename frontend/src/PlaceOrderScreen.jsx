import React from 'react'
import Dropdown from './DropDown'
import axios from 'axios';
import { useEffect } from 'react'
import { useState } from 'react';
import { toast } from 'react-toastify';
import { Toaster } from 'react-hot-toast';
const PlaceOrderScreen = () => {

    const [employees,setEmployees] = useState([]);
    const [items,setItems] = useState([]);
    const [quantity,setQuantity] = useState()
    const[employeeId,setEmployeeId] = useState();
    const [itemId,setItemId] = useState();
    useEffect(() => {
        const getEmployees = async() =>
        {
            try
            {
                const res = await axios.get("http://localhost:8000/api/employees");
                setEmployees(res.data)
            }
            catch(err)
            {
                console.log(err);
                toast.error(err.message);
            }
        }

        const getItems = async() =>
        {
            try
            {
                const res = await axios.get("http://localhost:8000/api/items");
                setItems(res.data);
            }
            catch(err)
            {
                console.log(err);
                toast.error(err.message);
            }
        }

        getEmployees();
        getItems();

    }, []);

    const handlePlaceOrder = async() =>
    {
        try
        {
          if(employeeId==null || quantity==null || itemId==null)
          {
            return toast.error("no field can be null")
          }
        const res = await axios.post("http://localhost:8000/api/orders",{
            employee_id:employeeId,
            item_id:itemId,
            quantity:quantity
        });
        toast.success("Order has been placed")
        }
        catch(err)
        {
            console.log(err);
            toast.error(err.message);
        }


    }
    
  return (
  <div className="min-h-screen bg-[#faf9ff] flex flex-col items-center justify-center gap-10 px-8  py-16">

  {/* Page heading */}
  <div className="text-center ">
    <p className="font-bebas text-xs tracking-[4px] text-purple-300 mb-1">CANTEEN SYSTEM</p>
    <h1 className="font-bebas text-7xl text-purple-950 leading-none">PLACE YOUR ORDER</h1>
    <div className="w-14 h-1 bg-purple-500 rounded-full mx-auto mt-3" />
  </div>

  {/* Two column cards */}
  <div className="grid grid-cols-2 gap-6 w-full max-w-2xl">

    {/* Employee card */}
    <div className="bg-white border-2 border-purple-200 rounded-2xl p-6">
      <div className="flex items-center gap-3 mb-4">
        <div className="w-9 h-9 bg-purple-50 rounded-xl flex items-center justify-center">
          <svg className="w-5 h-5 text-purple-600" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
          </svg>
        </div>
        <div>
          <p className="font-bebas text-xl text-purple-950 leading-none">SELECT EMPLOYEE</p>
          <p className="text-[11px] text-purple-300">Who's ordering?</p>
        </div>
      </div>
      <Dropdown
        items={employees}
        labelKey="name"
        valueKey="employee_id"
        subKey="department"
        placeholder="Select employee"
        accentColor="#7C3AED"
        onChange={(id) => setEmployeeId(id)}
      />
    </div>

    {/* Snack card */}
    <div className="bg-white border-2 border-teal-200 rounded-2xl p-6">
      <div className="flex items-center gap-3 mb-4">
        <div className="w-9 h-9 bg-teal-50 rounded-xl flex items-center justify-center">
          <svg className="w-5 h-5 text-teal-600" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" />
          </svg>
        </div>
        <div>
          <p className="font-bebas text-xl text-teal-900 leading-none">SELECT SNACK</p>
          <p className="text-[11px] text-teal-400">What are you having?</p>
        </div>
      </div>
      <Dropdown
        items={items}
        labelKey="item_name"
        valueKey="item_id"
        placeholder="Select snack"
        accentColor="#0F6E56"
        onChange={(id) => setItemId(id)}
      />
  
  </div>

    </div>

     <div className="flex flex-col items-center gap-2">
  <p className="font-bebas text-xl text-purple-950 tracking-wide">QUANTITY</p>
  <input
    type="number"
    min={1}
    value={quantity}
    onChange={(e) => setQuantity(e.target.value)}
    className="w-32 border-2 border-purple-200 rounded-2xl px-4 py-3 text-purple-950 font-bold text-lg text-center focus:outline-none focus:border-purple-500 focus:ring-4 focus:ring-purple-100 transition-all duration-200"
  />
</div>

  {/* Submit */}
  <button
    onClick={handlePlaceOrder}
    className="font-bebas text-2xl tracking-widest bg-purple-600 hover:bg-purple-700 active:scale-95 text-white px-14 py-4 rounded-2xl transition-all duration-150"
  >
    PLACE ORDER →
  </button>

</div>
  )
}

export default PlaceOrderScreen