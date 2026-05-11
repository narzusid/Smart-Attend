const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');

const app = express();
app.use(express.json());
app.use(cors());

// Your MongoDB Atlas Connection String
const mongoURI = "mongodb+srv://narzu:N.siddikee2000@cluster0.uiwasye.mongodb.net/smartAttend?retryWrites=true&w=majority&appName=Cluster0";

// Connect to MongoDB Atlas
mongoose.connect(mongoURI)
    .then(() => console.log("Cloud Database Connected Successfully!"))
    .catch(err => console.log("Database Connection Error: ", err));

// Student Schema & Model
const studentSchema = new mongoose.Schema({
    id: String,
    name: String,
    percent: Number
});

const Student = mongoose.model('Student', studentSchema, 'students');

// API Route: Get all students from Cloud
app.get('/api/students', async (req, res) => {
    try {
        const students = await Student.find();
        res.json(students);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

// API Route: Add initial data (Run this once if database is empty)
app.get('/api/seed', async (req, res) => {
    const initialData = [
        { id: "1002", name: "Wakil", percent: 88 },
        { id: "1003", name: "Mst. Iftia Jannat Rinky", percent: 96 },
        { id: "1004", name: "S. M Taj Uddin", percent: 65 },
        { id: "1005", name: "Afrid Ahmed", percent: 79 },
        { id: "1006", name: "Narzu Siddikee", percent: 52 },
        { id: "1007", name: "Md. Abdul Hamid", percent: 91 },
        { id: "1008", name: "Rafia Binte Reza", percent: 84 },
        { id: "1009", name: "Nurjahan Islam", percent: 48 },
        { id: "1011", name: "Md. Mahfujur Rahman", percent: 77 },
        { id: "1014", name: "Farhan Jahedi Rony", percent: 68 },
        { id: "1015", name: "Adal Hasan Suchak", percent: 44 },
        { id: "1016", name: "Jannatul Nur Janu", percent: 82 },
        { id: "1017", name: "Md. Rafi Islam", percent: 76 },
        { id: "1019", name: "Md. Atiqur Rahman", percent: 66 },
        { id: "1020", name: "Md. Yeasin Arafat Ifty", percent: 89 },
        { id: "1021", name: "Mrittika Ghosh", percent: 94 },
        { id: "1023", name: "Md. Wasimul Sami", percent: 60 }
    ];
    await Student.insertMany(initialData);
    res.send("Initial Students Seeded to Database!");
});

const PORT = 5000;
app.listen(PORT, () => {
    console.log(`Server is live at http://localhost:${PORT}`);
});