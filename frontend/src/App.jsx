import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import { AuthProvider } from './context/AuthContext'
import PrivateRoute from './components/PrivateRoute'
import AdminRoute from './components/AdminRoute'
import Login from './pages/Login'
import Register from './pages/Register'
import ProfileSelection from './pages/ProfileSelection'
import ProfileEdit from './pages/ProfileEdit'
import Home from './pages/Home'
import Movies from './pages/Movies'
import SeriesPage from './pages/Series'
import Sports from './pages/Sports'
import KidsFamily from './pages/KidsFamily'
import AdminDashboard from './pages/AdminDashboard'

export default function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <Routes>
          {/* Publicas */}
          <Route path="/" element={<Navigate to="/login" replace />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />

          {/* Requieren autenticacion */}
          <Route path="/profiles" element={<PrivateRoute><ProfileSelection /></PrivateRoute>} />
          <Route path="/profiles/edit/:id" element={<PrivateRoute><ProfileEdit /></PrivateRoute>} />

          {/* Requieren perfil seleccionado */}
          <Route path="/home" element={<PrivateRoute><Home /></PrivateRoute>} />
          <Route path="/movies" element={<PrivateRoute><Movies /></PrivateRoute>} />
          <Route path="/series" element={<PrivateRoute><SeriesPage /></PrivateRoute>} />
          <Route path="/sports" element={<PrivateRoute><Sports /></PrivateRoute>} />
          <Route path="/kids-family" element={<PrivateRoute><KidsFamily /></PrivateRoute>} />

          {/* Admin */}
          <Route path="/admin" element={<AdminRoute><AdminDashboard /></AdminRoute>} />
          <Route path="/admin/:module" element={<AdminRoute><AdminDashboard /></AdminRoute>} />

          {/* Fallback */}
          <Route path="*" element={<Navigate to="/login" replace />} />
        </Routes>
      </BrowserRouter>
    </AuthProvider>
  )
}
