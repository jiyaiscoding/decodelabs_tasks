const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const app = express();

app.use(express.json());
app.use(cors());

mongoose.connect('mongodb://127.0.0.1:27017/appDB');

// Defining the Data Schema
const User = mongoose.model('User', { name: String });

// 1. CREATE (POST) - Saves a new user

app.post('/add-user', async (req, res) => {
    const user = new User({ name: req.body.name });
    await user.save();
    res.send({ message: "User Saved!" });
});

// 2. READ (GET) - Fetches all users
app.get('/get-users', async (req, res) => {
    const users = await User.find();
    res.send(users);
});


// 3. UPDATE (PUT) - Modifies an existing user by ID
app.put('/update-user/:id', async (req, res) => {
    const updatedUser = await User.findByIdAndUpdate(
        req.params.id, 
        { name: req.body.newName }, 
        { new: true }
    );
    res.send({ message: "User Updated!", updatedUser });
});


// 4. DELETE (DELETE) - Removes a user by ID
app.delete('/delete-user/:id', async (req, res) => {
    console.log(`--> Received request to DELETE id: [${req.params.id}]`);
    try {
        const deleted = await User.findByIdAndDelete(req.params.id);
        console.log("Database response after delete:", deleted);
        res.send({ message: "User Deleted!" });
    } catch (error) {
        console.log("Database error during delete:", error.message);
        res.status(400).send({ message: "Delete failed", error: error.message });
    }
});
app.listen(3000, () => console.log('Server running on port 3000'));