'use strict'

import express from 'express'
import morgan from 'morgan'
import cors from 'cors'

import usuarioRoutes from '../src/usuarios/usuarios.routes.js'
import publicacionesRoutes from '../src/publicaciones/publicaciones.routes.js'
import comentariosRoutes from '../src/comentarios/comentarios.routes.js'

const app = express()

app.use(express.json())
app.use(cors())
app.use(morgan('dev'))

app.use('/api/usuarios', usuarioRoutes)
app.use('/api/publicaciones', publicacionesRoutes)
app.use('/api/comentarios', comentariosRoutes)

export default app
