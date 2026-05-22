import { useEffect, useState } from 'react'
import Navbar from '../components/Navbar'
import Footer from '../components/Footer'
import ContentCarousel from '../components/ContentCarousel'
import api from '../api/client'
import styles from './KidsFamily.module.css'

export default function KidsFamily() {
  const [kidsMovies, setKidsMovies] = useState([])
  const [kidsSeries, setKidsSeries] = useState([])

  useEffect(() => {
    api.get('/movies/?category=infantil').then(({ data }) =>
      setKidsMovies(Array.isArray(data) ? data : data.results || [])
    )
    api.get('/movies/?category=familiar').then(({ data }) => {
      setKidsMovies((prev) => [...prev, ...(Array.isArray(data) ? data : data.results || [])])
    })
    api.get('/series/?category=infantil').then(({ data }) =>
      setKidsSeries(Array.isArray(data) ? data : data.results || [])
    )
    api.get('/series/?category=animacion').then(({ data }) => {
      setKidsSeries((prev) => [...prev, ...(Array.isArray(data) ? data : data.results || [])])
    })
  }, [])

  return (
    <div className={styles.page}>
      <Navbar />
      <main className={styles.main}>
        <div className={styles.hero}>
          <h1 className={styles.heroTitle}>Ninos y Familia</h1>
          <p className={styles.heroSub}>Contenido seguro y divertido para toda la familia</p>
        </div>
        <div className={styles.content}>
          <ContentCarousel title="Peliculas infantiles" items={kidsMovies} type="movie" />
          <ContentCarousel title="Series y animacion" items={kidsSeries} type="series" />
        </div>
      </main>
      <Footer />
    </div>
  )
}
