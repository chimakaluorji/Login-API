import express from 'express'
import cors from 'cors'
import dotenv from 'dotenv'
import mongoose from 'mongoose'
import authRoutes from './routes/authRoutes.js'
import apiKey from './middleware/apiKey.js'

dotenv.config()

const app = express()
app.use(cors())
app.use(express.json())
app.use(express.urlencoded({ extended: true }))

const mongoUri = process.env.MONGODB_URI || process.env.MONGO_URI
mongoose.connect(mongoUri, { dbName: process.env.MONGODB_DB || undefined }).then(() => {
  console.log('Connected to MongoDB')
}).catch((err) => {
  console.error('MongoDB connection error:', err.message)
})

app.use('/api', apiKey)
app.use('/api/auth', authRoutes)

const port = process.env.PORT || 4000
app.listen(port)
