import cors from 'cors'
import dotenv from 'dotenv'
import express from 'express'

import quizzesRoutes from './routes/quizzes.routes.js'

const app = express()

app.use(cors())
app.use(express.json())

app.use('/quizzes', quizzesRoutes)

dotenv.config()

const PORT = process.env.PORT || 5000

app.listen(PORT, () => {
  console.log(`🚀 Server running on port ${PORT}`)
})