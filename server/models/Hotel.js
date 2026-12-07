import mongoose from 'mongoose'

const hotelSchema = new mongoose.Schema(
    {
        name: {
            type: String,
            required: [true, 'Hotel name is required'],
        },
        type: {
            type: String,
            required: [true, 'Hotel type is required'],
        },
        city: {
            type: String,
            required: [true, 'Hotel city is required'],
        },
        address: {
            type: String,
            required: [true, 'Hotel address is required'],
        },
        distance: {
            type: String,
            required: [true, 'Hotel distance is required'],
        },
        photos: {
            type: [String],
        },
        desc: {
            type: String,
        },
        rating: {
            type: Number,
            min: 0,
            max: 5,
        },
        rooms: {
            type: [String],
        },
        cheapestPrice: {
            type: Number,
            required: [true, 'Cheapest price is required'],
        },
        featured: {
            type: Boolean,
            default: false,
        },
    },
    { timestamps: true },
)

export default mongoose.model('Hotel', hotelSchema)
