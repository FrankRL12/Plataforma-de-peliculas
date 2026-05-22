import { useState, useEffect } from 'react'
import { Routes, Route, useParams } from 'react-router-dom'
import Navbar from '../components/Navbar'
import AdminSidebar from '../components/AdminSidebar'
import AdminTable from '../components/AdminTable'
import AdminForm from '../components/AdminForm'
import api from '../api/client'
import styles from './AdminDashboard.module.css'

function StatsWidget({ label, value, color }) {
  return (
    <div className={styles.stat} style={{ borderColor: color }}>
      <p className={styles.statValue}>{value}</p>
      <p className={styles.statLabel}>{label}</p>
    </div>
  )
}

function AdminStats() {
  const [stats, setStats] = useState(null)
  useEffect(() => {
    api.get('/admin-panel/stats/').then(({ data }) => setStats(data))
  }, [])
  if (!stats) return <p className={styles.loading}>Cargando estadisticas...</p>
  return (
    <div>
      <h2 className={styles.sectionTitle}>Dashboard</h2>
      <div className={styles.statsGrid}>
        <StatsWidget label="Usuarios" value={stats.users} color="#0095f6" />
        <StatsWidget label="Peliculas" value={stats.movies} color="#9f7aea" />
        <StatsWidget label="Series" value={stats.series} color="#48bb78" />
        <StatsWidget label="Deportes" value={stats.sports} color="#ed8936" />
        <StatsWidget label="Categorias" value={stats.categories} color="#fc8181" />
        <StatsWidget label="Episodios" value={stats.episodes} color="#f6e05e" />
        <StatsWidget label="Temporadas" value={stats.seasons} color="#4fd1c5" />
        <StatsWidget label="Perfiles" value={stats.profiles} color="#f687b3" />
      </div>
    </div>
  )
}

const MODULES = {
  movies: {
    title: 'Peliculas',
    endpoint: '/admin-panel/movies/',
    columns: [
      { key: 'id', label: 'ID' },
      { key: 'title', label: 'Titulo' },
      { key: 'classification', label: 'Clasificacion' },
      { key: 'release_year', label: 'Ano' },
      { key: 'is_featured', label: 'Destacada', render: (v) => v ? 'Si' : 'No' },
      { key: 'is_active', label: 'Activa', render: (v) => v ? 'Si' : 'No' },
    ],
    fields: [
      { name: 'title', label: 'Titulo', required: true },
      { name: 'description', label: 'Descripcion', type: 'textarea' },
      { name: 'video_url', label: 'URL del video', type: 'url' },
      { name: 'release_year', label: 'Ano de estreno', type: 'number' },
      { name: 'duration', label: 'Duracion (min)', type: 'number' },
      { name: 'classification', label: 'Clasificacion', type: 'select',
        options: ['G','PG','PG-13','R','NC-17'].map((v) => ({ value: v, label: v })) },
      { name: 'is_featured', label: 'Destacada', type: 'checkbox' },
      { name: 'is_active', label: 'Activa', type: 'checkbox' },
    ],
  },
  series: {
    title: 'Series',
    endpoint: '/admin-panel/series/',
    columns: [
      { key: 'id', label: 'ID' },
      { key: 'title', label: 'Titulo' },
      { key: 'classification', label: 'Clasificacion' },
      { key: 'release_year', label: 'Ano' },
      { key: 'is_featured', label: 'Destacada', render: (v) => v ? 'Si' : 'No' },
    ],
    fields: [
      { name: 'title', label: 'Titulo', required: true },
      { name: 'description', label: 'Descripcion', type: 'textarea' },
      { name: 'release_year', label: 'Ano de estreno', type: 'number' },
      { name: 'classification', label: 'Clasificacion', type: 'select',
        options: ['G','PG','PG-13','R','NC-17'].map((v) => ({ value: v, label: v })) },
      { name: 'is_featured', label: 'Destacada', type: 'checkbox' },
      { name: 'is_active', label: 'Activa', type: 'checkbox' },
    ],
  },
  categories: {
    title: 'Categorias',
    endpoint: '/admin-panel/categories/',
    columns: [
      { key: 'id', label: 'ID' },
      { key: 'name', label: 'Nombre' },
      { key: 'slug', label: 'Slug' },
      { key: 'is_active', label: 'Activa', render: (v) => v ? 'Si' : 'No' },
    ],
    fields: [
      { name: 'name', label: 'Nombre', required: true },
      { name: 'description', label: 'Descripcion', type: 'textarea' },
      { name: 'is_active', label: 'Activa', type: 'checkbox' },
    ],
  },
  seasons: {
    title: 'Temporadas',
    endpoint: '/admin-panel/seasons/',
    columns: [
      { key: 'id', label: 'ID' },
      { key: 'series_title', label: 'Serie' },
      { key: 'season_number', label: 'Numero' },
      { key: 'title', label: 'Titulo' },
    ],
    fields: [
      { name: 'series', label: 'ID de Serie', type: 'number', required: true },
      { name: 'season_number', label: 'Numero de temporada', type: 'number', required: true },
      { name: 'title', label: 'Titulo (opcional)' },
      { name: 'description', label: 'Descripcion', type: 'textarea' },
    ],
  },
  episodes: {
    title: 'Episodios',
    endpoint: '/admin-panel/episodes/',
    columns: [
      { key: 'id', label: 'ID' },
      { key: 'series_title', label: 'Serie' },
      { key: 'season_number', label: 'Temporada' },
      { key: 'episode_number', label: 'Ep.' },
      { key: 'title', label: 'Titulo' },
    ],
    fields: [
      { name: 'season', label: 'ID de Temporada', type: 'number', required: true },
      { name: 'episode_number', label: 'Numero de episodio', type: 'number', required: true },
      { name: 'title', label: 'Titulo', required: true },
      { name: 'description', label: 'Descripcion', type: 'textarea' },
      { name: 'duration', label: 'Duracion (min)', type: 'number' },
      { name: 'video_url', label: 'URL del video', type: 'url' },
    ],
  },
  sports: {
    title: 'Deportes',
    endpoint: '/admin-panel/sports/',
    columns: [
      { key: 'id', label: 'ID' },
      { key: 'title', label: 'Titulo' },
      { key: 'sport_type', label: 'Tipo' },
      { key: 'is_live', label: 'En vivo', render: (v) => v ? 'Si' : 'No' },
    ],
    fields: [
      { name: 'title', label: 'Titulo', required: true },
      { name: 'description', label: 'Descripcion', type: 'textarea' },
      { name: 'sport_type', label: 'Tipo de deporte' },
      { name: 'video_url', label: 'URL del video', type: 'url' },
      { name: 'event_date', label: 'Fecha del evento', type: 'datetime-local' },
      { name: 'is_live', label: 'En vivo', type: 'checkbox' },
      { name: 'is_active', label: 'Activo', type: 'checkbox' },
    ],
  },
  users: {
    title: 'Usuarios',
    endpoint: '/admin-panel/users/',
    columns: [
      { key: 'id', label: 'ID' },
      { key: 'email', label: 'Email' },
      { key: 'username', label: 'Username' },
      { key: 'is_staff', label: 'Staff', render: (v) => v ? 'Si' : 'No' },
      { key: 'is_active', label: 'Activo', render: (v) => v ? 'Si' : 'No' },
    ],
    fields: [
      { name: 'username', label: 'Username', required: true },
      { name: 'email', label: 'Email', type: 'email', required: true },
      { name: 'first_name', label: 'Nombre' },
      { name: 'last_name', label: 'Apellido' },
      { name: 'is_staff', label: 'Es Staff', type: 'checkbox' },
      { name: 'is_active', label: 'Activo', type: 'checkbox' },
    ],
  },
  profiles: {
    title: 'Perfiles',
    endpoint: '/admin-panel/profiles/',
    columns: [
      { key: 'id', label: 'ID' },
      { key: 'name', label: 'Nombre' },
      { key: 'user', label: 'Usuario ID' },
      { key: 'is_child_profile', label: 'Infantil', render: (v) => v ? 'Si' : 'No' },
    ],
    fields: [
      { name: 'name', label: 'Nombre', required: true },
      { name: 'is_child_profile', label: 'Perfil infantil', type: 'checkbox' },
    ],
  },
}

