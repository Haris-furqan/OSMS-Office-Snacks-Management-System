const {Router} = require('express');
const menuRouter = Router();
const {getAllItems} = require("../controller/itemsController")

menuRouter.get("/",getAllItems);

module.exports = menuRouter