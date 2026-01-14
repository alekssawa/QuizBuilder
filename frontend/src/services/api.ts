import type { NewQuiz, Quiz } from '../types/quiz.types'

export const API_URL = import.meta.env.VITE_BACKEND_URL

console.log(API_URL)

export const fetchQuizzes = async (): Promise<Quiz[]> => {
  const res = await fetch(`${API_URL}/quizzes`)
  if (!res.ok) throw new Error('Failed to fetch quizzes')
  return res.json()
}

export const fetchQuizById = async (id: string): Promise<Quiz> => {
  const res = await fetch(`${API_URL}/quizzes/${id}`)
  if (!res.ok) throw new Error('Failed to fetch quiz')
  return res.json()
}

export const createQuiz = async (data: NewQuiz): Promise<Quiz> => {
  const res = await fetch(`${API_URL}/quizzes`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(data),
  })
  if (!res.ok) throw new Error('Failed to create quiz')
  return res.json()
}

export const deleteQuiz = async (id: string): Promise<void> => {
  const res = await fetch(`${API_URL}/quizzes/${id}`, { method: 'DELETE' })
  if (!res.ok) throw new Error('Failed to delete quiz')
}
