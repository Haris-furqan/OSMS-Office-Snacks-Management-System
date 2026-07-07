
const db = require("../../db/db");

async function placeOrder(req,res) {
    try
    {
        const employee_id = req.body.employee_id;
        const item_id = req.body.item_id;
        const quantity = req.body.quantity;
        await db.query("INSERT INTO orders(employee_id,item_id,quantity) VALUES(?,?,?)",[employee_id,item_id,quantity]);
        res.json({message:"Order has been placed"})
    }
    catch(err)
    {
        console.log(err);
        res.status(500).json({message:"Order was not placed successfully"});
    }
}

async function getAllOrders(req,res) {

    try {
        const [rows] = await db.query("SELECT * FROM orders" )
        if(rows.length===0)
        {
            return res.json({message:"There are no orders at this time"});
        }
        res.json(rows);
    } catch (err) {
        console.log(err)
        res.status(500).json({message:"Cannot fetch orders"})
    }

}

async function getPendingItems(req,res) {

    try {
        const [rows] = await db.query("SELECT o.order_id, e.name AS employee_name, i.item_name, o.quantity, o.status FROM orders o JOIN employees e ON o.employee_id = e.employee_id JOIN menu_items i ON o.item_id = i.item_id ORDER BY o.order_id DESC;" )
        if(rows.length===0)
        {
            return res.json({message:"There are no pending orders at this time"});
        }
        res.json(rows);
    } catch (err) {
        console.log(err)
        res.json({message:"Cannot get pending items"})
    }



}

async function getTodayOrders(req,res) {
    try
    {
        const today_date = new Date().toISOString().slice(0,10);
        const [rows] = await db.query("SELECT COUNT(*) as count FROM orders WHERE DATE(created_at)=?",[today_date]);
        return res.json({count:rows[0].count});
    }
    catch(err)
    {
        res.status(500).json({message:"could not get todays orders"})
    }

}
async function countTea(req,res) {
    try
    {
        const [rows] = await db.query("SELECT COUNT(*) as count FROM orders JOIN menu_items ON orders.item_id=menu_items.item_id WHERE item_name='Tea'");
        res.json({count:rows[0].count});
    }
    catch(err)
    {
        console.log(err)
        res.status(500).json({message:"Tea couldnt be counted"})
    }
}

async function countSnacks(req,res) {
    try
    {
        const [rows] = await db.query("SELECT COUNT(*) as count FROM orders JOIN menu_items ON orders.item_id=menu_items.item_id WHERE item_name!='Tea'");
        res.json({count:rows[0].count});
    }
    catch(err)
    {
        console.log(err)
        res.status(500).json({message:"Snacks couldnt be counted"})
    }
}

async function markDelivered(req,res) {
    try
    {
        const id = req.params.id
        const [rows] = await db.query("SELECT * FROM orders WHERE order_id=?",[id]);
        if(rows.length===0)
        {
            return res.status(404).json({message:"order not found"});
        }
        if(rows[0].status==='delivered')
        {
            return res.json({message:"Order is already delivered"});
        }
        await db.query("UPDATE orders SET status='delivered' WHERE order_id=?",[id]);

        res.json({message:"Order updated to delivered successfully"});
    }
    catch(err)
    {
        console.log(err);
        res.status(500).json({message:"Order could not be updated"});
    }
}



module.exports = {placeOrder,getPendingItems,markDelivered,getAllOrders,getTodayOrders,countSnacks,countTea};