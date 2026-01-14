import React, { useState } from 'react'
import { QuestionInput } from '../components/QuestionInput'
import { createQuiz as createQuizApi } from '../services/api'
import type { NewQuestion, NewQuiz } from '../types/quiz.types'

export const CreateQuiz: React.FC = () => {
	const [title, setTitle] = useState<string>('')
	const [questions, setQuestions] = useState<NewQuestion[]>([])

	const addQuestion = () => {
		const newQuestion: NewQuestion = {
			text: '',
			type: 'TEXT',
			options: [],
			answer: '',
		}
		setQuestions([...questions, newQuestion])
	}

	const updateQuestion = (index: number, value: NewQuestion) => {
		const copy = [...questions]
		copy[index] = value
		setQuestions(copy)
	}

	const removeQuestion = (index: number) => {
		setQuestions(questions.filter((_, i) => i !== index))
	}

	const handleSubmit = async () => {
		const newQuiz: NewQuiz = {
			title,
			questions,
		}
		try {
			await createQuizApi(newQuiz)
			alert('Quiz created!')
			setTitle('')
			setQuestions([])
		} catch (error) {
			console.error('Failed to create quiz', error)
			alert('Failed to create quiz')
		}
	}

	return (
		<div className='max-w-xl mx-auto p-4'>
			<h1 className='text-2xl mb-4'>Create Quiz</h1>
			<input
				className='border p-2 w-full mb-4'
				placeholder='Quiz title'
				value={title}
				onChange={e => setTitle(e.target.value)}
			/>

			{questions.map((q, i) => (
				<QuestionInput
					key={i}
					index={i}
					question={q}
					onChange={updateQuestion}
					onRemove={removeQuestion}
				/>
			))}

			<div className='flex gap-2'>
				<button
					className='bg-blue-500 text-white px-4 py-2 rounded'
					onClick={addQuestion}
				>
					Add Question
				</button>
				<button
					className='bg-green-500 text-white px-4 py-2 rounded'
					onClick={handleSubmit}
				>
					Submit Quiz
				</button>
			</div>
		</div>
	)
}
