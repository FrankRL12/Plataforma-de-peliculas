import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useAuth } from '../hooks/useAuth'
import styles from './Auth.module.css'

export default function Register() {
  const { register } = useAuth()
  const navigate = useNavigate()
  const [form, setForm] = useState({ username: '', email: '', first_name: '', last_name: '', password: '', password_confirm: '' })
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value })

  const handleSubmit = async (e) => {
    e.preventDefault()
    if (form.password !== form.password_confirm) { setError('Las contrasenas no coinciden'); return }
    setLoading(true)
    setError('')
    try {
      await register(form)
      navigate('/login')
    } catch (err) {
      const data = err.response?.data
      const msg = data ? Object.values(data).flat().join(' ') : 'Error al registrarse'
      setError(msg)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className={styles.page}>
      <div className={styles.card}>
        <h1 className={styles.logo}>Flixora</h1>
        <h2 className={styles.title}>Crear cuenta</h2>
        {error && <p className={styles.error}>{error}</p>}
        <form onSubmit={handleSubmit} className={styles.form}>
          {[
            { name: 'first_name', placeholder: 'Nombre' },
            { name: 'last_name', placeholder: 'Apellido' },
            { name: 'username', placeholder: 'Nombre de usuario' },
            { name: 'email', placeholder: 'Correo electronico', type: 'email' },
            { name: 'password', placeholder: 'Contrasena', type: 'password' },
            { name: 'password_confirm', placeholder: 'Confirmar contrasena', type: 'password' },
          ].map(({ name, placeholder, type = 'text' }) => (
            <input
              key={name}
              className={styles.input}
              type={type}
              name={name}
              placeholder={placeholder}
              value={form[name]}
              onChange={handleChange}
              required
            />
          ))}
          <button type="submit" className={styles.btn} disabled={loading}>
            {loading ? 'Creando cuenta...' : 'Registrarse'}
          </button>
        </form>
        <p className={styles.footer}>
          Ya tienes cuenta? <Link to="/login" className={styles.link}>Iniciar sesion</Link>
        </p>
      </div>
    </div>
  )
}
