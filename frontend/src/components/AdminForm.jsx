import styles from './AdminForm.module.css'

export default function AdminForm({ fields = [], values = {}, onChange, onSubmit, onCancel, loading, submitLabel = 'Guardar' }) {
  return (
    <form className={styles.form} onSubmit={onSubmit}>
      {fields.map((field) => (
        <div key={field.name} className={styles.field}>
          <label className={styles.label}>{field.label}</label>
          {field.type === 'textarea' ? (
            <textarea
              className={styles.input}
              name={field.name}
              value={values[field.name] ?? ''}
              onChange={onChange}
              rows={4}
              required={field.required}
            />
          ) : field.type === 'select' ? (
            <select
              className={styles.input}
              name={field.name}
              value={values[field.name] ?? ''}
              onChange={onChange}
              required={field.required}
            >
              <option value="">-- Seleccionar --</option>
              {field.options?.map((opt) => (
                <option key={opt.value} value={opt.value}>{opt.label}</option>
              ))}
            </select>
          ) : field.type === 'checkbox' ? (
            <input
              type="checkbox"
              className={styles.checkbox}
              name={field.name}
              checked={!!values[field.name]}
              onChange={onChange}
            />
          ) : (
            <input
              className={styles.input}
              type={field.type || 'text'}
              name={field.name}
              value={values[field.name] ?? ''}
              onChange={onChange}
              required={field.required}
              placeholder={field.placeholder}
            />
          )}
        </div>
      ))}
      <div className={styles.actions}>
        <button type="submit" className={styles.submit} disabled={loading}>
          {loading ? 'Guardando...' : submitLabel}
        </button>
        <button type="button" className={styles.cancel} onClick={onCancel}>
          Cancelar
        </button>
      </div>
    </form>
  )
}
