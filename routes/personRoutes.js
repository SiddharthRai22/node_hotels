const express = require("express");
const router = express.Router();
const Person = require("./../models/Person");

// Send data from client to server
// POST method to post data to database
// POST route to add a person
router.post("/", async (req, res) => {
  try {
    const data = req.body; // Assuming the request body contains the person data

    // Create a new person document using a mongoose model
    const newPerson = new Person(data);

    // save the new person to the database
    const response = await newPerson.save();
    console.log("data save");
    res.status(200).json(response);
  } catch (err) {
    console.log(err);
    res.status(500).json({ error: "Internal server error." });
  }
});

// GET method to get a person data from database
router.get("/", async (req, res) => {
  try {
    const data = await Person.find();
    console.log("data fetched");
    res.status(200).json(data);
  } catch (err) {
    console.log(err);
    res.status(500).json({ error: "Internal server error." });
  }
});

// Parametrised API call
router.get("/:workType", async (req, res) => {
  try {
    const workType = req.params.workType; // Extract the workType from the URL parameter
    if (workType == "chef" || workType == "waiter" || workType == "manager") {
      const response = await Person.find({ work: workType });
      console.log("response fetched");
      res.status(200).json(response);
    } else {
      res.status(404).json({ error: "Invalid work type" });
    }
  } catch (err) {
    console.log(err);
    res.status(500).json({ error: "Internal server error" });
  }
});

// Update operation
router.put("/:id", async (req, res) => {
  try {
    const personId = req.params.id; // Extract the id from the URL parameter
    const updatePersonData = req.body; // Update data for the person

    const response = await Person.findByIdAndUpdate(personId, updatePersonData, {
        new: true, // Return the updated document
        runValidators: true, // Run Mongoose validation
      },
    );

    if (!response) {
      return res.status(404).json({ error: "Person not found" });
    }

    console.log("data updated");
    res.status(200).json(response);
  } catch (err) {
    console.log(err);
    res.status(500).json({ error: "Internal server error" });
  }
});

// Delete operation
router.delete("/:id", async (req, res) => {
    try {
        const personId = req.params.id; // Extract the id from the URL parameter

        // Assuming you have a person model
        const response = await Person.findByIdAndRemove(personId);
        if(!response) {
            return res.status(404).json({ error: "Person not found" });
        }
        console.log("data deleted");
        res.status(200).json({ message: "Person deleted successfully" });
    } catch (err) {
        console.log(err);
        res.status(500).json({ error: "Internal server error" })
    }
})



module.exports = router;
