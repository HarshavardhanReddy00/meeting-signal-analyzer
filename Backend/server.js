require("dotenv").config();

const express = require("express");
const cors = require("cors");

const analyseRoute = require("./routes/analyse");

const app = express();

app.use(cors());
app.use(express.json());

app.use("/analyse", analyseRoute);

app.listen(5000, () => {
  console.log("Server running on port 5000");
});