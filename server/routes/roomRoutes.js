import { Router } from 'express'
import {
    createRoom,
    deleteRoom,
    getAllRooms,
    getRoom,
    updateRoom,
} from '../controllers/roomController.js'
import { verifyAdmin } from '../middlewares/authMiddleware.js'

const router = Router()

router.post('/:hotelid', verifyAdmin, createRoom)
router.put('/:id', verifyAdmin, updateRoom)
router.delete('/:id/:hotelid', verifyAdmin, deleteRoom)
router.get('/:id', getRoom)
router.get('/', getAllRooms)

export default router
