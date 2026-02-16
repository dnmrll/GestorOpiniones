import { Router } from 'express'
import {
  createPublicacion,
  getPublicaciones,
  updatePublicacion,
  deletePublicacion
} from './publicaciones.controller.js'
import { validateJWT } from '../../middlewares/validate-jwt.js'

const router = Router()

router.get('/', getPublicaciones)
router.post('/', validateJWT, createPublicacion)
router.put('/:id', validateJWT, updatePublicacion)
router.delete('/:id', validateJWT, deletePublicacion)

export default router
