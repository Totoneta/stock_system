import { BrowserRouter, Route, Routes } from 'react-router-dom'
import './App.css'
import MainLayout from './layout/base'
import HomePage from './pages/homepage/homepage'
import GamesPage from './pages/gamespage/gamespage'

export default function App() {
  return (
    <BrowserRouter>
      <MainLayout>
        <Routes>
          <Route path='/' element={<HomePage />} />
          <Route path='/games' element={<GamesPage />} />
        </Routes>
      </MainLayout>
    </BrowserRouter>
  )
}


