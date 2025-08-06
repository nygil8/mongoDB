const Company = require("../models/companyModels");
const User = require("../models/userModels");

const companyController = {
  createCompany: async (req, res) => {
    try {
      const { companyname, location,type, users } = req.body;
      console.log(req.body)
      if (!companyname || !location || !type) {
        res.status(404).send("error1");
      }

      const companyCreated = await Company.create({
        companyname,
        location,
        type,
        users,
      });
      console.log("hello",companyCreated);
      if (!companyCreated) {
        res.status(503).send("company not created");
      }

      res.status(201).send(companyCreated);
    } catch (error) {
      console.log("company creation error", error);
      res.status(500).send(error.message);
    }
  },
  createUser: async (req, res) => {
    try {
      const { username, designation, experience, salary, company } = req.body;
      if (!username || !designation || !experience || !salary || !company ) {
        res.status(404).send("error1");
      }

      const userCreated = await User.create({
        username,
        designation,
        experience,
        salary,
        company,
      });
      if (!userCreated) {
        res.status(503).send("user not created");
      }

      res.status(201).send(userCreated);
    } catch (error) {
      console.log("user creation error", error);
      res.status(500).send("internal server error");
    }
  },
};
module.exports = companyController;
