const express =  require("express");
const companyRouter = require("./companyRoutes");
const router =  express.Router();

router.use("/", companyRouter);

module.exports = router;