function ModuleCrud({ moduleKey }) {
  const config = MODULES[moduleKey]
  const [rows, setRows] = useState([])
  const [loading, setLoading] = useState(true)
  const [showForm, setShowForm] = useState(false)
  const [editRow, setEditRow] = useState(null)
  const [formValues, setFormValues] = useState({})
  const [saving, setSaving] = useState(false)

  const load = () => {
    setLoading(true)
    api.get(config.endpoint).then(({ data }) => {
      setRows(Array.isArray(data) ? data : data.results || [])
      setLoading(false)
    })
  }

  useEffect(() => { load() }, [moduleKey])

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target
    setFormValues((prev) => ({ ...prev, [name]: type === 'checkbox' ? checked : value }))
  }

  const openCreate = () => { setEditRow(null); setFormValues({}); setShowForm(true) }
  const openEdit = (row) => { setEditRow(row); setFormValues(row); setShowForm(true) }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setSaving(true)
    try {
      if (editRow) {
        await api.patch(`${config.endpoint}${editRow.id}/`, formValues)
      } else {
        await api.post(config.endpoint, formValues)
      }
      load()
      setShowForm(false)
    } finally {
      setSaving(false)
    }
  }

  const handleDelete = async (row) => {
    if (!confirm(`Eliminar registro ${row.id}?`)) return
    await api.delete(`${config.endpoint}${row.id}/`)
    load()
  }

  return (
    <div>
      <div className={styles.moduleHeader}>
        <h2 className={styles.sectionTitle}>{config.title}</h2>
        <button className={styles.createBtn} onClick={openCreate}>+ Nuevo</button>
      </div>
      {showForm ? (
        <div className={styles.formWrapper}>
          <h3 className={styles.formTitle}>{editRow ? 'Editar' : 'Crear'} {config.title}</h3>
          <AdminForm
            fields={config.fields}
            values={formValues}
            onChange={handleChange}
            onSubmit={handleSubmit}
            onCancel={() => setShowForm(false)}
            loading={saving}
          />
        </div>
      ) : (
        <AdminTable
          columns={config.columns}
          rows={rows}
          loading={loading}
          onEdit={openEdit}
          onDelete={handleDelete}
        />
      )}
    </div>
  )
}

export default function AdminDashboard() {
  const { module } = useParams()
  return (
    <div className={styles.page}>
      <Navbar />
      <div className={styles.layout}>
        <AdminSidebar />
        <main className={styles.content}>
          {module ? <ModuleCrud moduleKey={module} /> : <AdminStats />}
        </main>
      </div>
    </div>
  )
}
