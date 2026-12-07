import { Router } from 'express'
import {
    deleteUser,
    getAllUsers,
    getUser,
    updateUser,
} from '../controllers/userController.js'

const router = Router()

router.put('/:id', updateUser)
router.delete('/:id', deleteUser)
router.get('/:id', getUser)
router.get('/', getAllUsers)

export default router
