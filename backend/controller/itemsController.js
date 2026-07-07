const db = require("../../db/db");

async function getAllItems(req,res) {
    try
    {
        const [rows] = await db.query("SELECT * FROM menu_items");
        res.json(rows)
    }
    catch(err)
    {
        console.log(err);
        res.status(500).json("Menu Items can not be retrieved at this moment")
    }
}

module.exports = {getAllItems}    

