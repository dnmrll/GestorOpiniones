'use strict'

import Usuario from './usuarios.model.js'
import bcrypt from 'bcryptjs'
import jwt from 'jsonwebtoken'

export const register = async (req, res) => {
  try {
    const data = req.body

    const encryptedPassword = await bcrypt.hash(data.password, 10)
    data.password = encryptedPassword

    const usuario = new Usuario(data)
    await usuario.save()

    res.status(201).json({
      message: 'Usuario registrado correctamente'
    })
  } catch (error) {
    res.status(400).json({ message: 'Error al registrar usuario', error })
  }
}

export const login = async (req, res) => {
  try {
    const { login, password } = req.body

    const usuario = await Usuario.findOne({
      $or: [{ correo: login }, { username: login }]
    })

    if (!usuario)
      return res.status(404).json({ message: 'Usuario no encontrado' })

    const validPassword = await bcrypt.compare(password, usuario.password)

    if (!validPassword)
      return res.status(400).json({ message: 'Credenciales incorrectas' })

    const token = jwt.sign(
      { uid: usuario._id },
      process.env.SECRET_KEY,
      { expiresIn: '2h' }
    )

    res.json({ token })
  } catch (error) {
    res.status(500).json({ message: 'Error en login', error })
  }
}

export const updateProfile = async (req, res) => {
  try {
    const { uid } = req
    const data = req.body

    if (data.password) {
      const usuario = await Usuario.findById(uid)
      const validPassword = await bcrypt.compare(data.oldPassword, usuario.password)

      if (!validPassword)
        return res.status(400).json({ message: 'Contraseña anterior incorrecta' })

      data.password = await bcrypt.hash(data.password, 10)
    }

    const updated = await Usuario.findByIdAndUpdate(uid, data, { new: true })

    res.json({ message: 'Perfil actualizado', updated })
  } catch (error) {
    res.status(400).json({ message: 'Error al actualizar perfil', error })
  }
}
