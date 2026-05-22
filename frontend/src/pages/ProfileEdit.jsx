import { useState, useEffect } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import api from '../api/client'
import Navbar from '../components/Navbar'
import Footer from '../components/Footer'
import styles from './ProfileEdit.module.css'

export default function ProfileEdit() {
  const { id } = useParams()
  const navigate = useNavigate()
  const [form, setForm] = useState({ name: '', is_child_profile: false })
  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)

  useEffect(() => {
    api.get(`/profiles/${id}/`).then(({ data }) => {
      setForm({ name: data.name, is_child_profile: data.is_child_profile })
      setLoading(false)
    })
  }, [id])

  const handleSubmit = async (e) => {
    e.preventDefault()
    setSaving(true)
    await api.put(`/profiles/${id}/`, form)
    setSaving(false)
    navigate('/profiles')
  }

  const handleDelete = async () => {
    if (!confirm('Eliminar este perfil?')) return
    await api.delete(`/profiles/${id}/`)
    navigate('/profiles')
  }

  if (loading) return <div className={styles.loading}>Cargando...</div>

  return (
    <>
      <Navbar />
      <main className={styles.main}>
        <div className={styles.card}>
          <h2 className={styles.title}>Editar perfil</h2>
          <form onSubmit={handleSubmit} className={styles.form}>
            <label className={styles.label}>Nombre</label>
            <input
              className={styles.input}
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
              required
            />
            <label className={styles.checkLabel}>
              <input
                type="checkbox"
                checked={form.is_child_profile}
                onChange={(e) => setForm({ ...form, is_child_profile: e.target.checked })}
              />
              Perfil infantil
            </label>
            <div className={styles.actions}>
              <button type="submit" className={styles.saveBtn} disabled={saving}>
                {saving ? 'Guardando...' : 'Guardar cambios'}
              </button>
              <button type="button" className={styles.backBtn} onClick={() => navigate('/profiles')}>
                Cancelar
              </button>
            </div>
          </form>
          <button className={styles.deleteBtn} onClick={handleDelete}>
            Eliminar perfil
          </button>
        </div>
      </main>
      <Footer />
    </>
  )
}
