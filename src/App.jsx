import { Route, BrowserRouter as Router, Routes } from 'react-router-dom'
import './App.scss'
import { Home } from './pages/Home/Home'
import { InnerPage } from './pages/Inner/InnerPage'
function App() {
	return (
		<Router>
			<Routes>
				<Route path='/' element={<Home />} />
				<Route path='/inner/page' element={<InnerPage />} />
			</Routes>
		</Router>
	)
}

export default App
