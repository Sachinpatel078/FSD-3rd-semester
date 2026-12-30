
const express = require('express');
const mongoose = require('mongoose');

const app = express();
app.use(express.json());
mongoose.connect('mongodb://127.0.0.1:27017/studentDB')
    .then(() => console.log('MongoDB connected'))
    .catch(err => console.log('MongoDB error:', err.message));

const studentSchema = new mongoose.Schema({
    name: String,
    age: Number,
    course: String
});

const Student = mongoose.model('Student', studentSchema, 'students');

app.post('/students', async (req, res) => {
    try {
        const students = await Student.insertMany(req.body);
        res.status(201).json(students);
    } catch (err) {
        res.status(400).json({ message: err.message });
    }
});

app.get('/students/older-than-20', async (req, res) => {
    try {
        const students = await Student.find({ age: { $gt: 20 } });
        res.json(students);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
});

// 3. Update student age using $set
app.put('/students/:id', async (req, res) => {
    try {
        const student = await Student.findByIdAndUpdate(
            req.params.id,
            { $set: { age: req.body.age } },
            { new: true }
        );
        res.json(student);
    } catch (err) {
        res.status(400).json({ message: err.message });
    }
});

// 4. Delete one student
app.delete('/students/:id', async (req, res) => {
    try {
        const student = await Student.findByIdAndDelete(req.params.id);
        res.json({ message: 'Student deleted successfully', student });
    } catch (err) {
        res.status(400).json({ message: err.message });
    }
});

// Get all students (verification)
app.get('/students', async (req, res) => {
    const students = await Student.find();
    res.json(students);
});

// Start server
app.listen(5001, () => {
    console.log('Server running on http://localhost:5001');
});
