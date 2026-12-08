import { Router } from 'express'
import {
    deleteUser,
    getAllUsers,
    getUser,
    updateUser,
} from '../controllers/userController.js'
import { verifyAdmin, verifyUser } from '../middlewares/authMiddleware.js'

const router = Router()

router.put('/:id', verifyUser, updateUser)
router.delete('/:id', verifyUser, deleteUser)
router.get('/:id', verifyUser, getUser)
router.get('/', verifyAdmin, getAllUsers)

export default router
