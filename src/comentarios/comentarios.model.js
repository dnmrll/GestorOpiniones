'use strict'

import mongoose from 'mongoose'

const comentariosSchema = new mongoose.Schema({
  texto: {
    type: String,
    required: true
  },
  usuario: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Usuario',
    required: true
  },
  publicacion: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Publicacion',
    required: true
  }
}, { timestamps: true })

export default mongoose.model('Comentario', comentariosSchema)
