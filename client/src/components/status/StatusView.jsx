import Button from '../ui/Button.jsx'

const DEFAULT_EMPTY_TEXT = 'Ничего не найдено'

export default function StatusView({ loading, error, isEmpty, onRetry, emptyText = DEFAULT_EMPTY_TEXT, children }) {
  if (loading) return <p role="status" aria-live="polite">Загрузка...</p>
  if (error) {
    return (
      <div role="alert">
        <p>{error.message}</p>
        {onRetry ? <Button onClick={onRetry}>Повторить</Button> : null}
      </div>
    )
  }
  if (isEmpty) return <p aria-live="polite">{emptyText}</p>
  return children()
}
