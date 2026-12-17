import { Route, Routes } from 'react-router'
import Navbar from './components/Navbar'
import { StudentProvider } from './context/StudentContext'
import About from './pages/About'
import Home from './pages/Home'
import Items from './pages/Items'

export default function App() {
  return (
    <StudentProvider>
      <Navbar />
      <main>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/items" element={<Items />} />
          <Route path="/about" element={<About />} />
        </Routes>
      </main>
    </StudentProvider>
  )
}