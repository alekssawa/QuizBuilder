export type CreateQuizDTO = {
  title: string
  questions: {
    text: string
    type: 'TEXT' | 'SINGLE_CHOICE' | 'MULTIPLE_CHOICE'
    options?: string[]
    answer?: string
  }[]
}
