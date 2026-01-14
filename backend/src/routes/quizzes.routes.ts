import { Router } from 'express'
import {
	createQuiz,
	deleteQuiz,
	getQuiz,
	getQuizzes
} from '../controllers/quizzes.controller.js'

const router = Router()

router.post('/', createQuiz)
router.get('/', getQuizzes)
router.get('/:id', getQuiz)
router.delete('/:id', deleteQuiz)

export default router
