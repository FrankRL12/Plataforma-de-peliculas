import styles from './HeroBanner.module.css'

export default function HeroBanner({ item }) {
  if (!item) return null
  const coverUrl = item.banner_image || item.cover_image
  return (
    <div
      className={styles.banner}
      style={{ backgroundImage: coverUrl ? `url(${coverUrl})` : undefined }}
    >
      <div className={styles.overlay} />
      <div className={styles.content}>
        <span className={styles.badge}>{item.classification}</span>
        <h1 className={styles.title}>{item.title}</h1>
        <p className={styles.desc}>{item.description?.slice(0, 200)}{item.description?.length > 200 ? '...' : ''}</p>
        <div className={styles.actions}>
          <button className={styles.playBtn}>&#9654; Reproducir</button>
          <button className={styles.infoBtn}>Mas informacion</button>
        </div>
      </div>
    </div>
  )
}
