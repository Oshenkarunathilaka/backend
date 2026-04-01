import mongoose from 'mongoose';


const studentSchema = new mongoose.Schema({
    name: {
        type: String,
      
    },
    email: {
        type: String,
        
    },
    age: {
        type: Number,
       
    }
   
})
 const Student = mongoose.model('Student', studentSchema);
 export default Student;

