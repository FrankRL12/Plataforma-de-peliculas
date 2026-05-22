import { useEffect, useState } from 'react'
import Navbar from '../components/Navbar'
import Footer from '../components/Footer'
import ContentCard from '../components/ContentCard'
import api from '../api/client'
import styles from './ContentGrid.module.css'

export default function Sports() {
  const [sports, setSports] = useState([])
  const [filter, setFilter] = useState('')
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const params = new URLSearchParams()
    if (filter === 'live') params.set('is_live', 'true')
    else if (filter) params.set('sport_type', filter)
    api.get(`/sports/?${params}`).then(({ data }) => {
      setSports(Array.isArray(data) ? data : data.results || [])
      setLoading(false)
    })
  }, [filter])

  const SPORT_TYPES = ['Futbol', 'Basquet', 'Tenis', 'Beisbol', 'Box']

  return (
    <div className={styles.page}>
      <Navbar />
      <main className={styles.main}>
        <div className={styles.header}>
          <h1 className={styles.pageTitle}>Deportes</h1>
        </div>
        <div className={styles.filters}>
          <button className={`${styles.filter} ${!filter ? styles.active : ''}`} onClick={() => setFilter('')}>Todo</button>
          <button className={`${styles.filter} ${filter === 'live' ? styles.active : ''} ${styles.liveFilter}`} onClick={() => setFilter('live')}>
            En vivo
          </button>
          {SPORT_TYPES.map((t) => (
            <button key={t} className={`${styles.filter} ${filter === t ? styles.active : ''}`} onClick={() => setFilter(t)}>{t}</button>
          ))}
        </div>
        {loading ? <p className={styles.empty}>Cargando...</p> : (
          <div className={styles.grid}>
            {sports.length ? sports.map((s) => (
              <ContentCard key={s.id} item={s} type="sport" />
            )) : <p className={styles.empty}>Sin contenido deportivo disponible.</p>}
          </div>
        )}
      </main>
      <Footer />
    </div>
  )
}
