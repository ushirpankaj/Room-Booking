import User from '../models/User.js'
import { hashedPassword } from '../utils/auth.js'
import { createError, sendSuccessResponse } from '../utils/response.js'
import jwt from 'jsonwebtoken'

const register = async (req, res, next) => {
    try {
        const { username, email, password } = req.body

        const isAlreadyRegistered = await User.findOne({
            $or: [{ username }, { email }],
        })

        if (isAlreadyRegistered) {
            throw createError('User is already registered', 409)
        }

        const hashPassword = hashedPassword(password)

        const newUser = new User({
            username: username,
            email: email,
            password: hashPassword,
        })

        const user = await newUser.save()
        sendSuccessResponse(
            res,
            'User has been created',
            {
                username: user.username,
                email: user.email,
            },
            201,
        )
    } catch (error) {
        next(error)
    }
}

const login = async (req, res, next) => {
    try {
        const { username, password } = req.body
        const user = await User.findOne({ username })
        if (!user) throw createError('User Not Found', 404)

        const isPasswordCorrect = user.password === hashedPassword(password)
        if (!isPasswordCorrect) throw createError('Wrong Password!', 400)

        const token = jwt.sign(
            { id: user._id, isAdmin: user.isAdmin },
            process.env.JWT_SECRET_KEY,
            { expiresIn: '1d' },
        )
        res.cookie('access_token', token, {
            httpOnly: true,
        })

        sendSuccessResponse(res, 'Login Successfully')
    } catch (error) {
        next(error)
    }
}

export { register, login }
