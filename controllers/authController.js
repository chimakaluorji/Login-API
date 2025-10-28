import bcrypt from 'bcrypt'
import jwt from 'jsonwebtoken'
import User from '../models/User.js'
import { uploadToCloudinary } from '../utils/cloudinary.js'

export const listUsers = async (_req, res) => {
  try {
    const users = await User.find({}, 'Surname firstName email phoneNumber status photoUrl createdAt updatedAt')
    return res.json(users)
  } catch (e) {
    console.error('List users error:', e)
    return res.status(500).json({ message: 'Failed to fetch users' })
  }
}

export const register = async (req, res) => {
  try {
    const { Surname, firstName, email, phoneNumber, password, status } = req.body
    const exists = await User.findOne({ $or: [{ email }, { phoneNumber }] })
    if (exists) return res.status(409).json({ message: 'User exists' })
    const hash = await bcrypt.hash(password, 10)
    let photoUrl
    if (req.file) {
      const up = await uploadToCloudinary(req.file.buffer, 'users')
      photoUrl = up.secure_url
    }
    const user = await User.create({ Surname, firstName, email, phoneNumber, password: hash, status, photoUrl })
    return res.status(201).json({ id: user._id, Surname: user.Surname, firstName: user.firstName, email: user.email, phoneNumber: user.phoneNumber, status: user.status, photoUrl: user.photoUrl })
  } catch (e) {
    console.error('Registration error:', e)
    return res.status(500).json({ message: 'Registration failed' })
  }
}

export const login = async (req, res) => {
  try {
    const { email, phoneNumber, password } = req.body
    const query = email ? { email } : { phoneNumber }
    const user = await User.findOne(query)
    if (!user) return res.status(401).json({ message: 'Invalid credentials' })
    const ok = await bcrypt.compare(password, user.password)
    if (!ok) return res.status(401).json({ message: 'Invalid credentials' })
    const token = jwt.sign({ sub: user._id }, process.env.JWT_SECRET, { expiresIn: '7d' })
    return res.json({ token, user: { id: user._id, Surname: user.Surname, firstName: user.firstName, email: user.email, phoneNumber: user.phoneNumber, status: user.status, photoUrl: user.photoUrl } })
  } catch (e) {
    console.error('Login error:', e)
    return res.status(500).json({ message: 'Login failed' })
  }
}
