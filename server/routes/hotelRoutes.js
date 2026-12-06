import { Router } from 'express'
import {
    createHotel,
    updateHotel,
    deleteHotel,
    getHotel,
    getAllHotels,
} from '../controllers/hotelController.js'
const router = Router()

router.post('/create', createHotel)
router.put('/:id', updateHotel)
router.delete('/:id', deleteHotel)
router.get('/:id', getHotel)
router.get('/', getAllHotels)

export default router
