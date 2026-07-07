import { useEffect, useState } from "react";
import axios from "axios";
import { toast } from "react-toastify";

const ManageOrders = () => {
    const [orders, setOrders] = useState([]);

    useEffect(() => {
        const getOrders = async () => {
            try {
                const res = await axios.get("http://localhost:8000/api/orders/pending");
                setOrders(res.data);
            } catch (err) {
                console.log(err);
                toast.success(err.message);
            }
        };
        getOrders();
    }, []);

    const statusStyles = {
        pending: "bg-amber-50 text-amber-700 border border-amber-200",
        delivered: "bg-teal-50 text-teal-700 border border-teal-200",
    };

    const handleDeliver = async (id) =>
    {
        try
        {
            const res = await axios.put(`http://localhost:8000/api/orders/${id}`);
            setOrders(orders.map((o)=>o.order_id==id?{...o,status:'delivered'}:o));
        }
        catch(err)
        {
            console.log(err);
            toast.error(err.message);
        }
    }
    return (
        <div className="min-h-screen bg-[#faf9ff] px-10 py-12">

            {/* Heading */}
            <div className="mb-8">
                <p className="font-bebas text-xs tracking-[4px] text-purple-300 mb-1">CANTEEN SYSTEM</p>
                <h1 className="font-bebas text-6xl text-purple-950 leading-none">MANAGE ORDERS</h1>
                <div className="w-14 h-1 bg-purple-500 rounded-full mt-3" />
            </div>

            {/* Table */}
            <div className="bg-white border-2 border-purple-100 rounded-2xl overflow-hidden">

                {/* Table head */}
                <div className="grid grid-cols-5 bg-purple-50 px-6 py-3 border-b-2 border-purple-100">
                    {["Order ID", "Employee", "Item", "Quantity", "Status"].map((col) => (
                        <p key={col} className="font-bebas text-sm tracking-widest text-purple-400">{col}</p>
                    ))}
                </div>

                {/* Rows */}
                {orders.length === 0 ? (
                    <div className="flex flex-col items-center justify-center py-20 gap-2">
                        <p className="font-bebas text-3xl text-purple-200">NO ORDERS YET</p>
                        <p className="text-sm text-purple-300">Orders will appear here once placed</p>
                    </div>
                ) : (
                    orders.map((order, i) => (
                        <div
                            key={order.order_id}
                            className={`grid grid-cols-5 items-center px-6 py-4 border-b border-purple-50 transition-colors duration-150 hover:bg-purple-50/50 ${i % 2 === 0 ? "bg-white" : "bg-[#faf9ff]"
                                }`}
                        >
                            <p className="font-bebas text-lg text-purple-950 tracking-wide">
                                #{order.order_id}
                            </p>
                            <div className="flex items-center gap-2">
                                <div className="w-8 h-8 rounded-lg bg-purple-100 flex items-center justify-center text-xs font-bold text-purple-700">
                                    {order.employee_name?.split(" ").map((w) => w[0]).join("").toUpperCase()}
                                </div>
                                <p className="text-sm font-semibold text-gray-800">{order.employee_name}</p>
                            </div>
                            <p className="text-sm font-semibold text-gray-800">{order.item_name}</p>
                            <p className="text-sm font-semibold text-gray-800">{order.quantity}</p>
                            <div>
                            <span className={`text-xs font-bold px-3 py-1 rounded-full w-fit capitalize ${statusStyles[order.status] ?? "bg-gray-100 text-gray-500"}`}>
                                {order.status} 
                            </span>
                            <button
                              onClick={() => handleDeliver(order.order_id)}
                              disabled={order.status === "delivered"}
                              className={` ml-6 font-bebas text-sm tracking-wide px-4 py-1.5 rounded-xl transition-all duration-150
                                ${order.status === "delivered"
                                  ? "bg-gray-100 text-gray-300 cursor-not-allowed"
                                  : "bg-teal-500 hover:bg-teal-600 active:scale-95 text-white cursor-pointer"
                                }`}
                            >
                              {order.status === "delivered" ? "DELIVERED" : "DELIVER →"}
                            </button>
                            </div>
                            

                        </div>
                    ))
                )}
            </div>
        </div>
    );
};

export default ManageOrders;