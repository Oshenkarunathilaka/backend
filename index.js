import express from 'express';
import mongoose from 'mongoose';
import Student from './model/Student.js';

const app = express();
app.use(express.json());

const mongouri = 'mongodb+srv://admin:admin@cluster0.hnj0eyn.mongodb.net/Uni?appName=Cluster0';

mongoose.connect(mongouri)
.then(() => console.log("MongoDB Connected"))
.catch(err => console.log("MongoDB connection error:", err));

app.use('/students', studentRouter);

app.listen(3000, () => {
    console.log('Server is running on port 3000');
});