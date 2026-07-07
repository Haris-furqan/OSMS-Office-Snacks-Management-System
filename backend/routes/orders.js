const {Router} = require("express");
const orderRouter = Router();
const {placeOrder,getTodayOrders,getPendingItems,markDelivered,getAllOrders,countSnacks,countTea} = require("../controller/orderController")
orderRouter.post("/",placeOrder);
orderRouter.get("/",getAllOrders);
orderRouter.get("/today",getTodayOrders);
orderRouter.get("/tea",countTea);
orderRouter.get("/snacks",countSnacks);
orderRouter.get("/pending",getPendingItems);
orderRouter.put("/:id",markDelivered);
module.exports = orderRouter;