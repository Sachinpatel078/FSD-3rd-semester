const express = require("express");

const app = express();

app.use(express.json());


let students = [
    {
        id: 1,
        name: "ASHUTOSH",
        department: "CSE",
        semester: 3,
        cgpa: 8.4
    },
    {
        id: 2,
        name: "AYUSH",
        department: "CSE-DS",
        semester: 3,
        cgpa: 9.1
    },
    {
        id: 3,
        name: "DHRUV",
        department: "IT",
        semester: 3,
        cgpa: 7.6
    }
];

app.post("/students", (req, res) => {
    const student = req.body;

    students.push(student);

    res.status(201).json({
        message: "Student added successfully",
        data: student
    });
});


app.get("/students", (req, res) => {
    res.json(students);
});


app.get("/students/:id", (req, res) => {
    const student = students.find(
        s => s.id == req.params.id
    );

    if (!student) {
        return res.status(404).json({
            message: "Student not found"
        });
    }

    res.json(student);
});


app.put("/students/:id", (req, res) => {
    const student = students.find(
        s => s.id == req.params.id
    );

    if (!student) {
        return res.status(404).json({
            message: "Student not found"
        });
    }

    student.name = req.body.name;
    student.department = req.body.department;
    student.semester = req.body.semester;
    student.cgpa = req.body.cgpa;

    res.json({
        message: "Student updated successfully",
        data: student
    });
});


app.delete("/students/:id", (req, res) => {
    const index = students.findIndex(
        s => s.id == req.params.id
    );

    if (index === -1) {
        return res.status(404).json({
            message: "Student not found"
        });
    }

    students.splice(index, 1);

    res.json({
        message: "Student deleted successfully"
    });
});


app.listen(3000, () => {
    console.log("Student API Server running on port 3000");
});
app.listen(3000, () => {
    console.log("Server running on port 3000");
});