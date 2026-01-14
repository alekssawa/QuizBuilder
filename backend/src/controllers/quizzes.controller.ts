import type { Request, Response } from 'express'
import * as QuizService from '../services/quizzes.service.js'

export const createQuiz = async (req: Request, res: Response) => {
	try {
		const quiz = await QuizService.createQuiz(req.body)
		res.status(201).json(quiz)
	} catch (e) {
		console.error('Error creating quiz:', e)   // <--- добавляем лог
    res.status(400).json({ message: 'Failed to create quiz', error: e })
	}
}

export const getQuizzes = async (_: Request, res: Response) => {
	const quizzes = await QuizService.getAllQuizzes()
	res.json(quizzes)
}

export const getQuiz = async (req: Request, res: Response) => {
	const id = String(req.params.id)
	const quiz = await QuizService.getQuizById(id)

	if (!quiz) {
		return res.status(404).json({ message: 'Quiz not found' })
	}

	res.json(quiz)
}

export const deleteQuiz = async (req: Request, res: Response) => {
  const id = String(req.params.id)
	await QuizService.deleteQuiz(id)
	res.status(204).send()
}
