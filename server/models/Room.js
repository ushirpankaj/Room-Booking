import mongoose from 'mongoose'

const roomSchema = new mongoose.Schema(
    {
        title: {
            type: String,
            required: [true, 'title is required'],
        },
        price: {
            type: Number,
            required: [true, 'Price is required'],
        },
        maxPeople: {
            type: Number,
            required: [true, 'Max People is required'],
        },
        desc: {
            type: String,
            required: [true, 'Room Description is required'],
        },
        roomNumbers: [{ number: Number, unavailableDates: [{ type: Date }] }],
    },
    { timestamps: true },
)
export default mongoose.model('Room', roomSchema)
