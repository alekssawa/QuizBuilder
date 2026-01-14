export type Question = {
  id: string
  quizId: string
  type: 'TEXT' | 'SINGLE_CHOICE' | 'MULTIPLE_CHOICE'
  text: string
  options: string[]
  answer?: string
}

export type Quiz = {
  id: string
  title: string
  createdAt: string
  _count: { questions: number }
  questions: Question[]
}

export type NewQuestion = {
  type: 'TEXT' | 'SINGLE_CHOICE' | 'MULTIPLE_CHOICE'
  text: string
  options: string[]
  answer?: string
}

export type NewQuiz = {
  title: string
  questions: NewQuestion[]
}
