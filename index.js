const express = require("express");
const router  = require("./routes");
const mongoose  = require("mongoose");
require('dotenv').config();
const app = express();

const connectDB = async () => {
    await mongoose.connect(process.env.URI);
    console.log("DB is connected successfully");
}

connectDB();

app.use(express.json());
app.use("/api", router);

app.listen(5000,() => {
    console.log("server is running on port 5000");
});