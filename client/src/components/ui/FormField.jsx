import { Children, cloneElement } from 'react'
import styles from './FormField.module.css'

export default function FormField({ id, label, error, hint, children }) {
  const errorId = `${id}-error`
  const hintId = `${id}-hint`
  const describedBy = [error ? errorId : null, hint ? hintId : null].filter(Boolean).join(' ')
  const control = cloneElement(Children.only(children), {
    id,
    'aria-invalid': error ? true : undefined,
    'aria-describedby': describedBy || undefined,
  })

  return (
    <div className={styles.field}>
      <label className={styles.label} htmlFor={id}>{label}</label>
      {control}
      {hint ? <p className={styles.hint} id={hintId}>{hint}</p> : null}
      {error ? (
        <p className={styles.error} id={errorId} role="alert">
          {error}
        </p>
      ) : null}
    </div>
  )
}
