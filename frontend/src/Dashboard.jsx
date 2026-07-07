import axios from "axios";
import { useEffect } from "react";
import { useState } from "react";
const Dashboard = () => {

   
    const [orderCount,setOrderCount] = useState(0);
    const [teaCount,setTeaCount] = useState(0);
    const [snacksCount,setSnacksCount] = useState(0);
    useEffect(()=>{

        const countTodayOrders = async () =>
            {
                // const res = await axios.get("http://localhost:8000/api/orders/");
                // const orders = res.data;
                // const today = new Date().toISOString().split('T')[0];
                // const todayOrders = orders.filter((o)=>o.created_at.split('T')[0]===today);
                // setOrderCount(todayOrders.length);

                const res = await axios.get("http://localhost:8000/api/orders/today");
                setOrderCount(res.data.count);
            }

        const countTeas = async () => 
        {
            const res = await axios.get("http://localhost:8000/api/orders/tea");
            setTeaCount(res.data.count);
        }

        const countSnacks = async () => 
        {
            const res = await axios.get("http://localhost:8000/api/orders/snacks");
            setSnacksCount(res.data.count);
        }
        
            countTodayOrders();
            countSnacks();
            countTeas();
        },[])

    return (
    <div className="min-h-screen bg-[#faf9ff] px-10 py-12">

      {/* Heading */}
      <div className="mb-10">
        <p className="font-bebas text-xs tracking-[4px] text-purple-300 mb-1">CANTEEN SYSTEM</p>
        <h1 className="font-bebas text-6xl text-purple-950 leading-none">DASHBOARD</h1>
        <div className="w-14 h-1 bg-purple-500 rounded-full mt-3" />
      </div>

      {/* Cards */}
      <div className="grid grid-cols-3 gap-6 max-w-4xl">

        {/* Total Orders Today */}
        <div className="bg-white border-2 border-purple-100 rounded-2xl p-6 flex flex-col gap-3">
          <div className="w-10 h-10 bg-purple-50 rounded-xl flex items-center justify-center">
            <svg className="w-5 h-5 text-purple-600" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
            </svg>
          </div>
          <p className="font-bebas text-sm tracking-widest text-purple-300">TOTAL ORDERS TODAY</p>
          <p className="font-bebas text-6xl text-purple-950 leading-none">{orderCount}</p>
        </div>

        {/* Total Tea Orders */}
        <div className="bg-white border-2 border-amber-100 rounded-2xl p-6 flex flex-col gap-3">
          <div className="w-10 h-10 bg-amber-50 rounded-xl flex items-center justify-center">
            <svg className="w-5 h-5 text-amber-500" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" d="M17 8h1a4 4 0 010 8h-1M3 8h14v9a4 4 0 01-4 4H7a4 4 0 01-4-4V8zM6 1v3M10 1v3M14 1v3" />
            </svg>
          </div>
          <p className="font-bebas text-sm tracking-widest text-amber-300">TOTAL TEA ORDERS</p>
          <p className="font-bebas text-6xl text-amber-500 leading-none">{teaCount}</p>
        </div>

        {/* Total Snack Orders */}
        <div className="bg-white border-2 border-teal-100 rounded-2xl p-6 flex flex-col gap-3">
          <div className="w-10 h-10 bg-teal-50 rounded-xl flex items-center justify-center">
            <svg className="w-5 h-5 text-teal-600" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" />
            </svg>
          </div>
          <p className="font-bebas text-sm tracking-widest text-teal-400">TOTAL SNACK ORDERS</p>
          <p className="font-bebas text-6xl text-teal-600 leading-none">{snacksCount}</p>
        </div>

      </div>
    </div>
  );
};

export default Dashboard;