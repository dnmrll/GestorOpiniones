'use strict'

import Publicacion from './publicaciones.model.js'

export const createPublicacion = async (req, res) => {
  try {
    const data = req.body
    data.usuario = req.uid

    const publicacion = new Publicacion(data)
    await publicacion.save()

    res.status(201).json({ message: 'Publicación creada', publicacion })
  } catch (error) {
    res.status(400).json({ message: 'Error al crear publicación', error })
  }
}

export const getPublicaciones = async (req, res) => {
  const publicaciones = await Publicacion.find().populate('usuario', 'username')
  res.json(publicaciones)
}

export const updatePublicacion = async (req, res) => {
  const { id } = req.params

  const publicacion = await Publicacion.findById(id)

  if (publicacion.usuario.toString() !== req.uid)
    return res.status(403).json({ message: 'No autorizado' })

  const updated = await Publicacion.findByIdAndUpdate(id, req.body, { new: true })
  res.json(updated)
}

export const deletePublicacion = async (req, res) => {
  const { id } = req.params
  const publicacion = await Publicacion.findById(id)

  if (publicacion.usuario.toString() !== req.uid)
    return res.status(403).json({ message: 'No autorizado' })

  await Publicacion.findByIdAndDelete(id)

  res.json({ message: 'Publicación eliminada' })
}
