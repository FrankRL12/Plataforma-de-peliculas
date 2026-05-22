import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useAuth } from '../hooks/useAuth'
import styles from './Navbar.module.css'

export default function Navbar() {
  const { user, selectedProfile, logout } = useAuth()
  const navigate = useNavigate()
  const [menuOpen, setMenuOpen] = useState(false)
  const [profileOpen, setProfileOpen] = useState(false)

  const handleLogout = () => {
    logout()
    navigate('/login')
  }

  return (
    <nav className={styles.navbar}>
      <div className={styles.left}>
        <Link to="/home" className={styles.logo}>Flixora</Link>
        <div className={`${styles.links} ${menuOpen ? styles.open : ''}`}>
          <Link to="/home" className={styles.link}>Inicio</Link>
          <Link to="/series" className={styles.link}>Series</Link>
          <Link to="/movies" className={styles.link}>Peliculas</Link>
          <Link to="/sports" className={styles.link}>Deportes</Link>
          <Link to="/kids-family" className={styles.link}>Ninos y Familia</Link>
        </div>
      </div>

      <div className={styles.right}>
        <button
          className={styles.profileBtn}
          onClick={() => setProfileOpen(!profileOpen)}
        >
          <div className={styles.avatar}>
            {selectedProfile?.avatar
              ? <img src={selectedProfile.avatar} alt={selectedProfile.name} />
              : <span>{selectedProfile?.name?.[0] || user?.username?.[0] || 'U'}</span>
            }
          </div>
          <span className={styles.profileName}>{selectedProfile?.name || user?.username}</span>
          <span className={styles.arrow}>{profileOpen ? '▲' : '▼'}</span>
        </button>

        {profileOpen && (
          <div className={styles.dropdown}>
            <Link to="/profiles" className={styles.dropdownItem} onClick={() => setProfileOpen(false)}>
              Cambiar perfil
            </Link>
            {user?.is_staff && (
              <Link to="/admin" className={styles.dropdownItem} onClick={() => setProfileOpen(false)}>
                Panel admin
              </Link>
            )}
            <button className={styles.dropdownItem} onClick={handleLogout}>
              Cerrar sesion
            </button>
          </div>
        )}

        <button
          className={styles.hamburger}
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Menu"
        >
          <span /><span /><span />
        </button>
      </div>
    </nav>
  )
}
