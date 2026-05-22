import styles from './ContentCard.module.css'

const TYPE_LABELS = { movie: 'PELICULA', series: 'SERIE', sport: 'DEPORTE' }

export default function ContentCard({ item, type = 'movie', onClick }) {
  const coverUrl = item.cover_image || item.thumbnail
  return (
    <div className={styles.card} onClick={() => onClick?.(item)}>
      <div className={styles.thumb}>
        {coverUrl
          ? <img src={coverUrl} alt={item.title} loading="lazy" />
          : <div className={styles.placeholder}>{item.title?.[0]}</div>
        }
        <div className={styles.hover}>
          <span className={styles.badge}>{TYPE_LABELS[type] || type.toUpperCase()}</span>
          {item.classification && <span className={styles.rating}>{item.classification}</span>}
          <span className={styles.playIcon}>&#9654;</span>
        </div>
        {item.is_live && <span className={styles.live}>EN VIVO</span>}
      </div>
      <div className={styles.info}>
        <p className={styles.title}>{item.title}</p>
        {item.release_year && <span className={styles.year}>{item.release_year}</span>}
        {item.duration && <span className={styles.duration}>{item.duration} min</span>}
      </div>
    </div>
  )
}
