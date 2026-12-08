import express from 'express'
import dotenv from 'dotenv'
import mongoose from 'mongoose'
const app = express()
dotenv.config()
import authRoutes from './routes/authRoutes.js'
import hotelRoutes from './routes/hotelRoutes.js'
import roomRoutes from './routes/roomRoutes.js'
import userRoutes from './routes/userRoutes.js'
import errorMiddleware from './middlewares/errorMiddleware.js'
import cookieParser from 'cookie-parser'
import { verifyToken } from './middlewares/authMiddleware.js'

const connectDB = async () => {
    try {
        await mongoose.connect(process.env.MONGO_URI)
        console.log('Connected to mongoDB')
    } catch (error) {
        throw new Error('Error during database connection : ', error)
    }
}

app.use(cookieParser())
app.use(express.json())

app.use('/api/auth', authRoutes)
// app.use(verifyToken)
app.use('/api/hotel', hotelRoutes)
app.use('/api/room', roomRoutes)
app.use('/api/user', userRoutes)

app.use(errorMiddleware)

app.listen(process.env.PORT, () => {
    connectDB()
    console.log(`Server running at ${process.env.PORT}`)
})
