const express = require("express");
const companyController = require("../controllers/companyController");

const companyRouter = express.Router();

companyRouter.post("/company",companyController.createCompany);
companyRouter.post("/user",companyController.createUser);

module.exports = companyRouter;