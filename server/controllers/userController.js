import User from '../models/User.js'
import { hashedPassword } from '../utils/auth.js'
import { createError, sendSuccessResponse } from '../utils/response.js'

const updateUser = async (req, res, next) => {
    try {
        const user = await User.findById(req.params.id)
        if (!user) {
            throw createError('Hotel not found', 404)
        }

        if (
            req.body.hasOwnProperty('password') &&
            req.body.password.length > 0
        ) {
            req.body.password = hashedPassword(req.body.password)
        }

        const updatedUser = await User.findByIdAndUpdate(
            req.params.id,
            { $set: req.body },
            { new: true },
        )

        sendSuccessResponse(res, 'User updated successfully', {
            id: updatedUser._id,
            username: updatedUser.username,
            email: updatedUser.email,
            isAdmin: updatedUser.isAdmin,
        })
    } catch (error) {
        next(error)
    }
}

const deleteUser = async (req, res, next) => {
    try {
        const user = await User.findById(req.params.id)
        if (!user) {
            throw createError('User not found', 404)
        }

        await User.findByIdAndDelete(req.params.id)
        sendSuccessResponse(res, `User ${req.params.id} has been deleted`)
    } catch (error) {
        next(error)
    }
}

const getUser = async (req, res, next) => {
    try {
        const user = await User.findById(req.params.id)
        if (!user) {
            throw createError('User not found', 404)
        }
        sendSuccessResponse(res, 'Get user data successfully', user)
    } catch (error) {
        next(error)
    }
}

const getAllUsers = async (req, res, next) => {
    try {
        const users = await User.find()
        sendSuccessResponse(res, 'Get all users data successfully', users)
    } catch (error) {
        next(error)
    }
}

export { updateUser, deleteUser, getUser, getAllUsers }
