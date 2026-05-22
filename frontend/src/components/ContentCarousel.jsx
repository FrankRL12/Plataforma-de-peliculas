import { useRef } from 'react'
import ContentCard from './ContentCard'
import styles from './ContentCarousel.module.css'

export default function ContentCarousel({ title, items = [], type = 'movie', onCardClick }) {
  const trackRef = useRef(null)

  const scroll = (dir) => {
    const track = trackRef.current
    if (track) track.scrollBy({ left: dir * 440, behavior: 'smooth' })
  }

  if (!items.length) return null

  return (
    <section className={styles.section}>
      <h2 className={styles.title}>{title}</h2>
      <div className={styles.wrapper}>
        <button className={`${styles.arrow} ${styles.left}`} onClick={() => scroll(-1)}>&#8249;</button>
        <div className={styles.track} ref={trackRef}>
          {items.map((item) => (
            <ContentCard key={item.id} item={item} type={type} onClick={onCardClick} />
          ))}
        </div>
        <button className={`${styles.arrow} ${styles.right}`} onClick={() => scroll(1)}>&#8250;</button>
      </div>
    </section>
  )
}
