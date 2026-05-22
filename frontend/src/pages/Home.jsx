import { useEffect, useState } from 'react'
import Navbar from '../components/Navbar'
import Footer from '../components/Footer'
import HeroBanner from '../components/HeroBanner'
import ContentCarousel from '../components/ContentCarousel'
import api from '../api/client'
import styles from './Home.module.css'

export default function Home() {
  const [featuredMovies, setFeaturedMovies] = useState([])
  const [movies, setMovies] = useState([])
  const [series, setSeries] = useState([])
  const [featuredSeries, setFeaturedSeries] = useState([])

  useEffect(() => {
    api.get('/movies/?featured=true').then(({ data }) => {
      const items = Array.isArray(data) ? data : data.results || []
      setFeaturedMovies(items)
    })
    api.get('/movies/').then(({ data }) => {
      setMovies(Array.isArray(data) ? data : data.results || [])
    })
    api.get('/series/?featured=true').then(({ data }) => {
      const items = Array.isArray(data) ? data : data.results || []
      setFeaturedSeries(items)
    })
    api.get('/series/').then(({ data }) => {
      setSeries(Array.isArray(data) ? data : data.results || [])
    })
  }, [])

  const hero = featuredMovies[0] || featuredSeries[0]

  return (
    <div className={styles.page}>
      <Navbar />
      <main className={styles.main}>
        <HeroBanner item={hero} />
        <div className={styles.content}>
          <ContentCarousel title="Peliculas destacadas" items={featuredMovies} type="movie" />
          <ContentCarousel title="Todas las peliculas" items={movies} type="movie" />
          <ContentCarousel title="Series destacadas" items={featuredSeries} type="series" />
          <ContentCarousel title="Todas las series" items={series} type="series" />
        </div>
      </main>
      <Footer />
    </div>
  )
}
