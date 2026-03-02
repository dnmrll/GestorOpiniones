'use strict'

import mongoose from 'mongoose'

export const connectDB = async () => {
  try {
    // Esperar conexión antes de continuar
    await mongoose.connect(process.env.MONGO_URI)
    console.log('MongoDB | connected')

    // Manejo de eventos
    mongoose.connection.on('error', (err) => {
      console.error('MongoDB | connection error:', err)
    })

    mongoose.connection.on('disconnected', () => {
      console.log('MongoDB | disconnected')
    })
  } catch (error) {
    console.error('Database connection failed:', error)
    process.exit(1) // Detener servidor si no hay conexión
  }
}