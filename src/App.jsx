import { useState } from 'react'
import { Routes, Route, Navigate } from 'react-router-dom'
import Login from './pages/Login'
import Dashboard from './pages/Dashboard'
import UploadReceipt from './pages/UploadReceipt'
import VendorMapping from './pages/VendorMapping'
import FileRenaming from './pages/FileRenaming'
import Navbar from './components/Navbar'

export default function App() {
  const [user, setUser] = useState(localStorage.getItem('username') || '')
  
  return (
    <div className="min-h-screen bg-gray-50">
      {user && <Navbar username={user} setUser={setUser} />}
      
      <Routes>
        <Route 
          path="/" 
          element={user ? <Navigate to="/dashboard" /> : <Login setUser={setUser} />} 
        />
        <Route 
          path="/dashboard" 
          element={user ? <Dashboard username={user} /> : <Navigate to="/" />} 
        />
        <Route 
          path="/upload" 
          element={user ? <UploadReceipt /> : <Navigate to="/" />} 
        />
        <Route 
          path="/vendor-mapping" 
          element={user ? <VendorMapping /> : <Navigate to="/" />} 
        />
        <Route 
          path="/file-renaming" 
          element={user ? <FileRenaming /> : <Navigate to="/" />} 
        />
      </Routes>
    </div>
  )
}
