'use strict'

import mongoose from 'mongoose'

const usuarioSchema = new mongoose.Schema({
  nombre: {
    type: String,
    required: true
  },
  username: {
    type: String,
    required: true,
    unique: true
  },
  correo: {
    type: String,
    required: true,
    unique: true
  },
  password: {
    type: String,
    required: true
  }
}, { timestamps: true })

export default mongoose.model('Usuario', usuarioSchema)
