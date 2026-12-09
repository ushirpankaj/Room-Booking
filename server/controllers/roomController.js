import Hotel from '../models/Hotel.js'
import Room from '../models/Room.js'
import { createError, sendSuccessResponse } from '../utils/response.js'

const createRoom = async (req, res, next) => {
    try {
        const hatelId = req.params.hotelid
        const newRoom = new Room(req.body)

        const savedRoom = await newRoom.save()
        await Hotel.findByIdAndUpdate(hatelId, {
            $push: { rooms: savedRoom._id },
        })

        sendSuccessResponse(res, 'Room Saved Successfully', savedRoom)
    } catch (error) {
        next(error)
    }
}

const updateRoom = async (req, res, next) => {
    try {
        const room = await Room.findById(req.params.id)
        if (!room) {
            throw createError('Room not found', 404)
        }

        const updatedRoom = await Room.findByIdAndUpdate(
            req.params.id,
            { $set: req.body },
            { new: true },
        )
        sendSuccessResponse(res, 'Room updated successfully', updatedRoom)
    } catch (error) {
        next(error)
    }
}

const deleteRoom = async (req, res, next) => {
    try {
        const hatelId = req.params.hotelid
        const room = await Room.findById(req.params.id)
        if (!room) {
            throw createError('Room not found', 404)
        }

        await Hotel.findByIdAndUpdate(hatelId, {
            $pull: { rooms: req.params.id },
        })

        await Room.findByIdAndDelete(req.params.id)
        sendSuccessResponse(res, `Room ${req.params.id} has been deleted`)
    } catch (error) {
        next(error)
    }
}

const getRoom = async (req, res, next) => {
    try {
        const room = await Room.findById(req.params.id)
        if (!room) {
            throw createError('Room not found', 404)
        }
        sendSuccessResponse(res, 'Get room data successfully', room)
    } catch (error) {
        next(error)
    }
}

const getAllRooms = async (req, res, next) => {
    try {
        const rooms = await Room.find()
        sendSuccessResponse(res, 'Get all rooms data successfully', rooms)
    } catch (error) {
        next(error)
    }
}

export { createRoom, updateRoom, deleteRoom, getRoom, getAllRooms }
