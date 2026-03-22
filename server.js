const express = require("express");
const app = express();
const db = require("./db");
// import dotenv file and config
require("dotenv").config();

const bodyParser = require("body-parser");
app.use(bodyParser.json()); // req.body
const PORT = process.env.PORT || 3000;

app.get("/", function (req, res) {
  res.send("Welcome to my Hotel");
});

// Import the person and menu router file
const personRoutes = require("./routes/personRoutes");
const menuRouters = require("./routes/menuItemRoutes");

// use the routers
app.use("/person", personRoutes);
app.use("/menu", menuRouters);

app.listen(PORT, () => {
  console.log("listening on port 3000");
});
