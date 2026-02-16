'use strict'

import Comentario from './comentarios.model.js'

export const createComentario = async (req, res) => {
  const data = req.body
  data.usuario = req.uid

  const comentario = new Comentario(data)
  await comentario.save()

  res.status(201).json(comentario)
}

export const updateComentario = async (req, res) => {
  const { id } = req.params
  const comentario = await Comentario.findById(id)

  if (comentario.usuario.toString() !== req.uid)
    return res.status(403).json({ message: 'No autorizado' })

  const updated = await Comentario.findByIdAndUpdate(id, req.body, { new: true })
  res.json(updated)
}

export const deleteComentario = async (req, res) => {
  const { id } = req.params
  const comentario = await Comentario.findById(id)

  if (comentario.usuario.toString() !== req.uid)
    return res.status(403).json({ message: 'No autorizado' })

  await Comentario.findByIdAndDelete(id)

  res.json({ message: 'Comentario eliminado' })
}
