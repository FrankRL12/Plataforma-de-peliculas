import { useEffect, useState } from 'react'
import Navbar from '../components/Navbar'
import Footer from '../components/Footer'
import ContentCard from '../components/ContentCard'
import api from '../api/client'
import styles from './ContentGrid.module.css'

export default function SeriesPage() {
  const [series, setSeries] = useState([])
  const [categories, setCategories] = useState([])
  const [activeCategory, setActiveCategory] = useState('')
  const [search, setSearch] = useState('')
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    api.get('/categories/').then(({ data }) => {
      setCategories(Array.isArray(data) ? data : data.results || [])
    })
  }, [])

  useEffect(() => {
    const params = new URLSearchParams()
    if (activeCategory) params.set('category', activeCategory)
    if (search) params.set('search', search)
    api.get(`/series/?${params}`).then(({ data }) => {
      setSeries(Array.isArray(data) ? data : data.results || [])
      setLoading(false)
    })
  }, [activeCategory, search])

  return (
    <div className={styles.page}>
      <Navbar />
      <main className={styles.main}>
        <div className={styles.header}>
          <h1 className={styles.pageTitle}>Series</h1>
          <input
            className={styles.search}
            placeholder="Buscar serie..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>
        <div className={styles.filters}>
          <button className={`${styles.filter} ${!activeCategory ? styles.active : ''}`} onClick={() => setActiveCategory('')}>Todas</button>
          {categories.map((cat) => (
            <button
              key={cat.id}
              className={`${styles.filter} ${activeCategory === cat.slug ? styles.active : ''}`}
              onClick={() => setActiveCategory(cat.slug)}
            >{cat.name}</button>
          ))}
        </div>
        {loading ? <p className={styles.empty}>Cargando...</p> : (
          <div className={styles.grid}>
            {series.length ? series.map((s) => (
              <ContentCard key={s.id} item={s} type="series" />
            )) : <p className={styles.empty}>Sin resultados.</p>}
          </div>
        )}
      </main>
      <Footer />
    </div>
  )
}
