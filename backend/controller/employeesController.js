const db = require("../../db/db");

async function getAllEmployees(req,res) {
    try
    {
    const [rows] = await db.query("SELECT * FROM employees");
    if(rows.length===0)
    {
        res.status(404).json("Employees Not found");
    }
    res.json(rows)
    }
    catch(err)
    {
        console.log(err);
        res.json(rows);
    }
}

module.exports = getAllEmployees;