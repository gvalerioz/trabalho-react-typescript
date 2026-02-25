import { Routes, Route } from 'react-router-dom'
import Navbar from './components/Navbar'
import Home from './pages/Home'
import TaskMaster from './pages/TaskMaster'
import ConnectHub from './pages/ConnectHub'
import MoneyFlow from './pages/MoneyFlow'

function App() {
  return (
    <div className="min-h-screen bg-[#111111] text-gray-200">
      <Navbar />
      <main className="max-w-3xl mx-auto px-4 py-8">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/taskmaster" element={<TaskMaster />} />
          <Route path="/connecthub" element={<ConnectHub />} />
          <Route path="/moneyflow" element={<MoneyFlow />} />
        </Routes>
      </main>
    </div>
  )
}

export default App
