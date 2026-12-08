import jwt from 'jsonwebtoken'
import { createError } from '../utils/response.js'

export const verifyToken = (req, res, next) => {
    const token = req.cookies.access_token
    if (!token) {
        throw createError('Access denied. No token provided.', 401)
    }

    jwt.verify(token, process.env.JWT_SECRET_KEY, (err, user) => {
        if (err) throw createError('Token is not valid!', 403)
        req.user = user
        next()
    })
}

export const verifyUser = (req, res, next) => {
    verifyToken(req, res, () => {
        if (req.user.id === req.params.id || req.user.isAdmin) next()
        else throw createError('You are not authorized!', 403)
    })
}

export const verifyAdmin = (req, res, next) => {
    verifyToken(req, res, () => {
        console.log(req.user)
        if (req.user.isAdmin) next()
        else throw createError('You are not authorized!', 403)
    })
}
