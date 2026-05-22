import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAuth } from '../hooks/useAuth'
import ProfileCard from '../components/ProfileCard'
import api from '../api/client'
import styles from './ProfileSelection.module.css'

export default function ProfileSelection() {
  const { user, selectProfile } = useAuth()
  const navigate = useNavigate()
  const [profiles, setProfiles] = useState([])
  const [loading, setLoading] = useState(true)
  const [newName, setNewName] = useState('')
  const [isChild, setIsChild] = useState(false)
  const [showForm, setShowForm] = useState(false)

  useEffect(() => {
    api.get('/profiles/').then(({ data }) => {
      setProfiles(Array.isArray(data) ? data : data.results || [])
      setLoading(false)
    })
  }, [])

  const handleSelect = (profile) => {
    selectProfile(profile)
    navigate('/home')
  }

  const handleCreate = async (e) => {
    e.preventDefault()
    const { data } = await api.post('/profiles/', { name: newName, is_child_profile: isChild })
    setProfiles([...profiles, data])
    setNewName('')
    setIsChild(false)
    setShowForm(false)
  }

  return (
    <div className={styles.page}>
      <h1 className={styles.logo}>Flixora</h1>
      <h2 className={styles.title}>Quien esta viendo?</h2>
      {loading ? (
        <p className={styles.loading}>Cargando perfiles...</p>
      ) : (
        <div className={styles.grid}>
          {profiles.map((p) => (
            <ProfileCard key={p.id} profile={p} onClick={handleSelect} />
          ))}
          <button className={styles.addBtn} onClick={() => setShowForm(true)}>
            <span className={styles.plus}>+</span>
            <span>Agregar perfil</span>
          </button>
        </div>
      )}
      {showForm && (
        <div className={styles.modal}>
          <div className={styles.modalCard}>
            <h3>Nuevo perfil</h3>
            <form onSubmit={handleCreate} className={styles.form}>
              <input
                className={styles.input}
                placeholder="Nombre del perfil"
                value={newName}
                onChange={(e) => setNewName(e.target.value)}
                required
              />
              <label className={styles.checkLabel}>
                <input type="checkbox" checked={isChild} onChange={(e) => setIsChild(e.target.checked)} />
                Perfil infantil
              </label>
              <div className={styles.actions}>
                <button type="submit" className={styles.saveBtn}>Crear</button>
                <button type="button" className={styles.cancelBtn} onClick={() => setShowForm(false)}>Cancelar</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  )
}
