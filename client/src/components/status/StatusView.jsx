import Button from '../ui/Button.jsx'
import styles from './StatusView.module.css'

const DEFAULT_EMPTY_TEXT = 'Ничего не найдено'
const LOADING_TEXT = 'Загрузка…'
const RETRY_TEXT = 'Повторить'

function LoadingState() {
  return (
    <div className={styles.state} role="status">
      <span className={styles.spinner} aria-hidden="true" />
      <p>{LOADING_TEXT}</p>
    </div>
  )
}

function ErrorState({ message, onRetry }) {
  return (
    <div className={styles.state} role="alert">
      <p className={styles.errorMessage}>{message}</p>
      {onRetry ? <Button onClick={onRetry}>{RETRY_TEXT}</Button> : null}
    </div>
  )
}

export default function StatusView({ loading, error, isEmpty, onRetry, emptyText = DEFAULT_EMPTY_TEXT, children }) {
  const renderContent = () => {
    if (loading) return <LoadingState />
    if (error) return <ErrorState message={error.message} onRetry={onRetry} />
    if (isEmpty) return <p className={styles.state}>{emptyText}</p>
    return children()
  }

  return <div aria-live="polite">{renderContent()}</div>
}
