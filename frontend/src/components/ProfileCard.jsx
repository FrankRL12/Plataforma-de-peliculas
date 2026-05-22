import styles from './ProfileCard.module.css'

export default function ProfileCard({ profile, onClick, selected }) {
  return (
    <div
      className={`${styles.card} ${selected ? styles.selected : ''}`}
      onClick={() => onClick?.(profile)}
    >
      <div className={styles.avatar}>
        {profile.avatar
          ? <img src={profile.avatar} alt={profile.name} />
          : <span>{profile.name?.[0]?.toUpperCase()}</span>
        }
      </div>
      <p className={styles.name}>{profile.name}</p>
      {profile.is_child_profile && <span className={styles.badge}>Infantil</span>}
    </div>
  )
}
