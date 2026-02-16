import { Router } from 'express'
import { register, login, updateProfile } from './usuarios.controller.js'
import { validateJWT } from '../../middlewares/validate-jwt.js'

const router = Router()

router.post('/register', register)
router.post('/login', login)
router.put('/update', validateJWT, updateProfile)

export default router
