import Hotel from '../models/Hotel.js'
import { createError, sendSuccessResponse } from '../utils/response.js'

const createHotel = async (req, res, next) => {
    try {
        const newHotel = new Hotel(req.body)
        const savedHotel = await newHotel.save()
        sendSuccessResponse(res, 'Hotel saved successfully', savedHotel, 201)
    } catch (error) {
        next(error)
    }
}

const updateHotel = async (req, res, next) => {
    try {
        const hotel = await Hotel.findById(req.params.id)
        if (!hotel) {
            throw createError('Hotel not found', 404)
        }

        const updatedHotel = await Hotel.findByIdAndUpdate(
            req.params.id,
            { $set: req.body },
            { new: true },
        )
        sendSuccessResponse(res, 'Hotel updated successfully', updatedHotel)
    } catch (error) {
        next(error)
    }
}

const deleteHotel = async (req, res, next) => {
    try {
        const hotel = await Hotel.findById(req.params.id)
        if (!hotel) {
            throw createError('Hotel not found', 404)
        }

        await Hotel.findByIdAndDelete(req.params.id)
        sendSuccessResponse(res, `Hotel ${req.params.id} has been deleted`)
    } catch (error) {
        next(error)
    }
}

const getHotel = async (req, res, next) => {
    try {
        const hotel = await Hotel.findById(req.params.id)
        if (!hotel) {
            throw createError('Hotel not found', 404)
        }
        sendSuccessResponse(res, 'Get hotel data successfully', hotel)
    } catch (error) {
        next(error)
    }
}

const getAllHotels = async (req, res, next) => {
    try {
        const hotels = await Hotel.find()
        sendSuccessResponse(res, 'Get all hotels data successfully', hotels)
    } catch (error) {
        next(error)
    }
}

export { createHotel, updateHotel, deleteHotel, getHotel, getAllHotels }
