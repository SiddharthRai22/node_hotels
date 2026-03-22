const express = require("express");
const app = express();
const db = require("./db");

const bodyParser = require("body-parser");
app.use(bodyParser.json()); // req.body

app.get("/", function (req, res) {
  res.send("Welcome to my Hotel");
});

// Import the person and menu router file
const personRoutes = require("./routes/personRoutes");
const menuRouters = require("./routes/menuItemRoutes");

// use the routers
app.use("/person", personRoutes);
app.use("/menu", menuRouters);

app.listen(3000, () => {
  console.log("listening on port 3000");
});
