const {Router} = require("express");
const getAllEmployees = require("../controller/employeesController");
const employeesRouter = Router();

employeesRouter.get("/",getAllEmployees);

module.exports = employeesRouter;