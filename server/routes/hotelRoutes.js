import { Router } from 'express'
import {
    createHotel,
    updateHotel,
    deleteHotel,
    getHotel,
    getAllHotels,
} from '../controllers/hotelController.js'
import { verifyAdmin } from '../middlewares/authMiddleware.js'
const router = Router()

router.post('/create', verifyAdmin, createHotel)
router.put('/:id', verifyAdmin, updateHotel)
router.delete('/:id', verifyAdmin, deleteHotel)
router.get('/:id', getHotel)
router.get('/', getAllHotels)

export default router
