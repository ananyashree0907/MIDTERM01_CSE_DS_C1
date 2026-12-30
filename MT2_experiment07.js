
const express = require('express');
const mongoose = require('mongoose');
require('dotenv').config();

const app = express();

app.use(express.json());

// Connect to MongoDB Atlas
mongoose.connect(process.env.MONGO_URI)
.then(() => {
    console.log("MongoDB Atlas Connected Successfully!");
})
.catch((error) => {
    console.log("MongoDB Connection Error:", error);
});

// Home route
app.get('/', (req, res) => {
    res.send("Welcome! MongoDB Atlas is connected.");
});

// Start server only after database connection
mongoose.connection.once('open', () => {
    app.listen(3000, () => {
        console.log("Server running on port 3000");
    });
});
