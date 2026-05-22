import styles from './AdminTable.module.css'

export default function AdminTable({ columns = [], rows = [], onEdit, onDelete, loading }) {
  if (loading) return <p className={styles.empty}>Cargando...</p>
  if (!rows.length) return <p className={styles.empty}>Sin registros.</p>

  return (
    <div className={styles.wrapper}>
      <table className={styles.table}>
        <thead>
          <tr>
            {columns.map((col) => <th key={col.key}>{col.label}</th>)}
            <th>Acciones</th>
          </tr>
        </thead>
        <tbody>
          {rows.map((row) => (
            <tr key={row.id}>
              {columns.map((col) => (
                <td key={col.key}>
                  {col.render ? col.render(row[col.key], row) : String(row[col.key] ?? '-')}
                </td>
              ))}
              <td>
                <div className={styles.actions}>
                  <button className={styles.editBtn} onClick={() => onEdit?.(row)}>Editar</button>
                  <button className={styles.deleteBtn} onClick={() => onDelete?.(row)}>Eliminar</button>
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
