const express = require("express");
const router = express.Router();

const MenuItem = require("./../models/MenuItem");

// POST route to add a menu
router.post("/", async (req, res) => {
  try {
    const data = req.body; // Assuming the request body contains the menu data

    // Create a new menu document using a mongoose model
    const newMenu = new MenuItem(data);

    // save the new menu to the database
    const response = await newMenu.save();
    console.log("menu data save");
    res.status(200).json({ response });
  } catch (err) {
    console.log(err);
    res.status(500).json({ error: "Internal server error" });
  }
});

// GET method to get a menu data from database
router.get("/", async (req, res) => {
  try {
    const data = await MenuItem.find();
    console.log("data fetched");
    res.status(200).json({ data });
  } catch (err) {
    console.log(err);
    res.status(500).json({ error: "Internal server error" });
  }
});

// Parametrised API call
router.get("/:foodTaste", async (req, res) => {
  try {
    const foodTaste = req.params.foodTaste; // Extract the workType from the URL parameter
    if (foodTaste == "sweet" || foodTaste == "spicy" || foodTaste == "sour") {
      const response = await MenuItem.find({ taste: foodTaste });
      console.log("response fetched");
      res.status(200).json(response);
    } else {
      res.status(404).json({ error: "Invalid taste type" });
    }
  } catch (err) {
    console.log(err);
    res.status(500).json({ error: "Internal server error" });
  }
});

// Update operation
router.put("/:id", async (req, res) => {
  try {
    const menuId = req.params.id; // Extract the id from the URL parameter
    const updateMenuData = req.body; // Update data for the person

    const response = await MenuItem.findByIdAndUpdate(menuId, updateMenuData, {
      new: true, // Return the updated document
      runValidators: true, // Run Mongoose validation
    })
    if(!response) {
      return res.status(404).json({ error: "Person not found" });
    }
    console.log("menu data updated")
    res.status(200).json({ response })
  } catch (err) {
    console.log(err);
    res.status(500).json({ error: "Internal server error" })
  }
})

// Delete operation
router.delete("/:id", async (req, res) => {
  try {
    const menuId = req.params.id; // Extract the id from the URL parameter

    // Assuming you have a person model
    const response = await MenuItem.findByIdAndRemove(menuId);
    if(!response) {
      return res.status(404).json({ error: "menu not found" })
    }
    console.log("menu deleted")
    res.status(200).json({ message: "menu deleted successfully" })
  } catch (err) {
    console.log("err")
    res.status(500).json({ error: "Internal server error" })
  }
})

// comment added for testing purpose

module.exports = router;
