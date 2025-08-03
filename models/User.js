import mongoose from 'mongoose';

const userSchema = new mongoose.Schema({
  name: { type: String, required: true },
  email: { type: String, required: true},
  phone: { type: String },
});

// Use `mongoose.models.User` to avoid overwriting the model if it already exists
const User = mongoose.models.User || mongoose.model('User', userSchema);

export default User;
