'use strict'

import Publicacion from './publicaciones.model.js'

// Crear publicación 
export const createPublicacion = async (req, res) => {
  try {
    const { titulo, categoria, texto, usuario } = req.body

    if (!titulo || !categoria || !texto || !usuario) {
      return res.status(400).json({ message: 'Faltan campos obligatorios' })
    }

    const publicacion = new Publicacion({
      titulo,
      categoria,
      texto,
      usuario
    })

    await publicacion.save()

    res.status(201).json({ message: 'Publicación creada', publicacion })
  } catch (error) {
    console.error('Error al crear publicación:', error)
    res.status(400).json({ message: 'Error al crear publicación', error: error.message || error })
  }
}

// Obtener todas las publicaciones
export const getPublicaciones = async (req, res) => {
  try {
    const publicaciones = await Publicacion.find().populate('usuario', 'username nombre')
    res.json(publicaciones)
  } catch (error) {
    res.status(500).json({ message: 'Error al obtener publicaciones', error: error.message || error })
  }
}

// Actualizar publicación
export const updatePublicacion = async (req, res) => {
  const { id } = req.params

  try {
    const updated = await Publicacion.findByIdAndUpdate(id, req.body, { new: true })
    if (!updated) return res.status(404).json({ message: 'Publicación no encontrada' })
    res.json({ message: 'Publicación actualizada', updated })
  } catch (error) {
    res.status(400).json({ message: 'Error al actualizar publicación', error: error.message || error })
  }
}

// Eliminar publicacion
export const deletePublicacion = async (req, res) => {
  const { id } = req.params

  try {
    const deleted = await Publicacion.findByIdAndDelete(id)
    if (!deleted) return res.status(404).json({ message: 'Publicación no encontrada' })
    res.json({ message: 'Publicación eliminada' })
  } catch (error) {
    res.status(400).json({ message: 'Error al eliminar publicación', error: error.message || error })
  }
}