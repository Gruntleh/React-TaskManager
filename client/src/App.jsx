import { Routes, Route } from 'react-router'
import './App.css'
import AllTasks from './pages/AllTasks.jsx'
import Home from './pages/Home.jsx'
import Navbar from './components/NavBar.jsx'
import AddTasks from './pages/AddTasks.jsx'
import ModTasks from './pages/ModifyTask.jsx'

export default function App() {

  return (
    <>
      <Navbar />
      <main className='container'>
      <Routes>
        <Route path="/" element={<Home /> } />
        <Route path="/alltasks" element={<AllTasks /> } />
        <Route path="/AddTasks" element={<AddTasks /> } />
        <Route path="/ModTasks" element={<ModTasks />} />
      </Routes>
    </main>
    </>
  )
}
