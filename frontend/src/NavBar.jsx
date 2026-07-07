import React from 'react'
import { Link } from 'react-router-dom'

const NavBar = () => {
  return (
    
    <nav className="w-full bg-white border-b-2 border-purple-100 px-10 py-4 flex items-center justify-between sticky top-0 z-50">
  
  <p className="font-bebas text-2xl text-purple-950 tracking-widest">CANTEEN SYSTEM</p>

  <div className="flex items-center gap-3">
    <Link  to={"/dashboard"} className="font-bebas text-lg tracking-wide text-purple-400 hover:text-purple-700 px-5 py-2 rounded-xl hover:bg-purple-50 transition-all duration-150">
      DASHBOARD
    </Link>
    <Link to={"/manage"} className="font-bebas text-lg tracking-wide text-purple-400 hover:text-purple-700 px-5 py-2 rounded-xl hover:bg-purple-50 transition-all duration-150">
      MANAGE ORDERS
    </Link>
    <Link to={"/"} className="font-bebas text-lg tracking-wide bg-purple-600 hover:bg-purple-700 text-white px-6 py-2 rounded-xl active:scale-95 transition-all duration-150">
      PLACE ORDER
    </Link>
  </div>

</nav>
  )
}

export default NavBar