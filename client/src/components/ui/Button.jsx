const DEFAULT_VARIANT = 'primary'

export default function Button({ variant = DEFAULT_VARIANT, type = 'button', children, ...rest }) {
  return (
    <button type={type} data-variant={variant} {...rest}>
      {children}
    </button>
  )
}
