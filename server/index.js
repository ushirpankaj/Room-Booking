import express from 'express'
import dotenv from 'dotenv'
import mongoose from 'mongoose'
const app = express()
dotenv.config()

const connectDB = async () => {
    try {
        await mongoose.connect(process.env.MONGO_URI)
        console.log('Connected to mongoDB')
    } catch (error) {
        throw new Error('Error during database connection : ', error)
    }
}

app.listen(process.env.PORT, () => {
    connectDB()
    console.log(`Server running at ${process.env.PORT}`)
})
