import express from 'express';
import Student from '../model/Student.js';

const studentRouter = express.Router();

// Get all students
studentRouter.get('/', async (req, res) => {
    try {
        const students = await Student.find();
        console.log("Students retrieved successfully");
        res.json(students);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

// Add new student
studentRouter.post('/', async (req, res) => {
    try {
        const student = new Student({ 
            name: req.body.name,
            email: req.body.email,
            age: req.body.age
        });

        const savedStudent = await student.save();
        res.status(201).json(savedStudent);

    } catch (error) {
        res.status(400).json({ message: error.message });
    }
});

export default studentRouter;