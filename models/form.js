import e from 'cors';
import mongoose from 'mongoose';



const formSchema = new mongoose.Schema({
  name: { type: String, required: true }, 
  category: { type: String, required: true }, 
  img: { type: String }, 
  problem: { type: String, required: true }, 
  area: { type: String, required: true },     
  sector: { type: String, required: true }, 
  description: { type: String },  
  date: { type: String, required: true }, 
  upvotes: { type: Number, default: 0 },
  email: { type: String },
  status: {
    type: String,
    enum: ["Pending", "In Progress", "Resolved"],
    default: "Pending",
  },
}, { timestamps: true });  


// Check if the Form model is already defined, otherwise define it
const Form = mongoose.models.Form || mongoose.model('Form', formSchema);

export default Form;
