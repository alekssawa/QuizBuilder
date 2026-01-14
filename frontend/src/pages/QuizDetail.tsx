import React, { useEffect, useState } from 'react'
import { fetchQuizById } from '../services/api'
import type { Question, Quiz } from '../types/quiz.types'

type Props = { id: string }

export const QuizDetail: React.FC<Props> = ({ id }) => {
	const [quiz, setQuiz] = useState<Quiz | null>(null)

	useEffect(() => {
		const loadQuiz = async () => {
			try {
				const data: Quiz = await fetchQuizById(id)
				setQuiz(data)
			} catch (error) {
				console.error('Failed to load quiz', error)
			}
		}

		loadQuiz()
	}, [id])

	if (!quiz) return <p>Loading...</p>

	return (
		<div className='max-w-xl mx-auto p-4'>
			<h1 className='text-2xl mb-4'>{quiz.title}</h1>
			{quiz.questions.map((q: Question) => (
				<div key={q.id} className='border p-2 mb-2 rounded'>
					<p className='font-bold'>{q.text}</p>
					<p>Type: {q.type}</p>
					{q.options.length > 0 && <p>Options: {q.options.join(', ')}</p>}
					<p>Answer: {q.answer}</p>
				</div>
			))}
		</div>
	)
}
