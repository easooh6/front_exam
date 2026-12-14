import styles from './Button.module.css'

const DEFAULT_VARIANT = 'primary'

export default function Button({ variant = DEFAULT_VARIANT, type = 'button', children, ...rest }) {
  return (
    <button className={`${styles.button} ${styles[variant]}`} type={type} {...rest}>
      {children}
    </button>
  )
}
