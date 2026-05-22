import styles from './Footer.module.css'

export default function Footer() {
  const year = new Date().getFullYear()
  return (
    <footer className={styles.footer}>
      <div className={styles.inner}>
        <p className={styles.brand}>Flixora</p>
        <div className={styles.links}>
          <a href="#">Inicio</a>
          <a href="#">Ayuda</a>
          <a href="#">Privacidad</a>
          <a href="#">Terminos y condiciones</a>
          <a href="#">Contacto</a>
        </div>
        <p className={styles.copy}>&copy; {year} Flixora. Todos los derechos reservados.</p>
      </div>
    </footer>
  )
}
