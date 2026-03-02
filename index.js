import dotenv from 'dotenv'
import app from './config/app.js'
import { connectDB } from './config/db.js'

dotenv.config()

// Función asíncrona para esperar a la DB
const startServer = async () => {
  try {
    await connectDB() 
    const PORT = process.env.PORT || 3000
    app.listen(PORT, () => {
      console.log(`Server running on port ${PORT}`)
    })
  } catch (error) {
    console.error('Error al iniciar el servidor:', error)
  }
}

startServer()