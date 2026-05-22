import { NavLink } from 'react-router-dom'
import styles from './AdminSidebar.module.css'

const ITEMS = [
  { to: '/admin', label: 'Dashboard', exact: true },
  { to: '/admin/movies', label: 'Peliculas' },
  { to: '/admin/series', label: 'Series' },
  { to: '/admin/seasons', label: 'Temporadas' },
  { to: '/admin/episodes', label: 'Episodios' },
  { to: '/admin/sports', label: 'Deportes' },
  { to: '/admin/categories', label: 'Categorias' },
  { to: '/admin/users', label: 'Usuarios' },
  { to: '/admin/profiles', label: 'Perfiles' },
]

export default function AdminSidebar() {
  return (
    <aside className={styles.sidebar}>
      <p className={styles.heading}>Panel Admin</p>
      <nav className={styles.nav}>
        {ITEMS.map(({ to, label, exact }) => (
          <NavLink
            key={to}
            to={to}
            end={exact}
            className={({ isActive }) => `${styles.item} ${isActive ? styles.active : ''}`}
          >
            {label}
          </NavLink>
        ))}
      </nav>
    </aside>
  )
}
