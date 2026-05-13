const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');

const app = express();
app.use(express.json());
app.use(cors());

// Connection String
const mongoURI = "mongodb+srv://narzu:N.siddikee2000@cluster0.uiwasye.mongodb.net/smartAttend?retryWrites=true&w=majority&appName=Cluster0";

mongoose.connect(mongoURI)
    .then(() => console.log("Cloud Database Connected Successfully!"))
    .catch(err => console.log("Database Connection Error: ", err));

// Database Schema
const studentSchema = new mongoose.Schema({
    id: String,
    name: String,
    percent: Number
});

const Student = mongoose.model('Student', studentSchema, 'students');

// API to get all students
app.get('/api/students', async (req, res) => {
    try {
        const students = await Student.find();
        res.json(students);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

const PORT = 5000;
app.listen(PORT, () => {
    console.log(`Server is live at http://localhost:${PORT}`);
});