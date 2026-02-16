'use strict'

import jwt from 'jsonwebtoken'

export const validateJWT = (req, res, next) => {
  try {
    const token = req.headers.authorization

    if (!token)
      return res.status(401).json({ message: 'Token requerido' })

    const { uid } = jwt.verify(token.replace('Bearer ', ''), process.env.SECRET_KEY)

    req.uid = uid
    next()
  } catch (err) {
    return res.status(401).json({ message: 'Token inválido' })
  }
}
