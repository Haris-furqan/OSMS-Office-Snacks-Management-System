const express = require('express');
const app = express();
const cors = require('cors')
const itemRouter = require("./routes/menu")
const orderRouter = require("../backend/routes/orders");
const employeesRouter = require('./routes/employees');
app.use(express.urlencoded({ extended: true }));
app.use(express.json())
app.use(cors())
app.get('/api', (req, res) => {
  res.send('Hello World');
});

app.use("/api/items",itemRouter);
app.use("/api/orders",orderRouter);
app.use("/api/employees",employeesRouter);

const PORT = 8000;
app.listen(PORT, (err) => {
if(err)
{
console.log(err)
}
  console.log(`Server running on port `+PORT);
});