import Hotel from '../models/Hotel.js'

const createHotel = async (req, res, next) => {
    try {
        const newHotel = new Hotel(req.body)
        const savedHotel = await newHotel.save()
        return res.status(200).json({ success: true, data: savedHotel })
    } catch (error) {
        next(error)
    }
}

const updateHotel = async (req, res, next) => {
    try {
    } catch (error) {
        next(error)
    }
}

const deleteHotel = async (req, res, next) => {
    try {
    } catch (error) {
        next(error)
    }
}

const getHotel = async (req, res, next) => {
    try {
    } catch (error) {
        next(error)
    }
}

const getAllHotels = async (req, res, next) => {
    try {
    } catch (error) {
        next(error)
    }
}

export { createHotel, updateHotel, deleteHotel, getHotel, getAllHotels }
