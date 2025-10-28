import mongoose from 'mongoose'
import validator from 'validator'

const userSchema = new mongoose.Schema({
  Surname: { type: String, required: true, trim: true },
  firstName: { type: String, required: true, trim: true },
  email: { type: String, required: true, unique: true, lowercase: true, validate: [validator.isEmail, 'Invalid email'] },
  phoneNumber: { type: String, required: true, unique: true, trim: true },
  password: { type: String, required: true, minlength: 6 },
  status: { type: String, enum: ['active', 'inactive'], default: 'active' },
  photoUrl: { type: String }
}, { timestamps: true })

export default mongoose.model('User', userSchema)
