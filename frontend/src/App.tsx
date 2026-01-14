import React from 'react'
import {
	Link,
	Route,
	BrowserRouter as Router,
	Routes,
	useParams,
} from 'react-router-dom'
import { CreateQuiz } from './pages/CreateQuiz'
import { QuizDetail } from './pages/QuizDetail'
import { QuizList } from './pages/QuizList'

const QuizDetailWrapper: React.FC = () => {
	const { id } = useParams<{ id: string }>()
	if (!id) return <p>Quiz ID not found</p>
	return <QuizDetail id={id} />
}

const App: React.FC = () => {
	return (
		<Router>
			<div className='p-4'>
				<nav className='flex gap-4 mb-6 justify-center'>
					<Link className='text-blue-500' to='/create'>
						Create Quiz
					</Link>
					<Link className='text-blue-500' to='/quizzes'>
						All Quizzes
					</Link>
				</nav>

				<Routes>
					<Route path='/create' element={<CreateQuiz />} />
					<Route path='/quizzes' element={<QuizList />} />
					<Route path='/quizzes/:id' element={<QuizDetailWrapper />} />
					<Route path='/' element={<QuizList />} />
					<Route path='*' element={<p>Page not found</p>} />
				</Routes>
			</div>
		</Router>
	)
}

export default App
