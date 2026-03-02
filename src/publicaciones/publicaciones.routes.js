import { Router } from 'express'
import {
  createPublicacion,
  getPublicaciones,
  updatePublicacion,
  deletePublicacion
} from './publicaciones.controller.js'
import { validateJWT } from '../../middlewares/validate-jwt.js'

const router = Router()

router.get('/listar', getPublicaciones)
router.post('/crear', validateJWT, createPublicacion)
router.put('/Actualizar', validateJWT, updatePublicacion)
router.delete('/eliminar/:id', deletePublicacion)

export default router
