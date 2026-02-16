import { Router } from 'express'
import {
  createComentario,
  updateComentario,
  deleteComentario
} from './comentarios.controller.js'
import { validateJWT } from '../../middlewares/validate-jwt.js'

const router = Router()

router.post('/', validateJWT, createComentario)
router.put('/:id', validateJWT, updateComentario)
router.delete('/:id', validateJWT, deleteComentario)

export default router
