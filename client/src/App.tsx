import { Routes, Route } from 'react-router-dom'
import Register from './pages/Register'
import Login from './pages/Login'
import Home from './pages/Home'
import InsightPage from './pages/InsightPage'
import BillingPage from './pages/BillingPage'
import ProfilePage from './pages/ProfilePage'




export default function App() {
  return (
    <>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path='/insight' element={<InsightPage />} />
        <Route path='/billing' element={<BillingPage />} />
        <Route path='/profile' element={<ProfilePage />} />
      </Routes>
    </>
  )
}
