import { Router } from 'express'
import multer from 'multer'
import { register, login, listUsers } from '../controllers/authController.js'

const router = Router()
const storage = multer.memoryStorage()
const upload = multer({ storage })

router.post('/register', upload.single('photo'), register)
router.post('/login', login)
router.get('/users', listUsers)

export default router
