import { Children, cloneElement } from 'react'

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
    <div>
      <label htmlFor={id}>{label}</label>
      {control}
      {hint ? <p id={hintId}>{hint}</p> : null}
      {error ? <p id={errorId} role="alert">{error}</p> : null}
    </div>
  )
}
