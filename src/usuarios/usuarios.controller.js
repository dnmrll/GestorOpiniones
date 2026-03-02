'use strict'

import Usuario from './usuarios.model.js'
import bcrypt from 'bcryptjs'
import jwt from 'jsonwebtoken'

// -----------------------------
// Registrar usuario
// -----------------------------
export const register = async (req, res) => {
  try {
    const { username, nombre, correo, password } = req.body

    if (!username || !nombre || !correo || !password) {
      return res.status(400).json({ message: 'Faltan campos obligatorios' })
    }

    const existingUser = await Usuario.findOne({
      $or: [{ correo }, { username }]
    })
    if (existingUser) {
      return res.status(400).json({ message: 'Correo o usuario ya registrado' })
    }

    const encryptedPassword = await bcrypt.hash(password, 10)

    const usuario = new Usuario({
      username,
      nombre,
      correo,
      password: encryptedPassword
    })

    await usuario.save()
    res.status(201).json({ message: 'Usuario registrado correctamente' })
  } catch (error) {
    console.error('Error en register:', error)
    res.status(500).json({
      message: 'Error al registrar usuario',
      error: error.message || error
    })
  }
}

// -----------------------------
// Login
// -----------------------------
export const login = async (req, res) => {
  try {
    const { login, password } = req.body
    if (!login || !password)
      return res.status(400).json({ message: 'Faltan credenciales' })

    const usuario = await Usuario.findOne({
      $or: [{ correo: login }, { username: login }]
    })

    console.log('Login attempt:', login, 'Usuario encontrado:', usuario)

    if (!usuario)
      return res.status(404).json({
        message: 'Usuario no encontrado',
        error: 'Verifica que el usuario o correo exista y esté registrado'
      })

    const validPassword = await bcrypt.compare(password, usuario.password)
    if (!validPassword)
      return res.status(400).json({
        message: 'Credenciales incorrectas',
        error: 'La contraseña ingresada no coincide'
      })

    const secretKey = process.env.SECRET_KEY
    if (!secretKey)
      return res.status(500).json({
        message: 'Error en login',
        error: 'Falta la clave secreta en .env (SECRET_KEY)'
      })

    const token = jwt.sign({ uid: usuario._id }, secretKey, { expiresIn: '2h' })
    res.json({ message: 'Login exitoso', token })
  } catch (error) {
    console.error('Error en login completo:', error)
    res.status(500).json({
      message: 'Error en login',
      error: error.message || error
    })
  }
}

// -----------------------------
// Actualizar nombre y username
// -----------------------------
export const updateProfile = async (req, res) => {
  try {
    const { uid } = req
    const { username, nombre } = req.body

    if (!username && !nombre) {
      return res.status(400).json({ message: 'Debes enviar al menos username o nombre' })
    }

    if (username) {
      const existingUser = await Usuario.findOne({
        username,
        _id: { $ne: uid }
      })
      if (existingUser) {
        return res.status(400).json({ message: 'El username ya está en uso' })
      }
    }

    const dataToUpdate = {}
    if (username) dataToUpdate.username = username
    if (nombre) dataToUpdate.nombre = nombre

    // Actualizar usuario
    const updated = await Usuario.findByIdAndUpdate(uid, dataToUpdate, { new: true })
    if (!updated) {
      return res.status(404).json({ message: 'Usuario no encontrado' })
    }

    // Retornar datos sin password
    const { _id, correo } = updated
    res.json({
      message: 'Perfil actualizado',
      updated: { _id, nombre: updated.nombre, username: updated.username, correo }
    })
  } catch (error) {
    console.error('Error en updateProfile:', error)
    res.status(500).json({
      message: 'Error al actualizar perfil',
      error: error.message || error
    })
  }
}