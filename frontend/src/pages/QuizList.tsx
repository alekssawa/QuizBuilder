import React, { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { deleteQuiz, fetchQuizzes } from '../services/api'
import type { Quiz } from '../types/quiz.types'

export const QuizList: React.FC = () => {
	const [quizzes, setQuizzes] = useState<Quiz[]>([])

	useEffect(() => {
		const fetchData = async () => {
			try {
				const data = await fetchQuizzes()
				setQuizzes(data)
			} catch (error) {
				console.error('Failed to load quizzes', error)
			}
		}

		fetchData()
	}, [])

	const handleDelete = async (id: string) => {
		try {
			await deleteQuiz(id)
			setQuizzes(quizzes.filter(q => q.id !== id))
		} catch (error) {
			console.error('Failed to delete quiz', error)
		}
	}

	console.log(quizzes)

	return (
		<div className='max-w-xl mx-auto p-4'>
			<h1 className='text-2xl mb-4'>All Quizzes</h1>
			{quizzes.map(q => (
				<div
					key={q.id}
					className='border p-2 mb-2 flex justify-between items-center'
				>
					<div>
						<Link className='font-bold text-blue-500' to={`/quizzes/${q.id}`}>
							{q.title}
						</Link>
						<p>{q._count?.questions ?? 0} questions</p>
					</div>
					<button className='text-red-500' onClick={() => handleDelete(q.id)}>
						Delete
					</button>
				</div>
			))}
		</div>
	)
}
