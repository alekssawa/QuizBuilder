import { PrismaClient } from '../../prisma/generated/prisma/client'
import { CreateQuizDTO } from '../types/quiz.types.js'

import { PrismaPg } from '@prisma/adapter-pg'
import "dotenv/config"

const adapter = new PrismaPg({ 
  connectionString: process.env.DATABASE_URL 
});
const prisma = new PrismaClient({ adapter });

export const createQuiz = async (data: CreateQuizDTO) => {
  return prisma.quiz.create({
    data: {
      title: data.title,
      questions: {
        create: data.questions.map(q => ({
          text: q.text,
          type: q.type,
          options: q.options ?? [],
          answer: q.answer
        }))
      }
    }
  })
}

export const getAllQuizzes = async () => {
  return prisma.quiz.findMany({
    select: {
      id: true,
      title: true,
      _count: {
        select: { questions: true }
      }
    }
  })
}

export const getQuizById = async (id: string) => {
  return prisma.quiz.findUnique({
    where: { id },
    include: { questions: true }
  })
}

export const deleteQuiz = async (id: string) => {
  return prisma.quiz.delete({
    where: { id }
  })
}
