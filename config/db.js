'use strict'

import mongoose from 'mongoose'

export const connectDB = async () => {
  try {
    mongoose.connection.on('error', () => {
      console.log('MongoDB | could not connect')
      mongoose.disconnect()
    })

    mongoose.connection.on('connected', () => {
      console.log('MongoDB | connected')
    })

    mongoose.connection.on('disconnected', () => {
      console.log('MongoDB | disconnected')
    })

    await mongoose.connect(process.env.MONGO_URI)
  } catch (error) {
    console.log('Database connection failed', error)
  }
}
