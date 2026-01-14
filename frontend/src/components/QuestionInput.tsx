import React from 'react'
import type { NewQuestion } from '../types/quiz.types'

type Props = {
	index: number
	question: NewQuestion
	onChange: (index: number, value: NewQuestion) => void
	onRemove: (index: number) => void
}

export const QuestionInput: React.FC<Props> = ({
	index,
	question,
	onChange,
	onRemove,
}) => {
	return (
		<div className='border p-4 mb-4 rounded'>
			<div className='flex justify-between mb-2'>
				<h4>Question {index + 1}</h4>
				<button className='text-red-500' onClick={() => onRemove(index)}>
					Remove
				</button>
			</div>
			<input
				className='border p-2 w-full mb-2'
				placeholder='Question text'
				value={question.text}
				onChange={e => onChange(index, { ...question, text: e.target.value })}
			/>
			<select
				className='border p-2 w-full mb-2'
				value={question.type}
				onChange={e =>
					onChange(index, {
						...question,
						type: e.target.value as NewQuestion['type'],
					})
				}
			>
				<option className='text-white bg-[#242424]' value='TEXT'>
					Text
				</option>
				<option className='text-white bg-[#242424]' value='SINGLE_CHOICE'>
					Single Choice
				</option>
				<option className='text-white bg-[#242424]' value='MULTIPLE_CHOICE'>
					Multiple Choice
				</option>
			</select>
			{(question.type === 'SINGLE_CHOICE' ||
				question.type === 'MULTIPLE_CHOICE') && (
				<input
					className='border p-2 w-full mb-2'
					placeholder='Options (comma separated)'
					value={question.options.join(',')}
					onChange={e =>
						onChange(index, {
							...question,
							options: e.target.value.split(',').map(o => o.trim()),
						})
					}
				/>
			)}
			<input
				className='border p-2 w-full mb-2'
				placeholder='Answer'
				value={question.answer ?? ''}
				onChange={e => onChange(index, { ...question, answer: e.target.value })}
			/>
		</div>
	)
}
