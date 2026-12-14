import { createContext, useContext, useId, useMemo, useRef } from 'react'
import Button from './Button.jsx'
import styles from './Modal.module.css'

const ModalContext = createContext(null)

function useModalContext() {
  const context = useContext(ModalContext)
  if (!context) throw new Error('Modal parts must be used inside Modal')
  return context
}

export default function Modal({ children }) {
  const dialogRef = useRef(null)
  const titleId = useId()
  const value = useMemo(() => ({ dialogRef, titleId }), [titleId])

  return <ModalContext.Provider value={value}>{children}</ModalContext.Provider>
}

function ModalTrigger({ children, ...rest }) {
  const { dialogRef } = useModalContext()
  return (
    <Button {...rest} onClick={() => dialogRef.current.showModal()}>
      {children}
    </Button>
  )
}

function ModalContent({ title, children }) {
  const { dialogRef, titleId } = useModalContext()
  return (
    <dialog className={styles.dialog} ref={dialogRef} aria-labelledby={titleId}>
      <h2 className={styles.title} id={titleId}>
        {title}
      </h2>
      {children}
    </dialog>
  )
}

function ModalClose({ children, variant = 'secondary', onClick, ...rest }) {
  const { dialogRef } = useModalContext()
  const handleClick = () => {
    dialogRef.current.close()
    onClick?.()
  }

  return (
    <Button {...rest} variant={variant} onClick={handleClick}>
      {children}
    </Button>
  )
}

Modal.Trigger = ModalTrigger
Modal.Content = ModalContent
Modal.Close = ModalClose
